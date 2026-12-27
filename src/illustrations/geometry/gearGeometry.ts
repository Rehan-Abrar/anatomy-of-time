/**
 * Shared geometry primitives for the mechanical illustration library.
 * All coordinates are in SVG user units. Drawings are schematic, not manufacturing CAD.
 */

export const f = (n: number): string => n.toFixed(2);

export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

/** A watch-style wheel outline: slightly tapered club teeth around a rim. */
export function wheelPath(teeth: number, outerR: number, rootR: number): string {
  const step = 360 / teeth;
  const parts: string[] = [];
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step;
    const [x0, y0] = polar(0, 0, rootR, a);
    const [x1, y1] = polar(0, 0, outerR, a + step * 0.2);
    const [x2, y2] = polar(0, 0, outerR, a + step * 0.44);
    const [x3, y3] = polar(0, 0, rootR, a + step * 0.62);
    if (i === 0) parts.push(`M ${f(x0)} ${f(y0)}`);
    parts.push(`L ${f(x1)} ${f(y1)}`, `L ${f(x2)} ${f(y2)}`, `L ${f(x3)} ${f(y3)}`);
    const [nx, ny] = polar(0, 0, rootR, a + step);
    parts.push(`L ${f(nx)} ${f(ny)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

/** Escape wheel with 15 asymmetric pointed teeth and a deeper rim. */
export function escapeWheelPath(teeth = 15, outerR = 118, rootR = 92): string {
  const step = 360 / teeth;
  const parts: string[] = [];
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step;
    const [x0, y0] = polar(0, 0, rootR, a);
    const [x1, y1] = polar(0, 0, outerR, a + step * 0.34);
    const [x2, y2] = polar(0, 0, rootR * 0.985, a + step * 0.56);
    const [x3, y3] = polar(0, 0, rootR, a + step * 0.84);
    if (i === 0) parts.push(`M ${f(x0)} ${f(y0)}`);
    parts.push(
      `L ${f(x1)} ${f(y1)}`,
      `Q ${f((x1 + x2) / 2)} ${f((y1 + y2) / 2)} ${f(x2)} ${f(y2)}`,
      `L ${f(x3)} ${f(y3)}`,
      `L ${f(x0)} ${f(y0)}`,
    );
  }
  parts.push('Z');
  return parts.join(' ');
}

/** Small pinion leaves (the driving partner of a wheel). */
export function pinionPath(leaves: number, outerR: number, rootR: number): string {
  const step = 360 / leaves;
  const parts: string[] = [];
  for (let i = 0; i < leaves; i += 1) {
    const a = i * step;
    const [x0, y0] = polar(0, 0, rootR, a);
    const [x1, y1] = polar(0, 0, outerR, a + step * 0.18);
    const [x2, y2] = polar(0, 0, outerR, a + step * 0.6);
    const [x3, y3] = polar(0, 0, rootR, a + step * 0.78);
    if (i === 0) parts.push(`M ${f(x0)} ${f(y0)}`);
    parts.push(`L ${f(x1)} ${f(y1)}`, `L ${f(x2)} ${f(y2)}`, `L ${f(x3)} ${f(y3)}`);
    const [nx, ny] = polar(0, 0, rootR, a + step);
    parts.push(`L ${f(nx)} ${f(ny)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

/**
 * Archimedean spiral used for mainsprings and hairsprings.
 * `breathe` deforms the spacing so the coil visibly tightens or relaxes.
 */
export function spiralPath(
  cx: number,
  cy: number,
  turns: number,
  rInner: number,
  rOuter: number,
  phaseDeg = 0,
  breathe = 0,
): string {
  const samples = Math.ceil(turns * 64);
  const parts: string[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const t = i / samples;
    const angle = phaseDeg + t * turns * 360;
    const eased = t + breathe * 0.08 * Math.sin(Math.PI * t);
    const radius = rInner + (rOuter - rInner) * eased;
    const [x, y] = polar(cx, cy, radius, angle);
    parts.push(`${i === 0 ? 'M' : 'L'} ${f(x)} ${f(y)}`);
  }
  return parts.join(' ');
}

/** Tapered spokes drawn as filled shapes rather than uniform strokes. */
export function spokeMarkup(
  innerR: number,
  outerR: number,
  count: number,
  halfWidthInner: number,
  halfWidthOuter: number,
  offsetDeg = 0,
): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const a = offsetDeg + (360 / count) * i;
    const [ix1, iy1] = polar(0, 0, innerR, a);
    const [ox1, oy1] = polar(0, 0, outerR, a);
    const r = (Math.PI / 180) * a;
    const nx = Math.cos(r);
    const ny = Math.sin(r);
    const [ix2, iy2] = [ix1 - ny * halfWidthInner, iy1 + nx * halfWidthInner];
    const [ix3, iy3] = [ix1 + ny * halfWidthInner, iy1 - nx * halfWidthInner];
    const [ox2, oy2] = [ox1 - ny * halfWidthOuter, oy1 + nx * halfWidthOuter];
    const [ox3, oy3] = [ox1 + ny * halfWidthOuter, oy1 - nx * halfWidthOuter];
    parts.push(
      `<path d="M ${f(ix2)} ${f(iy2)} L ${f(ox2)} ${f(oy2)} L ${f(ox3)} ${f(oy3)} L ${f(ix3)} ${f(iy3)} Z" class="mi-spoke" />`,
    );
  }
  return parts.join('');
}

export function screwMarkup(x: number, y: number, r = 4.5, slotDeg = 20): string {
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${slotDeg})">
    <circle r="${f(r)}" class="mi-screw" />
    <line x1="${f(-r * 0.62)}" y1="0" x2="${f(r * 0.62)}" y2="0" class="mi-screw-slot" />
  </g>`;
}

export function jewelMarkup(x: number, y: number, r: number): string {
  return `<g transform="translate(${f(x)} ${f(y)})">
    <circle r="${f(r + 2.5)}" class="mi-jewel-ring" />
    <circle r="${f(r)}" class="mi-jewel" />
    <circle r="${f(r * 0.35)}" class="mi-jewel-hole" />
  </g>`;
}

export function rimScrewsMarkup(radius: number, count: number, r = 4.5): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const [x, y] = polar(0, 0, radius, (360 / count) * i + 14);
    parts.push(screwMarkup(x, y, r, (360 / count) * i + 40));
  }
  return parts.join('');
}

export function toothRingMarkup(
  count: number,
  rInner: number,
  rOuter: number,
  width = 1.4,
): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const a = (360 / count) * i;
    const [x1, y1] = polar(0, 0, rInner, a);
    const [x2, y2] = polar(0, 0, rOuter, a);
    parts.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke-width="${width}" class="mi-mark" />`,
    );
  }
  return parts.join('');
}
