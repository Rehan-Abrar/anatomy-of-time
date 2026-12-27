/** Small SVG geometry helpers shared by the three W02 prototypes. */

function polar(radius: number, angleRadians: number): [number, number] {
  return [radius * Math.cos(angleRadians), radius * Math.sin(angleRadians)];
}

export interface GearOptions {
  cx: number;
  cy: number;
  teeth: number;
  radius: number;
  toothDepth?: number;
  /** Fraction of the tooth pitch that is raised (0–0.5). */
  toothWidth?: number;
  /** Rotation offset in radians. */
  phase?: number;
}

/** Closed gear outline with trapezoid teeth centred on (cx, cy). */
export function gearPath(options: GearOptions): string {
  const { cx, cy, teeth, radius } = options;
  const depth = options.toothDepth ?? radius * 0.12;
  const tipWidth = options.toothWidth ?? 0.24;
  const phase = options.phase ?? 0;
  const step = (Math.PI * 2) / teeth;
  const rTip = radius;
  const rRoot = radius - depth;
  const points: string[] = [];

  for (let i = 0; i < teeth; i += 1) {
    const base = phase + i * step;
    const pattern: Array<[number, number]> = [
      [rRoot, base],
      [rTip, base + step * (0.5 - tipWidth)],
      [rTip, base + step * (0.5 + tipWidth)],
      [rRoot, base + step * 0.98],
    ];
    for (const [r, a] of pattern) {
      const [x, y] = polar(r, a);
      points.push(`${(cx + x).toFixed(2)} ${(cy + y).toFixed(2)}`);
    }
  }
  return `M ${points.join(' L ')} Z`;
}

/** Open spiral, used for mainsprings and hairsprings. */
export function spiralPath(
  cx: number,
  cy: number,
  turns: number,
  rStart: number,
  rEnd: number,
  phase = 0,
  samples = 180,
): string {
  const parts: string[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const t = i / samples;
    const r = rStart + (rEnd - rStart) * t;
    const a = phase + t * turns * Math.PI * 2;
    const [x, y] = polar(r, a);
    parts.push(`${i === 0 ? 'M' : 'L'} ${(cx + x).toFixed(2)} ${(cy + y).toFixed(2)}`);
  }
  return parts.join(' ');
}
