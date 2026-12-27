/**
 * Production mechanical engine for The Anatomy of Time.
 *
 * Pure TypeScript, no DOM, no timers, no rendering. Deterministic and
 * frame-rate independent: callers pass simulated elapsed seconds to advance()
 * and read immutable snapshots. See docs/architecture/simulation-contract.md.
 *
 * Educational approximations (documented, not experimentally validated):
 *  - Balance/hairspring is a harmonic oscillator with an amplitude envelope
 *    (exponential decay, additive sustain impulse at each completed beat).
 *  - Escapement is an event-driven schematic with equal 12 degree net
 *    half-steps (half a 24 degree tooth pitch); recoil is omitted.
 *  - Energy is a normalised 0..1 budget, not joules.
 *  - Unregulated release (catch removed) is a qualitative teaching model:
 *    the wheel spins and energy drains quickly instead of ticking.
 */
import { DEG_PER_BEAT, NOMINAL } from './constants';
import type {
  CrownMode,
  EscapementStage,
  Faults,
  PalletSide,
  SimulationSnapshot,
  Status,
} from './types';

export const MODEL = {
  /** Seconds for the amplitude envelope to fall to 1/e at dampingFactor 1. */
  dampingTimeConstantSeconds: 4,
  /** Amplitude added after each completed beat when the impulse is supplied. */
  impulseGain: 0.04,
  /** Amplitude below which the escapement cannot be unlocked. */
  engagementThreshold: 0.16,
  /** Amplitude given by a labelled starting nudge / restart. */
  nudgeAmplitude: 0.62,
  /** Below this the oscillator is considered at rest. */
  restFloor: 0.01,
  /** Unregulated teaching model: budget drained per simulated second. */
  unregulatedDrainPerSecond: 0.45,
  /** Unregulated teaching model: wheel speed while energy remains. */
  unregulatedDegPerSecond: 1440,
  /** Fault "increased loss" multiplies damping (shortens the time constant). */
  increasedLossFactor: 2.5,
} as const;

const TAU = Math.PI * 2;

