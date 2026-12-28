import { describe, expect, it } from 'vitest';
import { MODEL } from '../../src/simulation/engine';
import { NOMINAL } from '../../src/simulation/constants';
import {
  SCENARIO_ORDER,
  SCENARIOS,
  WorkshopSession,
  clampInertia,
  describeDrift,
  projectedDailyError,
  RHYTHM_TOLERANCE,
  scenarioCriteriaMet,
} from '../../src/simulation/workshop';

function run(session: WorkshopSession, seconds: number, step = 1 / 120): void {
  let left = seconds;
  while (left > 1e-9) {
    const dt = Math.min(step, left);
    session.advance(dt);
    left -= dt;
  }
}

describe('workshop scenarios', () => {
  it('initialises each case with exactly its documented fault', () => {
    const energy = new WorkshopSession('energy');
    expect(energy.snapshot().budget).toBe(0);
    expect(energy.snapshot().faults).toEqual({
      disconnectedTrain: false,
      missingImpulse: false,
      jammedEscapement: false,
      increasedLoss: false,
    });

    const transmission = new WorkshopSession('transmission');
    expect(transmission.snapshot().budget).toBeCloseTo(0.86, 6);
    expect(transmission.snapshot().faults.disconnectedTrain).toBe(true);
    expect(transmission.snapshot().faults.missingImpulse).toBe(false);

    const impulse = new WorkshopSession('impulse');
    expect(impulse.snapshot().budget).toBeCloseTo(0.9, 6);
    expect(impulse.snapshot().faults.missingImpulse).toBe(true);
    expect(impulse.snapshot().faults.disconnectedTrain).toBe(false);

    const rhythm = new WorkshopSession('rhythm');
    expect(rhythm.snapshot().faults).toEqual({
      disconnectedTrain: false,
      missingImpulse: false,
      jammedEscapement: false,
      increasedLoss: false,
    });
    expect(rhythm.snapshot().oscillator.inertiaFactor).toBeCloseTo(1.08, 6);
    expect(rhythm.snapshot().oscillator.frequencyHz).toBeLessThan(NOMINAL.frequencyHz);
  });

  it('keeps every scenario on its own engine', () => {
    const a = new WorkshopSession('energy');
    const b = new WorkshopSession('energy');
    a.wind(0.5);
    expect(a.snapshot().budget).toBeGreaterThan(0);
    expect(b.snapshot().budget).toBe(0);
  });

  it('reset restores the initial fault after a repair', () => {
    const session = new WorkshopSession('transmission');
    session.setConnected(true);
    session.nudgeBalance();
    run(session, 1);
    expect(session.snapshot().faults.disconnectedTrain).toBe(false);
    session.reset();
    expect(session.snapshot().faults.disconnectedTrain).toBe(true);
    expect(session.snapshot().tickCount).toBe(0);
    expect(session.solved).toBe(false);
  });
});

describe('case 01 — out of energy', () => {
  it('refuses a nudge on an empty spring, then runs after winding', () => {
    const session = new WorkshopSession('energy');
    expect(session.nudgeBalance()).toBe(false);
    session.wind(0.35);
    expect(session.nudgeBalance()).toBe(true);
    run(session, 1.2);
    expect(session.snapshot().tickCount).toBeGreaterThanOrEqual(4);
    expect(session.solved).toBe(true);
  });

  it('is not solved by winding alone — the balance still has to move', () => {
    const session = new WorkshopSession('energy');
    session.wind(0.5);
    run(session, 2);
    expect(session.snapshot().tickCount).toBe(0);
    expect(session.solved).toBe(false);
  });

  it('needs more than a single instant of running', () => {
    const session = new WorkshopSession('energy');
    session.wind(0.35);
    session.nudgeBalance();
    run(session, 0.3);
    expect(session.solved).toBe(false);
    run(session, 0.8);
    expect(session.solved).toBe(true);
  });
});

describe('case 02 — interrupted transmission', () => {
  it('cannot drive the balance while the coupling is out', () => {
    const session = new WorkshopSession('transmission');
    expect(session.nudgeBalance()).toBe(false);
    run(session, 1.5);
    expect(session.snapshot().tickCount).toBe(0);
    expect(session.solved).toBe(false);
  });

  it('runs once the coupling is seated and the balance nudged', () => {
    const session = new WorkshopSession('transmission');
    session.setConnected(true);
    run(session, 1);
    expect(session.snapshot().tickCount).toBe(0);
    expect(session.nudgeBalance()).toBe(true);
    run(session, 1.2);
    expect(session.snapshot().tickCount).toBeGreaterThanOrEqual(4);
    expect(session.solved).toBe(true);
  });

  it('does not invent motion when the coupling is re-seated on a stopped balance', () => {
    const session = new WorkshopSession('transmission');
    session.setConnected(true);
    run(session, 3);
    expect(session.snapshot().tickCount).toBe(0);
    expect(session.solved).toBe(false);
  });
});

