/**
 * Lightweight prototype simulation shared by the three W02 design directions.
 *
 * This is NOT the production simulation engine (W03). It implements the same
 * documented relationships so all three design directions behave identically:
 * gear ratios, direction reversal, spring energy, the escapement's 12-degree
 * net advance per beat and the oscillator's 2.5 Hz rhythm.
 *
 * Prototype-only simplification (documented in docs/work-packages/w02-art-direction.md):
 * the energy cost per beat is scaled to 1/600 so a short visit can see the
 * store drain. The production contract (W01) debits 1/936000 per beat.
 */

export const NOMINAL = {
  frequencyHz: 2.5,
  beatsPerSecond: 5,
  beatsPerEscapeRev: 30,
  escapeDegPerBeat: 12,
  oscillationPeriodSeconds: 0.4,
} as const;

/** Prototype-only scaled energy cost so depletion is visible in seconds. */
export const PROTOTYPE_BEAT_COST = 1 / 600;

export const FIXED_STEP = 1 / 240;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export interface GearPairResult {
  ratio: number;
  drivenRevolutions: number;
  direction: 'opposite' | 'same';
}

/**
 * External gear pair. One driver revolution turns the driven gear by
 * -driverTeeth / drivenTeeth revolutions (opposite direction).
 */
export function gearPair(
  driverTeeth: number,
  drivenTeeth: number,
  driverRevolutions: number,
): GearPairResult {
  if (!Number.isFinite(driverTeeth) || driverTeeth <= 0) {
    throw new RangeError('driverTeeth must be a positive number');
  }
  if (!Number.isFinite(drivenTeeth) || drivenTeeth <= 0) {
    throw new RangeError('drivenTeeth must be a positive number');
  }
  if (!Number.isFinite(driverRevolutions)) {
    throw new RangeError('driverRevolutions must be finite');
  }
  const ratio = driverTeeth / drivenTeeth;
  return {
    ratio,
    drivenRevolutions: -driverRevolutions * ratio,
    direction: 'opposite',
  };
}

/** Escape-wheel net rotation in degrees for a number of completed beats. */
export function escapeAngleDegrees(beats: number): number {
  return beats * NOMINAL.escapeDegPerBeat;
}

/** One-way spring store, identical behaviour to the winding contract. */
export class WindingModel {
  private _budget = 0;

  get budget(): number {
    return this._budget;
  }

  /** Productive winding only: positive delta adds, anything else is ignored. */
  wind(delta: number): number {
    if (!Number.isFinite(delta) || delta <= 0) {
      return this._budget;
    }
    this._budget = clamp(this._budget + delta, 0, 1);
    return this._budget;
  }

  drain(amount: number): number {
    if (!Number.isFinite(amount) || amount <= 0) {
      return this._budget;
    }
    this._budget = clamp(this._budget - amount, 0, 1);
    return this._budget;
  }

  reset(): void {
    this._budget = 0;
  }
}

export type PalletSide = 'A' | 'B';
export type EscapementStage = 'locked' | 'unlock' | 'impulse' | 'drop';

export interface EscapementSnapshot {
  time: number;
  phase: number;
  amplitude: number;
  beats: number;
  budget: number;
  side: PalletSide;
  stage: EscapementStage;
  catchEngaged: boolean;
  impulse: boolean;
  freeSpinAngle: number;
}

/**
 * Reduced-order escapement + oscillator for the prototypes.
 *
 * - Oscillator advances at 2.5 Hz; one beat occurs at each centre crossing.
 * - A completed beat needs: catch engaged, stored energy, and enough amplitude.
 * - With impulse on, a beat nudges amplitude back up; with it off, amplitude decays.
 * - Each completed beat advances the escape wheel 12 degrees and toggles the side.
 * - Without the catch the wheel spins freely and the store drains fast (qualitative).
 */
export class EscapementModel {
  private _time = 0;
  private _phase = 0;
  private _amplitude = 0;
  private _beats = 0;
  private _budget = 0;
  private _side: PalletSide = 'A';
  private _stage: EscapementStage = 'locked';
  private _freeSpinAngle = 0;
  private _lastCrossing = 0;
  private _pending = 0;

