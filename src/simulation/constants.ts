/**
 * Nominal constants for the ETA/Unitas 6498-1 inspired educational model.
 * Sources: docs/research/horology/02-reference-calibre.md,
 * docs/architecture/mechanical-model-specification.md, reference-data/calibre-6498-1.json.
 *
 * These are model constants, not measurements of a physical movement.
 */
export const NOMINAL = {
  /** Full oscillations per second (balance wheel). */
  frequencyHz: 2.5,
  /** Beats (escape events) per second: two beats per full oscillation. */
  beatsPerSecond: 5,
  beatsPerHour: 18000,
  /** Escape wheel has 15 teeth; each tooth pitch is 24 degrees (two beats). */
  escapeTeeth: 15,
  /** Net escape-wheel advance per completed beat (half the 24° tooth pitch), degrees. */
  escapeDegPerBeat: 12,
  /** Beats for one full escape-wheel revolution (15 teeth * 2). */
  beatsPerEscapeRev: 30,
  /** Typical 52 h of running expressed in beats: 52 * 3600 * 5. */
  nominalBudgetBeats: 936000,
  /** Normalised work consumed per completed beat at nominal budget. */
  workPerBeat: 1 / 936000,
  /** Barrel-to-escape multiplication: (88/12)*(80/10)*(60/8)*(70/7) = 4400. */
  barrelToEscapeRatio: 4400,
} as const;

/** Going-train tooth counts from the W01 specification. */
export const TRAIN = {
  barrelTeeth: 88,
  centrePinionTeeth: 12,
  centreWheelTeeth: 80,
  thirdPinionTeeth: 10,
  thirdWheelTeeth: 60,
  fourthPinionTeeth: 8,
  fourthWheelTeeth: 70,
  escapePinionTeeth: 7,
  escapeWheelTeeth: 15,
  /** Motion works reduction (centre wheel to hour hand). */
  motionWorksReduction: 12,
} as const;

/** Derived ratio helpers (exact rational relationships). */
export const RATIOS = {
  barrelToCentre: TRAIN.barrelTeeth / TRAIN.centrePinionTeeth,
  centreToThird: TRAIN.centreWheelTeeth / TRAIN.thirdPinionTeeth,
  thirdToFourth: TRAIN.thirdWheelTeeth / TRAIN.fourthPinionTeeth,
  fourthToEscape: TRAIN.fourthWheelTeeth / TRAIN.escapePinionTeeth,
  fourthToThird: 7.5,
  thirdToCentre: 8,
  centreToBarrel: TRAIN.barrelTeeth / TRAIN.centrePinionTeeth,
} as const;

/** Degrees per completed beat on each rotating member (rear-view signs per contract). */
export const DEG_PER_BEAT = {
  escape: 12,
  fourth: -12 / 10,
  third: 12 / 10 / 7.5,
  centre: -12 / 10 / 7.5 / 8,
  barrel: 12 / 10 / 7.5 / 8 / (88 / 12),
} as const;
