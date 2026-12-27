import { describe, expect, it } from 'vitest';
import { DEG_PER_BEAT, NOMINAL, RATIOS, TRAIN } from '../../src/simulation/constants';
import { MODEL, WatchEngine } from '../../src/simulation/engine';
import verificationCases from '../../reference-data/verification-cases.json';

function wound(amount = 1, initialOscillator = true): WatchEngine {
  const engine = new WatchEngine();
  engine.wind(amount);
  if (initialOscillator) engine.start();
  return engine;
}

describe('nominal arithmetic (T-N)', () => {
  it('T-N01..N05 nominal frequency and escape wheel revolution', () => {
    expect(NOMINAL.frequencyHz).toBe(2.5);
    expect(NOMINAL.beatsPerSecond).toBe(5);
    expect(NOMINAL.beatsPerHour).toBe(18000);
    expect(1 / NOMINAL.frequencyHz).toBeCloseTo(0.4, 12);
    expect(1 / NOMINAL.beatsPerSecond).toBeCloseTo(0.2, 12);
    expect(NOMINAL.beatsPerEscapeRev).toBe(30);
    // 18000 beats/h = 600 escape rev/h = 10 rpm
    expect(NOMINAL.beatsPerHour / NOMINAL.beatsPerEscapeRev / 60).toBeCloseTo(10, 12);
  });

  it('T-N06..N10 train relationships', () => {
    expect(TRAIN.barrelTeeth / TRAIN.centrePinionTeeth).toBeCloseTo(88 / 12, 12);
    expect(
      RATIOS.barrelToCentre * RATIOS.centreToThird * RATIOS.thirdToFourth * RATIOS.fourthToEscape,
    ).toBeCloseTo(4400, 9);
    expect(RATIOS.fourthToEscape).toBe(10);
    expect((RATIOS.thirdToFourth * RATIOS.fourthToEscape) / 4).toBeCloseTo(18.75, 12);
    expect(TRAIN.motionWorksReduction).toBe(12);
    // fourth wheel turns once per minute nominally (1 rev per 300 beats)
    expect(300 / NOMINAL.beatsPerSecond).toBe(60);
    // barrel: 1 revolution per 440 min: 440*60*5 beats / 30 beats per escape rev ... derived from degrees
    const beatsPerBarrelRev = 360 / DEG_PER_BEAT.barrel;
    expect(beatsPerBarrelRev / NOMINAL.beatsPerSecond / 60).toBeCloseTo(440, 6);
  });

  it('T-N11 nominal 52 h budget totals', () => {
    const beats = NOMINAL.nominalBudgetBeats;
    expect(beats).toBe(936000);
    expect(beats / 2).toBe(468000);
    expect(beats / NOMINAL.beatsPerEscapeRev).toBe(31200);
    expect((beats * DEG_PER_BEAT.barrel) / 360).toBeCloseTo(7.090909, 5);
  });

  it('T-N12..N13 verification fixtures match within tolerance', () => {
    const oscillatorA = verificationCases.oscillator_cases[0]!;
    expect(86400 * (oscillatorA.frequency_hz! / 2.5 - 1)).toBeCloseTo(
      oscillatorA.daily_error_s!,
      6,
    );
    const oscillatorB = verificationCases.oscillator_cases[1]!;
    const e = new WatchEngine();
    e.setOscillatorFactors(oscillatorB.stiffness_factor!, oscillatorB.inertia_factor!);
    expect(e.frequencyHz).toBeCloseTo(oscillatorB.frequency_hz!, 10);
  });

  it('T-N13 completed beats match the fixture table', () => {
    for (const c of verificationCases.nominal_cases) {
      expect(c.beats).toBeCloseTo(c.elapsed_seconds * 5, 9);
      if (c.elapsed_seconds <= 3600) {
        const e = wound(1);
        e.advance(c.elapsed_seconds);
        expect(e.tickCount).toBe(c.beats);
        expect(e.snapshot().gears.escapeDeg / 360).toBeCloseTo(c.escape_revolutions, 9);
        expect(e.snapshot().gears.barrelDeg / 360).toBeCloseTo(c.barrel_revolutions, 9);
      }
    }
  });

  it('T-N11b a full 52 h wind lasts 936000 beats and then stops cleanly', () => {
    const e = wound(1);
    e.advance(187200);
    expect(e.tickCount).toBe(936000);
    expect(e.budget).toBe(0);
    e.advance(10);
    expect(e.tickCount).toBe(936000);
  });

  it('T-N14 escape wheel advances 12 degrees per beat and never spins continuously', () => {
    const e = wound(1);
    e.advance(0.1);
    expect(e.tickCount).toBe(0); // first beat at 0.2 s
    e.advance(0.1);
    expect(e.tickCount).toBe(1);
    expect(e.snapshot().gears.escapeDeg).toBe(12);
    // At 1 s, 5 beats = 60 degrees, well below continuous 3600 deg/s equivalent
    const f = wound(1);
    f.advance(1);
    expect(f.snapshot().gears.escapeDeg).toBe(60);
  });
});

