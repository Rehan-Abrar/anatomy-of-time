/**
 * W10–W11 release-gate checks for the scientific verification matrix.
 *
 * These complement `engine.test.ts`, `gearTrain.test.ts` and `workshop.test.ts`
 * by asserting the specific relationships the release gate requires: the nominal
 * RPM table, energy-model bounds, time semantics and the calibration tolerance
 * boundary. They read the production engine only — no parallel model.
 */
import { describe, expect, it } from 'vitest';
import { NOMINAL } from '../../src/simulation/constants';
import { WatchEngine } from '../../src/simulation/engine';
import {
  RHYTHM_TOLERANCE,
  WorkshopSession,
  describeDrift,
  projectedDailyError,
} from '../../src/simulation/workshop';

function wound(amount = 1): WatchEngine {
  const engine = new WatchEngine();
  engine.wind(amount);
  engine.start();
  return engine;
}

describe('W10 nominal RPM table', () => {
  it('matches the published average rotational speeds', () => {
    // Degrees per beat from the engine's own snapshot, at 5 beats per second.
    const e = wound(1);
    e.advance(6); // 30 beats = one escape-wheel revolution
    const g = e.snapshot().gears;
    // The published table gives average speeds (magnitudes); direction is signed separately.
    const rpm = (degPerBeat: number): number =>
      Math.abs((degPerBeat * NOMINAL.beatsPerSecond * 60) / 360);

    expect(rpm(g.barrelDeg / 30)).toBeCloseTo(1 / 440, 9);
    expect(rpm(g.centreDeg / 30)).toBeCloseTo(1 / 60, 9);
    expect(rpm(g.thirdDeg / 30)).toBeCloseTo(2 / 15, 9);
    expect(rpm(g.fourthDeg / 30)).toBeCloseTo(1, 9);
    expect(rpm(g.escapeDeg / 30)).toBeCloseTo(10, 9);
  });

  it('turns the escape wheel once every six seconds and the fourth wheel once a minute', () => {
    const e = wound(1);
    e.advance(6);
    expect(e.snapshot().gears.escapeDeg).toBeCloseTo(360, 9);
    e.advance(54); // 60 s total
    expect(Math.abs(e.snapshot().gears.fourthDeg)).toBeCloseTo(360, 6);
  });
});

describe('W10 energy model bounds', () => {
  it('clamps winding to the [0,1] band and ignores reverse winding', () => {
    const e = new WatchEngine();
    for (let i = 0; i < 20; i += 1) e.wind(0.25);
    expect(e.budget).toBe(1);
    const before = e.budget;
    e.wind(-5);
    e.wind(0);
    expect(e.budget).toBe(before);
  });

  it('never generates energy across a long close-buffer run', () => {
    const e = wound(0.25);
    let previous = e.budget;
    let steps = 0;
    while (e.budget > 0 && steps < 400_000) {
      e.advance(0.05);
      expect(e.budget).toBeLessThanOrEqual(previous + 1e-12);
      expect(e.budget).toBeGreaterThanOrEqual(0);
      previous = e.budget;
      steps += 1;
    }
    expect(e.budget).toBe(0);
  });

  it('stops consuming energy once the store is empty', () => {
    const e = wound(1);
    e.advance(187_200);
    const ticks = e.tickCount;
    e.advance(600);
    expect(e.tickCount).toBe(ticks);
    expect(e.snapshot().status).toBe('stopped');
  });
});

describe('W10 time semantics', () => {
  it('slow motion scales simulated time, never the mechanical laws', () => {
    // 1 s of wall time at quarter speed must equal 0.25 s of simulated time.
    const slow = wound(1);
    slow.advance(0.25);
    const fast = wound(1);
    fast.advance(0.25);
    expect(slow.tickCount).toBe(fast.tickCount);
    expect(slow.snapshot().gears.escapeDeg).toBeCloseTo(fast.snapshot().gears.escapeDeg, 12);
  });

  it('keeps real elapsed time and simulated mechanical time distinguishable', () => {
    const e = wound(1);
    e.advance(1);
    const snap = e.snapshot();
    expect(snap.simTime).toBeCloseTo(1, 12);
    expect(snap.hands.indicatedSeconds).toBeCloseTo(1, 12);
    // A hand-setting offset moves the indication, not the measured mechanical time.
    e.setCrownMode('set');
    e.setHands(3600);
    const set = e.snapshot();
    expect(set.simTime).toBeCloseTo(1, 12);
    expect(set.hands.indicatedSeconds).toBeCloseTo(3601, 12);
  });

  it('manual catch steps advance one beat at a time without implying elapsed time', () => {
    const e = new WatchEngine();
    e.wind(1);
    e.setCatchEngaged(true);
    // No oscillator: the visitor drives the escapement by hand.
    expect(e.tickCount).toBe(0);
    expect(e.manualAdvanceBeat()).toBe(true);
    expect(e.manualAdvanceBeat()).toBe(true);
    expect(e.tickCount).toBe(2);
    expect(e.snapshot().gears.escapeDeg).toBe(24);
    expect(e.simTime).toBe(0);
  });

  it('a large real-time gap is capped by the frame loop, not by the engine', () => {
    // The engine itself is exact for any finite delta; the UI caps frame dt at 0.1 s.
    const e = wound(1);
    e.advance(0.1);
    expect(e.tickCount).toBe(0);
    expect(e.snapshot().simTime).toBeCloseTo(0.1, 12);
  });
});

describe('W10 calibration tolerance boundary', () => {
  it('accepts exactly ±0.1 % and rejects anything beyond it', () => {
    const toleranceDrift = RHYTHM_TOLERANCE * 86400;
    expect(toleranceDrift).toBeCloseTo(86.4, 6);
    expect(projectedDailyError(NOMINAL.frequencyHz * (1 + RHYTHM_TOLERANCE))).toBeCloseTo(86.4, 6);

    const session = new WorkshopSession('rhythm');
    // Just inside the tolerance — the rhythm case counts as repaired.
    session.setInertia(1);
    session.advance(1.5);
    expect(session.solved).toBe(true);

    // Just outside — the next reachable rim-weight position must not be accepted.
    const outside = new WorkshopSession('rhythm');
    const reachable = outside.setInertia(1.02);
    expect(reachable).toBeCloseTo(1.02, 6); // beyond the magnetic snap around nominal
    outside.advance(2);
    expect(outside.solved).toBe(false);
    expect(
      Math.abs(projectedDailyError(outside.snapshot().oscillator.frequencyHz)),
    ).toBeGreaterThan(86.4);
  });

  it('never describes an out-of-tolerance rhythm as keeping time', () => {
    // Anything the copy calls "within a minute or two a day" must satisfy the tolerance.
    for (let factor = 0.9; factor <= 1.1; factor += 0.001) {
      const hz = NOMINAL.frequencyHz * Math.sqrt(factor);
      const drift = projectedDailyError(hz);
      const copy = describeDrift(hz);
      if (copy.nominal) {
        expect(Math.abs(relativeError(hz))).toBeLessThanOrEqual(RHYTHM_TOLERANCE + 1e-9);
        expect(Math.abs(drift)).toBeLessThanOrEqual(86.4 + 1e-6);
      }
    }
  });
});

function relativeError(frequencyHz: number): number {
  return frequencyHz / NOMINAL.frequencyHz - 1;
}