  catchEngaged = true;
  impulse = true;
  /** Visual damping time constant for the amplitude envelope (seconds). */
  readonly dampingSeconds = 0.55;
  /** Amplitude added at each completed beat when the impulse is supplied. */
  readonly impulseGain = 0.32;
  /** Below this, the oscillator can no longer unlock the escapement. */
  readonly engagementThreshold = 0.16;

  constructor(initialBudget = 0.35) {
    this._budget = clamp(initialBudget, 0, 1);
  }

  get time(): number {
    return this._time;
  }
  get phase(): number {
    return this._phase;
  }
  get amplitude(): number {
    return this._amplitude;
  }
  get beats(): number {
    return this._beats;
  }
  get budget(): number {
    return this._budget;
  }
  get side(): PalletSide {
    return this._side;
  }
  get stage(): EscapementStage {
    return this._stage;
  }
  get freeSpinAngle(): number {
    return this._freeSpinAngle;
  }

  get frequencyHz(): number {
    return NOMINAL.frequencyHz;
  }

  /** Escape wheel angle for the regulated model: 12 degrees per completed beat. */
  get escapeAngle(): number {
    return escapeAngleDegrees(this._beats);
  }

  reset(budget = 0.35): void {
    this._time = 0;
    this._phase = 0;
    this._amplitude = 0;
    this._beats = 0;
    this._budget = clamp(budget, 0, 1);
    this._side = 'A';
    this._stage = 'locked';
    this._freeSpinAngle = 0;
    this._lastCrossing = 0;
    this._pending = 0;
    this.catchEngaged = true;
    this.impulse = true;
  }

  /** A small starting swing, as documented for a stopped watch (labelled nudge). */
  nudge(): void {
    if (this._amplitude < 0.5) {
      this._amplitude = 0.62;
    }
  }

  /** Manual single step: commit one beat if the mechanism can complete it. */
  stepOnce(): boolean {
    if (!this.catchEngaged) {
      return false;
    }
    if (this._budget <= 0) {
      return false;
    }
    if (this._amplitude < this.engagementThreshold) {
      this._amplitude = 0.62;
    }
    this.commitBeat();
    return true;
  }

  private commitBeat(): void {
    this._beats += 1;
    this._budget = clamp(this._budget - PROTOTYPE_BEAT_COST, 0, 1);
    this._side = this._side === 'A' ? 'B' : 'A';
    this._stage = 'locked';
    if (this.impulse) {
      this._amplitude = clamp(this._amplitude + this.impulseGain, 0, 1);
    }
  }

  /** Advance simulation by a number of seconds using fixed fixed-rate steps. */
  advance(seconds: number): void {
    if (!Number.isFinite(seconds) || seconds <= 0) {
      return;
    }
    this._pending += seconds;
    while (this._pending >= FIXED_STEP - 1e-12) {
      this._pending -= FIXED_STEP;
      if (this._pending < 0) {
        this._pending = 0;
      }
      this.step(FIXED_STEP);
    }
  }

  private step(dt: number): void {
    this._time += dt;

    if (!this.catchEngaged) {
      // Free wheel: qualitative. It spins and dumps energy, never a clock.
      this._amplitude = clamp(this._amplitude * Math.exp(-dt / this.dampingSeconds), 0, 1);
      if (this._budget > 0) {
        this._freeSpinAngle += 720 * dt;
        this._budget = clamp(this._budget - 0.35 * dt, 0, 1);
      }
      return;
    }

    const omega = 2 * Math.PI * NOMINAL.frequencyHz;
    this._phase += omega * dt;
    this._amplitude = clamp(this._amplitude * Math.exp(-dt / this.dampingSeconds), 0, 1);

    // Centre crossings happen at every multiple of PI (two per oscillation).
    const crossing = Math.floor(this._phase / Math.PI);
    if (crossing > this._lastCrossing) {
      const crossed = crossing - this._lastCrossing;
      this._lastCrossing = crossing;
      for (let i = 0; i < crossed; i += 1) {
        if (this._budget <= 0 || this._amplitude < this.engagementThreshold) {
          continue;
        }
        this.commitBeat();
      }
    }
  }

  snapshot(): EscapementSnapshot {
    return {
      time: this._time,
      phase: this._phase,
      amplitude: this._amplitude,
      beats: this._beats,
      budget: this._budget,
      side: this._side,
      stage: this._stage,
      catchEngaged: this.catchEngaged,
      impulse: this.impulse,
      freeSpinAngle: this._freeSpinAngle,
    };
  }
}