describe('kinematics and direction (T-K)', () => {
  it('alternates direction over four meshes and keeps coaxial components together', () => {
    expect(DEG_PER_BEAT.escape).toBeGreaterThan(0);
    expect(DEG_PER_BEAT.fourth).toBeLessThan(0);
    expect(DEG_PER_BEAT.third).toBeGreaterThan(0);
    expect(DEG_PER_BEAT.centre).toBeLessThan(0);
    expect(DEG_PER_BEAT.barrel).toBeGreaterThan(0);
    // coaxial proportions: wheel and pinion share one shaft angle
    expect(DEG_PER_BEAT.fourth / DEG_PER_BEAT.escape).toBeCloseTo(-1 / 10, 12);
  });

  it('30 beats make one full escape revolution and side toggles twice every 2 beats', () => {
    const e = wound(1);
    e.advance(2);
    expect(e.tickCount).toBe(10);
    const s = e.snapshot();
    expect(s.gears.escapeDeg).toBe(120);
    expect(s.side).toBe('A');
    const f = wound(1);
    f.advance(6);
    expect(f.tickCount).toBe(30);
    expect(f.snapshot().gears.escapeDeg).toBe(360);
  });

  it('hand angles derive from tick count with motion-works ratios', () => {
    const e = wound(1);
    e.advance(1); // 5 beats = 1 s
    const s = e.snapshot();
    expect(s.hands.indicatedSeconds).toBeCloseTo(1, 9);
    expect(s.hands.secondsDialDeg).toBeCloseTo(6, 9);
    expect(s.hands.hoursDialDeg).toBeCloseTo(1 / 120, 9);
    const f = wound(1);
    f.advance(3600); // 1 hour
    const fs = f.snapshot();
    expect(fs.hands.indicatedSeconds).toBeCloseTo(3600, 6);
    expect(fs.hands.minutesDialDeg).toBeCloseTo(360, 6);
    expect(fs.hands.hoursDialDeg).toBeCloseTo(30, 6);
  });

  it('unwrapped angles do not wrap over long runs', () => {
    const e = wound(1);
    e.advance(3600);
    expect(e.snapshot().gears.escapeDeg).toBeGreaterThan(360);
    expect(e.snapshot().hands.indicatedSeconds).toBeCloseTo(3600, 6);
  });
});

