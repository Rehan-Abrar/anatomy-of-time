/**
 * Pure gear-train helpers.
 *
 * These exist to verify the foundation's simulation layer is importable from
 * unit tests. No mechanical model is implemented in W00.
 */

export type Gear = {
  readonly id: string;
  /** Number of teeth. */
  readonly teeth: number;
};

/**
 * Angular speed ratio of a driven gear relative to its driving gear in a
 * directly meshing pair: ω_driven / ω_driver = −N_driver / N_driven.
 */
export function meshRatio(driver: Gear, driven: Gear): number {
  if (driver.teeth <= 0 || driven.teeth <= 0) {
    throw new RangeError('Gear tooth counts must be positive integers.');
  }
  return -driver.teeth / driven.teeth;
}

/**
 * Total speed ratio across an in-line chain of meshing gears.
 */
export function chainRatio(gears: readonly Gear[]): number {
  if (gears.length < 2) return 1;
  let ratio = 1;
  for (let i = 1; i < gears.length; i += 1) {
    const previous = gears[i - 1]!;
    const current = gears[i]!;
    ratio *= meshRatio(previous, current);
  }
  return ratio;
}
