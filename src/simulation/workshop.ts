/**
 * W07 workshop: four single-fault repair scenarios built on the production
 * WatchEngine. No DOM, no timers — every success condition is derived from
 * simulation state and a short sustained observation window, so slow motion,
 * accelerated simulation and frame rate cannot fake a repair.
 *
 * Each scenario owns a separate WatchEngine instance. Nothing here touches the
 * main watch, the chapter sandboxes or the chapter experiments.
 */
import { WatchEngine } from './engine';
import { MODEL } from './engine';
import { NOMINAL } from './constants';
import type { Faults, SimulationSnapshot } from './types';

export type ScenarioId = 'energy' | 'transmission' | 'impulse' | 'rhythm';

export const SCENARIO_ORDER: readonly ScenarioId[] = [
  'energy',
  'transmission',
  'impulse',
  'rhythm',
];

/**
 * Relative frequency tolerance for the timing scenario (±0.1 % of 2.5 Hz).
 * At 86.4 seconds a day this matches the "minute or two a day" feedback, and
 * the magnetic snap around nominal inertia makes the target easy to hold.
 */
export const RHYTHM_TOLERANCE = 0.001;

/** Inertia factor range the workshop rim weights can reach. */
export const WORKSHOP_INERTIA = { min: 0.92, max: 1.1 } as const;
/** Keyboard / button step for the rim weights. */
export const INERTIA_STEP = 0.02;
/** Magnetic snap around the nominal inertia factor, so 1.00 is easy to hold. */
export const INERTIA_SNAP = 0.006;

/** Crown winding: two full turns fill an empty spring. */
export const WIND_DEGREES_FULL = 720;
export const WIND_TURN_FRACTION = 0.12;

export interface ScenarioDefinition {
  id: ScenarioId;
  index: number;
  initialBudget: number;
  faults: Partial<Faults>;
  inertiaFactor: number;
  /** Whether the watch arrives already running (the timing case). */
  autoStart: boolean;
  /** Seconds of continuous, verified operation before the repair counts. */
  sustainedSeconds: number;
}

export const SCENARIOS: Record<ScenarioId, ScenarioDefinition> = {
  energy: {
    id: 'energy',
    index: 0,
    initialBudget: 0,
    faults: {},
    inertiaFactor: 1,
    autoStart: false,
    sustainedSeconds: 0.6,
  },
  transmission: {
    id: 'transmission',
    index: 1,
    initialBudget: 0.86,
    faults: { disconnectedTrain: true },
    inertiaFactor: 1,
    autoStart: false,
    sustainedSeconds: 0.6,
  },
  impulse: {
    id: 'impulse',
    index: 2,
    initialBudget: 0.9,
    faults: { missingImpulse: true },
    inertiaFactor: 1,
    autoStart: false,
    sustainedSeconds: 1,
  },
  rhythm: {
    id: 'rhythm',
    index: 3,
    initialBudget: 0.9,
    faults: {},
    inertiaFactor: 1.08,
    autoStart: true,
    sustainedSeconds: 1,
  },
};

export interface WorkshopChecks {
  /** Stored energy is available. */
  energy: boolean;
  /** The transmission is connected, so drive can reach the escapement. */
  connected: boolean;
  /** Sustaining impulses are being supplied. */
  impulse: boolean;
  /** The oscillator is turning at the nominal rhythm. */
  rhythmic: boolean;
}

export function relativeFrequencyError(frequencyHz: number): number {
  return frequencyHz / NOMINAL.frequencyHz - 1;
}

/** Projected seconds gained (+) or lost (−) per day at a given frequency. */
export function projectedDailyError(frequencyHz: number): number {
  return 86400 * relativeFrequencyError(frequencyHz);
}

/**
 * Does this snapshot satisfy the mechanical requirements for the scenario?
 * Pure function of state — no click counters, no timers.
 */
export function scenarioCriteriaMet(id: ScenarioId, snap: SimulationSnapshot): boolean {
  switch (id) {
    case 'energy':
      return snap.status === 'running' && snap.budget > 0;
    case 'transmission':
      return snap.status === 'running' && !snap.faults.disconnectedTrain;
    case 'impulse':
      return (
        snap.status === 'running' && !snap.faults.missingImpulse && snap.oscillator.amplitude >= 0.5
      );
    case 'rhythm':
      return (
        snap.status === 'running' &&
        Math.abs(relativeFrequencyError(snap.oscillator.frequencyHz)) <= RHYTHM_TOLERANCE
      );
  }
}

/** Clamp an inertia factor into the workshop range and snap it to nominal. */
export function clampInertia(value: number): number {
  const clamped = Math.min(WORKSHOP_INERTIA.max, Math.max(WORKSHOP_INERTIA.min, value));
  if (Math.abs(clamped - 1) < INERTIA_SNAP) return 1;
  return Math.round(clamped * 1000) / 1000;
}