describe('stepping and determinism (T-S)', () => {
  it('is independent of step size', () => {
    const one = wound(1);
    one.advance(1);
    const ten = wound(1);
    for (let i = 0; i < 10; i += 1) ten.advance(0.1);
    expect(ten.tickCount).toBe(one.tickCount);
    expect(ten.snapshot().gears.escapeDeg).toBeCloseTo(one.snapshot().gears.escapeDeg, 9);
    expect(ten.snapshot().budget).toBeCloseTo(one.snapshot().budget, 12);
  });

  it('processes long deltas chronologically without dropping beats', () => {
    const e = wound(1);
    e.advance(60);
    expect(e.tickCount).toBe(300);
  });

  it('pause and resume freeze simulated time and lose no beats (T-S04)', () => {
    const e = wound(1);
    e.advance(1);
    const ticks = e.tickCount;
    e.pause();
    e.advance(5);
    expect(e.tickCount).toBe(ticks);
    expect(e.snapshot().paused).toBe(true);
    e.resume();
    e.advance(2);
    expect(e.tickCount).toBe(15);
  });

  it('energy depletes at nominal budget and never goes negative (T-S05)', () => {
    // A nominal full wind loses one budget unit per beat and never goes negative.
    const e = wound(1);
    e.advance(420);
    expect(e.tickCount).toBe(2100);
    expect(e.budget).toBeCloseTo(1 - 2100 / NOMINAL.nominalBudgetBeats, 12);
    expect(e.budget).toBeGreaterThan(0);
    // An almost-empty store depletes and stops cleanly.
    const small = new WatchEngine();
    small.wind(0.00001);
    small.start();
    small.advance(10);
    expect(small.budget).toBe(0);
    expect(small.budget).toBeGreaterThanOrEqual(0);
    // and it stops ticking once empty
    const after = small.tickCount;
    small.advance(10);
    expect(small.tickCount).toBe(after);
  });

  it('winding is one-way, clamped and mode dependent (T-S06, T-C04)', () => {
    const e = new WatchEngine();
    e.wind(0.5);
    e.wind(-0.2);
    expect(e.budget).toBe(0.5);
    e.wind(2);
    expect(e.budget).toBe(1);
    e.setCrownMode('set');
    e.wind(0.1);
    expect(e.budget).toBe(1);
  });

  it('reference clock advances while indicated time follows ticks (T-S09)', () => {
    const stopped = new WatchEngine();
    stopped.advance(2);
    expect(stopped.snapshot().referenceTime).toBe(2);
    expect(stopped.snapshot().hands.indicatedSeconds).toBe(0);
  });

  it('rejects invalid time and factors without changing state (T-S12)', () => {
    const e = wound(1);
    const before = e.snapshot();
    expect(() => e.advance(-1)).toThrow(RangeError);
    expect(() => e.advance(Number.NaN)).toThrow(RangeError);
    expect(() => e.setOscillatorFactors(0, 1)).toThrow(RangeError);
    expect(() => e.setOscillatorFactors(1, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(e.snapshot().simTime).toBe(before.simTime);
    expect(e.snapshot().oscillator.frequencyHz).toBe(before.oscillator.frequencyHz);
  });

  it('snapshots are independent copies (T-S13)', () => {
    const e = wound(1);
    const s = e.snapshot();
    (s.faults as { missingImpulse: boolean }).missingImpulse = true;
    (s.gears as { escapeDeg: number }).escapeDeg = 999;
    expect(e.snapshot().faults.missingImpulse).toBe(false);
    expect(e.snapshot().gears.escapeDeg).toBe(0);
  });
});

describe('oscillator (T-O)', () => {
  it('responds to stiffness and inertia as sqrt(k/i)', () => {
    const e = new WatchEngine();
    e.setOscillatorFactors(1.04, 1);
    expect(e.frequencyHz).toBeCloseTo(2.5 * Math.sqrt(1.04), 12);
    e.setOscillatorFactors(1, 4);
    expect(e.frequencyHz).toBeCloseTo(1.25, 12);
    e.setOscillatorFactors(4, 1);
    expect(e.frequencyHz).toBeCloseTo(5, 12);
  });

  it('preserves phase across parameter changes', () => {
    const e = wound(1);
    e.advance(0.3);
    const phaseBefore = e.snapshot().oscillator.phase;
    e.setOscillatorFactors(1.2, 0.9);
    expect(e.snapshot().oscillator.phase).toBe(phaseBefore);
  });

  it('decays without impulses and stops ticking below threshold (T-O06)', () => {
    const e = wound(1);
    e.setFault('missingImpulse', true);
    e.advance(20);
    expect(e.snapshot().oscillator.amplitude).toBe(0);
    const ticks = e.tickCount;
    e.advance(10);
    expect(e.tickCount).toBe(ticks);
  });

  it('sustains amplitude with impulses at baseline and balances budget (T-O07)', () => {
    const e = wound(1);
    e.advance(1);
    e.advance(30);
    const s = e.snapshot();
    expect(s.oscillator.amplitude).toBeGreaterThan(MODEL.engagementThreshold);
    expect(s.oscillator.amplitude).toBeLessThanOrEqual(1);
    expect(s.budget).toBeCloseTo(1 - s.tickCount / NOMINAL.nominalBudgetBeats, 12);
  });

  it('gives no beats from zero energy (T-O08)', () => {
    const e = new WatchEngine();
    e.start();
    e.advance(5);
    expect(e.tickCount).toBe(0);
    expect(e.snapshot().oscillator.amplitude).toBe(0);
  });

  it('restores oscillation from start after decay (T-O09)', () => {
    const e = wound(1);
    e.setFault('missingImpulse', true);
    e.advance(30);
    expect(e.snapshot().oscillator.amplitude).toBe(0);
    e.setFault('missingImpulse', false);
    e.start();
    e.advance(1);
    expect(e.tickCount).toBeGreaterThan(0);
  });
});

describe('escapement, crown and faults (T-E, T-C, T-F)', () => {
  it('each beat toggles side once, increments ticks once, consumes one budget unit', () => {
    const e = wound(1);
    e.advance(1);
    expect(e.tickCount).toBe(5);
    expect(e.budget).toBeCloseTo(1 - 5 / 936000, 12);
  });

  it('beat cadence at baseline with first completed beat at 0.2 s', () => {
    const e = wound(1);
    e.advance(0.19);
    expect(e.tickCount).toBe(0);
    e.advance(0.03);
    expect(e.tickCount).toBe(1);
    e.advance(1);
    expect(e.tickCount).toBe(6);
  });

  it('jam fault stops ticks and clearing restores them', () => {
    const e = wound(1);
    e.advance(1);
    e.setFault('jammedEscapement', true);
    const ticks = e.tickCount;
    e.advance(2);
    expect(e.tickCount).toBe(ticks);
    e.setFault('jammedEscapement', false);
    e.start();
    e.advance(1);
    expect(e.tickCount).toBeGreaterThan(ticks);
  });

  it('disconnected transmission stops driven ticks', () => {
    const e = wound(1);
    e.setFault('disconnectedTrain', true);
    e.advance(2);
    expect(e.tickCount).toBe(0);
  });

  it('non-hacking time setting keeps ticking and offsets hands only (T-C01..C03)', () => {
    const e = wound(1);
    e.advance(1);
    e.setCrownMode('set');
    e.advance(1);
    expect(e.tickCount).toBe(10);
    const s = e.snapshot();
    expect(s.hands.secondsDialDeg).toBeCloseTo(12, 9);
    const ticks = e.tickCount;
    const budget = e.budget;
    const secondsDial = s.hands.secondsDialDeg;
    e.setHands(3600);
    const off = e.snapshot();
    expect(off.tickCount).toBe(ticks);
    expect(off.budget).toBeCloseTo(budget, 12);
    expect(off.hands.secondsDialDeg).toBeCloseTo(secondsDial, 9);
    expect(off.hands.indicatedSeconds).toBeCloseTo(ticks / 5 + 3600, 9);
  });

  it('pulling the crown on a stopped watch does not start it', () => {
    const e = new WatchEngine();
    e.wind(1);
    e.setCrownMode('set');
    e.advance(3);
    expect(e.tickCount).toBe(0);
  });

  it('stiff hairspring gains time and excess inertia loses time; fixing restores nominal', () => {
    const stiff = wound(1);
    stiff.setOscillatorFactors(1.04, 1);
    stiff.advance(20);
    // faster than the nominal 100 beats in 20 s
    expect(stiff.tickCount).toBeGreaterThan(100);
    const heavy = wound(1);
    heavy.setOscillatorFactors(1, 1.04);
    heavy.advance(20);
    expect(heavy.tickCount).toBeLessThan(100);
    heavy.setOscillatorFactors(1, 1);
    const before = heavy.tickCount;
    heavy.advance(10);
    expect(heavy.tickCount - before).toBe(50);
  });

  it('unregulated teaching mode advances freely and drains energy without counting beats', () => {
    const e = wound(1);
    e.setCatchEngaged(false);
    e.advance(2);
    expect(e.tickCount).toBe(0);
    expect(e.snapshot().freeSpinAngleDeg).toBeGreaterThan(360);
    expect(e.budget).toBeLessThan(0.2);
    e.advance(2);
    expect(e.budget).toBe(0);
    // Re-engaging the catch restores regulated behaviour once restarted.
    e.setCatchEngaged(true);
    e.start();
    e.advance(1);
    expect(e.tickCount).toBe(0); // no energy left
  });

  it('reset restores the documented initial state', () => {
    const e = wound(1);
    e.advance(10);
    e.setFault('missingImpulse', true);
    e.reset();
    const s = e.snapshot();
    expect(s.tickCount).toBe(0);
    expect(s.budget).toBe(0);
    expect(s.status).toBe('stopped');
    expect(s.catchEngaged).toBe(true);
    expect(s.faults.missingImpulse).toBe(false);
    expect(s.oscillator.frequencyHz).toBe(2.5);
  });
});
