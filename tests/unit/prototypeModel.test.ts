import { describe, expect, it } from 'vitest';
import {
  EscapementModel,
  NOMINAL,
  PROTOTYPE_BEAT_COST,
  WindingModel,
  escapeAngleDegrees,
  gearPair,
} from '../../src/prototypes/shared/model';

describe('prototype gear pair', () => {
  it('turns the driven gear at the inverse tooth ratio, in the opposite direction', () => {
    const result = gearPair(20, 40, 1);
    expect(result.ratio).toBe(0.5);
    expect(result.drivenRevolutions).toBe(-0.5);
    expect(result.direction).toBe('opposite');
  });

  it('matches the reference 40:10 example', () => {
    const result = gearPair(40, 10, 1);
    expect(result.drivenRevolutions).toBe(-4);
  });

  it('is linear in input turns', () => {
    expect(gearPair(20, 10, 3).drivenRevolutions).toBe(-6);
    expect(gearPair(20, 10, -0.25).drivenRevolutions).toBe(0.5);
  });

  it('rejects invalid tooth counts and non-finite turns', () => {
    expect(() => gearPair(0, 10, 1)).toThrow(RangeError);
    expect(() => gearPair(20, -3, 1)).toThrow(RangeError);
    expect(() => gearPair(20, 10, Number.NaN)).toThrow(RangeError);
  });
});

describe('prototype winding store', () => {
  it('starts empty, adds only productive winding and clamps at one', () => {
    const store = new WindingModel();
    expect(store.budget).toBe(0);
    expect(store.wind(0.4)).toBeCloseTo(0.4);
    expect(store.wind(2)).toBe(1);
    expect(store.wind(-0.5)).toBe(1);
    expect(store.wind(Number.NaN)).toBe(1);
    store.reset();
    expect(store.budget).toBe(0);
  });

  it('drains within bounds and never goes negative', () => {
    const store = new WindingModel();
    store.wind(0.2);
    expect(store.drain(0.05)).toBeCloseTo(0.15);
    expect(store.drain(5)).toBe(0);
    expect(store.drain(-1)).toBe(0);
  });
});

describe('prototype escapement and oscillator', () => {
  it('commits five beats per simulated second at baseline (2.5 Hz)', () => {
    const model = new EscapementModel(1);
    model.nudge();
    model.advance(1);
    expect(model.beats).toBe(5);
    expect(NOMINAL.beatsPerSecond).toBe(5);
    expect(model.escapeAngle).toBe(60);
  });

  it('advances the escape wheel 12 degrees per beat and 360 over 30 beats', () => {
    expect(escapeAngleDegrees(1)).toBe(12);
    const model = new EscapementModel(1);
    model.nudge();
    model.advance(6);
    expect(model.beats).toBe(30);
    expect(model.escapeAngle).toBe(360);
    expect(model.side).toBe('A');
  });

  it('toggles the pallet side every beat', () => {
    const model = new EscapementModel(1);
    model.nudge();
    expect(model.stepOnce()).toBe(true);
    expect(model.side).toBe('B');
    expect(model.stepOnce()).toBe(true);
    expect(model.side).toBe('A');
    expect(model.beats).toBe(2);
    expect(model.escapeAngle).toBe(24);
  });

  it('debits the prototype beat cost exactly once per beat', () => {
    const model = new EscapementModel(0.5);
    model.nudge();
    model.stepOnce();
    expect(model.budget).toBeCloseTo(0.5 - PROTOTYPE_BEAT_COST, 12);
    expect(model.beats).toBe(1);
  });

  it('does not tick when energy is gone', () => {
    const model = new EscapementModel(0);
    model.nudge();
    model.advance(2);
    expect(model.beats).toBe(0);
    expect(model.stepOnce()).toBe(false);
    expect(model.escapeAngle).toBe(0);
    expect(model.budget).toBe(0);
  });

  it('decays and stops ticking when impulses are off, then resumes when restored', () => {
    const model = new EscapementModel(1);
    model.nudge();
    model.impulse = false;
    model.advance(6);
    const beatsWithoutImpulse = model.beats;
    expect(beatsWithoutImpulse).toBeGreaterThan(0);
    expect(model.amplitude).toBeLessThan(model.engagementThreshold);

    // Further simulated time produces no more beats.
    model.advance(4);
    expect(model.beats).toBe(beatsWithoutImpulse);

    model.impulse = true;
    model.nudge();
    model.advance(2);
    expect(model.beats).toBeGreaterThan(beatsWithoutImpulse);
  });

  it('produces no regulated beats while the catch is removed', () => {
    const model = new EscapementModel(1);
    model.catchEngaged = false;
    model.nudge();
    model.advance(2);
    expect(model.beats).toBe(0);
    expect(model.escapeAngle).toBe(0);
    expect(model.freeSpinAngle).toBeGreaterThan(0);
    expect(model.budget).toBeLessThan(1);
  });

  it('is deterministic and step-size independent within tolerance', () => {
    const a = new EscapementModel(1);
    const b = new EscapementModel(1);
    a.nudge();
    b.nudge();
    a.advance(4);
    for (let i = 0; i < 40; i += 1) {
      b.advance(0.1);
    }
    expect(a.beats).toBe(b.beats);
    expect(a.escapeAngle).toBe(b.escapeAngle);
    expect(a.budget).toBeCloseTo(b.budget, 10);
    expect(a.beats).toBe(20);
  });

  it('ignores invalid and negative advance inputs', () => {
    const model = new EscapementModel(1);
    model.nudge();
    model.advance(-1);
    model.advance(Number.NaN);
    model.advance(Number.POSITIVE_INFINITY);
    expect(model.time).toBe(0);
    expect(model.beats).toBe(0);
  });

  it('reset restores the initial documented state', () => {
    const model = new EscapementModel(0.4);
    model.nudge();
    model.advance(3);
    model.reset(0.4);
    expect(model.beats).toBe(0);
    expect(model.time).toBe(0);
    expect(model.amplitude).toBe(0);
    expect(model.side).toBe('A');
    expect(model.budget).toBe(0.4);
    expect(model.catchEngaged).toBe(true);
    expect(model.impulse).toBe(true);
  });
});
