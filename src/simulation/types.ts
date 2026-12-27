export type CrownMode = 'wind' | 'set';
export type Status = 'stopped' | 'running';
export type PalletSide = 'A' | 'B';
export type EscapementStage = 'locked' | 'unlock' | 'impulse' | 'drop';

export interface Faults {
  /** Transmitted drive cannot reach the escapement. */
  disconnectedTrain: boolean;
  /** Impulse gain is zero: balance decays and ticks stop. */
  missingImpulse: boolean;
  /** Unlocking disabled: no ticks or wheel advance. */
  jammedEscapement: boolean;
  /** Higher damping: smaller sustained amplitude or stop. */
  increasedLoss: boolean;
}

export interface GearAngles {
  /** Degrees, unwrapped. Escape advances +12 per beat. */
  escapeDeg: number;
  fourthDeg: number;
  thirdDeg: number;
  centreDeg: number;
  barrelDeg: number;
}

export interface HandAngles {
  indicatedSeconds: number;
  secondsDialDeg: number;
  minutesDialDeg: number;
  hoursDialDeg: number;
}

export interface SimulationSnapshot {
  readonly simTime: number;
  readonly referenceTime: number;
  readonly mode: CrownMode;
  readonly paused: boolean;
  readonly status: Status;
  readonly budget: number;
  readonly tickCount: number;
  readonly side: PalletSide;
  readonly stage: EscapementStage;
  /** Catch (escapement) engaged. When false the train runs unregulated. */
  readonly catchEngaged: boolean;
  /** Unregulated escape-wheel angle in degrees (teaching model). */
  readonly freeSpinAngleDeg: number;
  readonly oscillator: {
    readonly phase: number;
    readonly displacement: number;
    readonly velocity: number;
    readonly amplitude: number;
    readonly stiffnessFactor: number;
    readonly inertiaFactor: number;
    readonly dampingFactor: number;
    readonly frequencyHz: number;
  };
  readonly handOffset: number;
  readonly faults: Faults;
  readonly gears: GearAngles;
  readonly hands: HandAngles;
  readonly dailyDriftSeconds: number;
  /** Increments on each committed beat. */
  readonly beatSerial: number;
}