function assertPositiveFinite(value: number, name: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a finite number greater than 0`);
  }
}

function assertFinite(value: number, name: string): void {
  if (!Number.isFinite(value)) {
    throw new RangeError(`${name} must be finite`);
  }
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export interface WatchEngineOptions {
  /** Optional starting budget [0,1]; default 0 (a stopped watch). */
  initialBudget?: number;
}

export class WatchEngine {
  private _simTime = 0;
  private _referenceTime = 0;
  private _mode: CrownMode = 'wind';
  private _paused = false;
  private _budget = 0;
  private _tickCount = 0;
  private _side: PalletSide = 'A';
  private _stage: EscapementStage = 'locked';
  private _catchEngaged = true;
  private _freeSpinAngleDeg = 0;
  private _beatSerial = 0;

  private _phase = 0;
  private _amplitude = 0;
  private _stiffnessFactor = 1;
  private _inertiaFactor = 1;
  private _dampingFactor = 1;

  private _handOffset = 0;
  private _faults: Faults = {
    disconnectedTrain: false,
    missingImpulse: false,
    jammedEscapement: false,
    increasedLoss: false,
  };

  constructor(options: WatchEngineOptions = {}) {
    if (options.initialBudget !== undefined) {
      assertFinite(options.initialBudget, 'initialBudget');
      this._budget = clamp01(options.initialBudget);
    }
  }

  // ---------------------------------------------------------------- accessors

  get simTime(): number {
    return this._simTime;
  }
  get paused(): boolean {
    return this._paused;
  }
  get budget(): number {
    return this._budget;
  }
  get tickCount(): number {
    return this._tickCount;
  }
  get frequencyHz(): number {
    return this.computeFrequency();
  }

  private computeFrequency(): number {
    return NOMINAL.frequencyHz * Math.sqrt(this._stiffnessFactor / this._inertiaFactor);
  }

  private get status(): Status {
    const driveAvailable =
      this._budget > 0 && !this._faults.disconnectedTrain && !this._faults.jammedEscapement;
    if (this._catchEngaged) {
      return driveAvailable && this._amplitude >= MODEL.engagementThreshold ? 'running' : 'stopped';
    }
    return this._budget > 0 ? 'running' : 'stopped';
  }

  private get dampingTimeConstant(): number {
    const loss = this._faults.increasedLoss ? MODEL.increasedLossFactor : 1;
    return MODEL.dampingTimeConstantSeconds / (this._dampingFactor * loss);
  }

  // ---------------------------------------------------------------- commands

  /**
   * Wind the mainspring. Productive winding only: positive delta adds energy,
   * reverse or zero does nothing. In crown 'set' mode the crown does not wind.
   */
  wind(delta: number): void {
    assertFinite(delta, 'wind delta');
    if (this._mode !== 'wind' || delta <= 0) {
      return;
    }
    this._budget = clamp01(this._budget + delta);
  }

  /** Empty the store without resetting the rest of the movement (teaching control). */
  emptySpring(): void {
    this._budget = 0;
  }

  setCrownMode(mode: CrownMode): void {
    if (mode !== 'wind' && mode !== 'set') {
      throw new RangeError('crown mode must be wind or set');
    }
    this._mode = mode;
  }

  /** Time setting: hour/minute offset only, no ticks, no energy, small seconds unaffected. */
  setHands(deltaSeconds: number): void {
    assertFinite(deltaSeconds, 'hand offset');
    if (this._mode !== 'set') {
      return;
    }
    this._handOffset += deltaSeconds;
  }

  /** Change oscillator parameters, preserving phase. */
  setOscillatorFactors(stiffnessFactor: number, inertiaFactor: number): void {
    assertPositiveFinite(stiffnessFactor, 'stiffnessFactor');
    assertPositiveFinite(inertiaFactor, 'inertiaFactor');
    this._stiffnessFactor = stiffnessFactor;
    this._inertiaFactor = inertiaFactor;
  }

  setDampingFactor(dampingFactor: number): void {
    assertPositiveFinite(dampingFactor, 'dampingFactor');
    this._dampingFactor = dampingFactor;
  }

  setFault(fault: keyof Faults, enabled: boolean): void {
    if (!(fault in this._faults)) {
      throw new RangeError(`unknown fault: ${String(fault)}`);
    }
    this._faults[fault] = enabled;
  }

  /**
   * Engage or remove the escapement catch. With the catch removed the train
   * runs unregulated: the wheel spins freely and stored energy drains fast.
   */
  setCatchEngaged(engaged: boolean): void {
    this._catchEngaged = engaged;
    if (engaged) {
      this._stage = 'locked';
    }
  }

  /**
   * Manual teaching step: releases one beat without the oscillator (used in the
   * "catch" experiment so a visitor can operate the escapement by hand).
   * Returns true when a beat was committed.
   */
  manualAdvanceBeat(): boolean {
    if (this._budget <= 0 || this._faults.disconnectedTrain || this._faults.jammedEscapement) {
      return false;
    }
    this.commitBeat();
    return true;
  }

  /** Labelled virtual nudge: gives a stopped balance a small start swing. */
  start(): void {
    if (this._budget <= 0 || this._faults.disconnectedTrain || this._faults.jammedEscapement) {
      return;
    }
    if (this._amplitude < MODEL.nudgeAmplitude) {
      this._amplitude = MODEL.nudgeAmplitude;
    }
  }

  pause(): void {
    this._paused = true;
  }

  resume(): void {
    this._paused = false;
  }

  /** Restore the documented initial state (stopped, empty, nominal parameters). */
  reset(): void {
    this._simTime = 0;
    this._referenceTime = 0;
    this._mode = 'wind';
    this._paused = false;
    this._budget = 0;
    this._tickCount = 0;
    this._side = 'A';
    this._stage = 'locked';
    this._catchEngaged = true;
    this._freeSpinAngleDeg = 0;
    this._beatSerial = 0;
    this._phase = 0;
    this._amplitude = 0;
    this._stiffnessFactor = 1;
    this._inertiaFactor = 1;
    this._dampingFactor = 1;
    this._handOffset = 0;
    this._faults = {
      disconnectedTrain: false,
      missingImpulse: false,
      jammedEscapement: false,
      increasedLoss: false,
    };
  }

  /**
   * Advance simulated time by `seconds`. Rejects negative or non-finite input
   * with no state change. All events are processed in chronological order, so
   * one large call gives the same result as many small calls.
   */
  advance(seconds: number): void {
    if (!Number.isFinite(seconds) || seconds < 0) {
      throw new RangeError('advance seconds must be a finite number >= 0');
    }
    if (seconds === 0 || this._paused) {
      return;
    }

    let remaining = seconds;
    // Guard against pathological loops from rounding near crossings.
    let iterations = 0;
    const maxIterations = 100_000 + Math.ceil(seconds * 1_000_000);

    while (remaining > 1e-12) {
      iterations += 1;
      if (iterations > maxIterations) {
        break;
      }
      if (!this._catchEngaged) {
        remaining = this.advanceUnregulated(remaining);
        continue;
      }
      remaining = this.advanceRegulated(remaining);
    }
  }

  private decayAmplitude(dt: number): void {
    if (dt <= 0 || this._amplitude <= 0) return;
    const tau = this.dampingTimeConstant;
    this._amplitude *= Math.exp(-dt / tau);
    if (this._amplitude < MODEL.restFloor) {
      this._amplitude = 0;
    }
  }

  private advanceClock(dt: number): void {
    this._simTime += dt;
    this._referenceTime += dt;
  }

  private escapeEligible(): boolean {
    return (
      this._budget > 0 &&
      !this._faults.disconnectedTrain &&
      !this._faults.missingImpulse &&
      !this._faults.jammedEscapement &&
      this._amplitude >= MODEL.engagementThreshold
    );
  }

  /** Unregulated teaching model: fast runaway, no beats counted. */
  private advanceUnregulated(remaining: number): number {
    if (this._budget <= 0) {
      this.advanceClock(remaining);
      this.decayAmplitude(remaining);
      return 0;
    }
    const energyTime = this._budget / MODEL.unregulatedDrainPerSecond;
    const dt = Math.min(remaining, energyTime);
    this.advanceClock(dt);
    this.decayAmplitude(dt);
    const speedScale = 0.35 + 0.65 * this._budget;
    this._freeSpinAngleDeg += MODEL.unregulatedDegPerSecond * speedScale * dt;
    this._budget = clamp01(this._budget - MODEL.unregulatedDrainPerSecond * dt);
    if (this._budget <= 1e-12) {
      this._budget = 0;
    }
    return remaining - dt;
  }

  /** Regulated mode: oscillator events at every phase crossing of PI. */
  private advanceRegulated(remaining: number): number {
    const omega = TAU * this.computeFrequency();

    if (this._amplitude <= 0) {
      // At rest: no oscillation, only time passes.
      this.advanceClock(remaining);
      return 0;
    }

    if (!this.escapeEligible()) {
      // No beat can happen (no drive, fault, or amplitude below threshold).
      // Oscillator still swings and decays, so nothing is invented.
      this.advanceClock(remaining);
      this.decayAmplitude(remaining);
      if (this._amplitude > 0) {
        this._phase += omega * remaining;
      }
      return 0;
    }

    const nextCrossingIndex = Math.floor(this._phase / Math.PI + 1e-12) + 1;
    const nextCrossingPhase = nextCrossingIndex * Math.PI;
    const dtToCrossing = Math.max(0, (nextCrossingPhase - this._phase) / omega);

    if (dtToCrossing > remaining + 1e-9) {
      this.advanceClock(remaining);
      this.decayAmplitude(remaining);
      this._phase += omega * remaining;
      return 0;
    }

    // Advance to the crossing and evaluate the event there. Clamp tiny
    // floating-point overshoot so an event exactly on the boundary is kept.
    const stepDt = Math.min(dtToCrossing, remaining);
    this.advanceClock(stepDt);
    this.decayAmplitude(stepDt);
    this._phase = nextCrossingPhase;

    if (this.escapeEligible()) {
      this.commitBeat();
    }
    return Math.max(0, remaining - stepDt);
  }

  private commitBeat(): void {
    this._tickCount += 1;
    this._beatSerial += 1;
    this._budget = clamp01(this._budget - NOMINAL.workPerBeat);
    if (this._budget < 1e-15) {
      this._budget = 0;
    }
    this._side = this._side === 'A' ? 'B' : 'A';
    this._stage = 'impulse';
    if (!this._faults.missingImpulse) {
      this._amplitude = clamp01(this._amplitude + MODEL.impulseGain);
    }
    // Stage returns to locked after the event; it is presentational only.
    this._stage = 'locked';
  }

  // ---------------------------------------------------------------- snapshot

  snapshot(): SimulationSnapshot {
    const indicatedSeconds = this._tickCount / NOMINAL.beatsPerSecond + this._handOffset;
    const frequencyHz = this.computeFrequency();
    const omega = TAU * frequencyHz;
    const displacement = this._amplitude * Math.sin(this._phase);
    const velocity = this._amplitude * omega * Math.cos(this._phase);
    const escapeDeg = this._tickCount * DEG_PER_BEAT.escape;

    return {
      simTime: this._simTime,
      referenceTime: this._referenceTime,
      mode: this._mode,
      paused: this._paused,
      status: this.status,
      budget: this._budget,
      tickCount: this._tickCount,
      side: this._side,
      stage: this._stage,
      catchEngaged: this._catchEngaged,
      freeSpinAngleDeg: this._freeSpinAngleDeg,
      oscillator: {
        phase: this._phase,
        displacement,
        velocity,
        amplitude: this._amplitude,
        stiffnessFactor: this._stiffnessFactor,
        inertiaFactor: this._inertiaFactor,
        dampingFactor: this._dampingFactor,
        frequencyHz,
      },
      handOffset: this._handOffset,
      faults: { ...this._faults },
      gears: {
        escapeDeg,
        fourthDeg: this._tickCount * DEG_PER_BEAT.fourth,
        thirdDeg: this._tickCount * DEG_PER_BEAT.third,
        centreDeg: this._tickCount * DEG_PER_BEAT.centre,
        barrelDeg: this._tickCount * DEG_PER_BEAT.barrel,
      },
      hands: {
        indicatedSeconds,
        // Small seconds follows the train only: non-hacking during time setting.
        secondsDialDeg: 6 * (this._tickCount / NOMINAL.beatsPerSecond),
        minutesDialDeg: 0.1 * indicatedSeconds,
        hoursDialDeg: indicatedSeconds / 120,
      },
      dailyDriftSeconds: 86400 * (frequencyHz / NOMINAL.frequencyHz - 1),
      beatSerial: this._beatSerial,
    };
  }
}