describe('case 03 — missing push', () => {
  it('swings briefly and dies without impulses', () => {
    const session = new WorkshopSession('impulse');
    session.nudgeBalance();
    run(session, 2);
    const early = session.snapshot().oscillator.amplitude;
    expect(early).toBeGreaterThan(0);
    run(session, 12);
    const late = session.snapshot().oscillator.amplitude;
    expect(late).toBeLessThan(early);
    expect(late).toBeLessThan(MODEL.engagementThreshold);
    expect(session.snapshot().tickCount).toBe(0);
    expect(session.solved).toBe(false);
  });

  it('keeps running once the push is restored and the balance nudged', () => {
    const session = new WorkshopSession('impulse');
    session.nudgeBalance();
    run(session, 3);
    session.setImpulse(true);
    expect(session.snapshot().faults.missingImpulse).toBe(false);
    session.nudgeBalance();
    run(session, 1.4);
    expect(session.snapshot().tickCount).toBeGreaterThanOrEqual(5);
    expect(session.snapshot().oscillator.amplitude).toBeGreaterThan(0.5);
    expect(session.solved).toBe(true);
  });

  it('does not start a dead balance just by restoring the push', () => {
    const session = new WorkshopSession('impulse');
    session.nudgeBalance();
    run(session, 20);
    expect(session.snapshot().oscillator.amplitude).toBe(0);
    session.setImpulse(true);
    run(session, 2);
    expect(session.snapshot().tickCount).toBe(0);
    expect(session.solved).toBe(false);
  });
});

describe('case 04 — racing against time', () => {
  it('runs with enough energy but out of step with the reference', () => {
    const session = new WorkshopSession('rhythm');
    session.nudgeBalance();
    run(session, 1.2);
    expect(session.snapshot().tickCount).toBeGreaterThanOrEqual(4);
    expect(scenarioCriteriaMet('rhythm', session.snapshot())).toBe(false);
    expect(session.solved).toBe(false);
    expect(projectedDailyError(session.snapshot().oscillator.frequencyHz)).toBeLessThan(-600);
  });

  it('counts as repaired only inside the frequency tolerance', () => {
    const session = new WorkshopSession('rhythm');
    session.nudgeBalance();
    run(session, 1);
    session.setInertia(1.02);
    run(session, 1.5);
    expect(session.solved).toBe(false);
    session.setInertia(1);
    run(session, 1.4);
    expect(session.solved).toBe(true);
  });

  it('snaps and clamps the rim-weight inertia', () => {
    expect(clampInertia(1.004)).toBe(1);
    expect(clampInertia(0.5)).toBe(0.92);
    expect(clampInertia(2)).toBe(1.1);
    expect(clampInertia(1.08)).toBe(1.08);

    const session = new WorkshopSession('rhythm');
    session.adjustInertia(-0.02);
    expect(session.snapshot().oscillator.inertiaFactor).toBeCloseTo(1.06, 6);
    session.setInertia(0.999);
    expect(session.snapshot().oscillator.inertiaFactor).toBe(1);
  });
});

describe('workshop timing independence', () => {
  it('reaches the same result in small and large simulation steps', () => {
    const slow = new WorkshopSession('energy');
    const fast = new WorkshopSession('energy');
    for (const s of [slow, fast]) {
      s.wind(0.35);
      s.nudgeBalance();
    }
    run(slow, 1, 1 / 240);
    run(fast, 1, 1 / 30);
    expect(slow.solved).toBe(true);
    expect(fast.solved).toBe(true);
  });

  it('describes the projected daily error in plain units', () => {
    const slow = describeDrift(2.5 / Math.sqrt(1.08));
    expect(slow.nominal).toBe(false);
    expect(slow.text).toContain('lose about 54 minutes a day');

    const fast = describeDrift(NOMINAL.frequencyHz * 1.05);
    expect(fast.text).toContain('gain about 1.2 hours a day');

    const nominal = describeDrift(NOMINAL.frequencyHz);
    expect(nominal.nominal).toBe(true);
  });

  it('accepts only errors inside the stated minute-or-two claim', () => {
    // The success wording promises a minute or two a day; the tolerance must not exceed it.
    expect(RHYTHM_TOLERANCE * 86400).toBeLessThanOrEqual(90);
    const session = new WorkshopSession('rhythm');
    session.nudgeBalance();
    session.setInertia(1.008);
    run(session, 2);
    expect(session.solved).toBe(false);
    session.setInertia(1);
    run(session, 1.4);
    expect(session.solved).toBe(true);
  });

  it('exposes the documented scenario order', () => {
    expect(SCENARIO_ORDER).toEqual(['energy', 'transmission', 'impulse', 'rhythm']);
    expect(SCENARIOS.rhythm.index).toBe(3);
  });
});