/** One workshop case: its own engine plus the sustained-operation check. */
export class WorkshopSession {
  readonly id: ScenarioId;
  readonly definition: ScenarioDefinition;
  readonly engine: WatchEngine;

  private _sustained = 0;
  private _solved = false;

  constructor(id: ScenarioId) {
    this.id = id;
    this.definition = SCENARIOS[id];
    this.engine = new WatchEngine();
    this.reset();
  }

  /** Restore the documented initial fault state for this case. */
  reset(): void {
    const def = this.definition;
    this.engine.reset();
    for (const [fault, enabled] of Object.entries(def.faults)) {
      this.engine.setFault(fault as keyof Faults, enabled === true);
    }
    if (def.initialBudget > 0) this.engine.wind(def.initialBudget);
    this.engine.setOscillatorFactors(1, def.inertiaFactor);
    if (def.autoStart) this.engine.start();
    this._sustained = 0;
    this._solved = false;
  }

  get solved(): boolean {
    return this._solved;
  }

  get sustainedSeconds(): number {
    return this._sustained;
  }

  snapshot(): SimulationSnapshot {
    return this.engine.snapshot();
  }

  /** Wind the spring. Positive delta only, like the rest of the experience. */
  wind(delta: number): void {
    if (delta <= 0) return;
    this.engine.wind(delta);
  }

  /**
   * Nudge a stopped balance. The engine refuses when nothing can drive it, so
   * the return value tells the interface whether the nudge did anything.
   */
  nudgeBalance(): boolean {
    const before = this.engine.snapshot().oscillator.amplitude;
    this.engine.start();
    const after = this.engine.snapshot().oscillator.amplitude;
    return after > before;
  }

  setConnected(connected: boolean): void {
    this.engine.setFault('disconnectedTrain', !connected);
  }

  setImpulse(enabled: boolean): void {
    this.engine.setFault('missingImpulse', !enabled);
  }

  /** Set the rim-weight inertia, clamped and snapped. Returns the value used. */
  setInertia(value: number): number {
    const next = clampInertia(value);
    this.engine.setOscillatorFactors(1, next);
    return next;
  }

  adjustInertia(delta: number): number {
    const current = this.engine.snapshot().oscillator.inertiaFactor;
    return this.setInertia(current + delta);
  }

  /**
   * Advance simulated time and update the sustained-operation window. Called
   * once per frame with the same dt the engine uses, so slow motion only
   * stretches wall-clock time, never the physical criterion.
   */
  advance(seconds: number): void {
    if (seconds <= 0) return;
    this.engine.advance(seconds);
    const snap = this.engine.snapshot();
    if (scenarioCriteriaMet(this.id, snap)) {
      this._sustained += seconds;
      if (!this._solved && this._sustained >= this.definition.sustainedSeconds) {
        this._solved = true;
      }
    } else {
      this._sustained = 0;
    }
  }

  checks(): WorkshopChecks {
    const snap = this.engine.snapshot();
    return {
      energy: snap.budget > 0.005,
      connected: !snap.faults.disconnectedTrain,
      impulse: !snap.faults.missingImpulse,
      rhythmic: Math.abs(relativeFrequencyError(snap.oscillator.frequencyHz)) <= RHYTHM_TOLERANCE,
    };
  }
}

/** Is the balance currently swinging above the escapement's engagement threshold? */
export function balanceMoving(snap: SimulationSnapshot): boolean {
  return snap.oscillator.amplitude >= MODEL.engagementThreshold;
}

export interface DriftCopy {
  /** Whole-unit description, e.g. "loses about 54 minutes a day". */
  text: string;
  /** True when the watch is effectively at the nominal rate. */
  nominal: boolean;
}

/**
 * Plain-language projection of a frequency error, for visitor-facing copy.
 * The "keeps time" band is the same tolerance the repair is judged against, so
 * the wording can never promise more accuracy than the challenge accepts.
 */
export function describeDrift(frequencyHz: number): DriftCopy {
  const error = projectedDailyError(frequencyHz);
  if (Math.abs(error) <= RHYTHM_TOLERANCE * 86400)
    return { text: 'Keeps time to within a minute or two a day.', nominal: true };
  const direction = error > 0 ? 'gain' : 'lose';
  const seconds = Math.abs(error);
  const minutes = seconds / 60;
  if (minutes < 60) {
    const rounded = Math.round(minutes);
    return {
      text: `Would ${direction} about ${rounded} minute${rounded === 1 ? '' : 's'} a day.`,
      nominal: false,
    };
  }
  const hours = minutes / 60;
  const roundedHours = Math.round(hours * 10) / 10;
  return {
    text: `Would ${direction} about ${roundedHours} hour${roundedHours === 1 ? '' : 's'} a day.`,
    nominal: false,
  };
}
