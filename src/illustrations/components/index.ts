import {
  escapeWheelPath,
  f,
  jewelMarkup,
  pinionPath,
  polar,
  rimScrewsMarkup,
  screwMarkup,
  spokeMarkup,
  wheelPath,
} from '../geometry/gearGeometry';

export type Role = 'energy' | 'motion' | 'impulse' | 'steel';

export interface WheelOptions {
  teeth: number;
  outerR: number;
  rootR: number;
  spokes?: number;
  role?: Role;
  pinionLeaves?: number;
  pinionOuterR?: number;
  pinionRootR?: number;
  jewelR?: number;
  spokeHalfInner?: number;
  spokeHalfOuter?: number;
  web?: boolean;
}

/**
 * A complete wheel and pinion assembly drawn around its arbor at (0,0).
 * The pinion sits on the same arbor, slightly underneath the larger wheel.
 */
export function wheelAssemblyMarkup(o: WheelOptions): string {
  const role = o.role ?? 'motion';
  const spokes = o.spokes ?? 5;
  const web = o.web ?? true;
  let out = '';

  if (o.pinionLeaves && o.pinionOuterR && o.pinionRootR) {
    out += `<path d="${pinionPath(o.pinionLeaves, o.pinionOuterR, o.pinionRootR)}" class="mi-pinion" />`;
    out += `<circle r="${f(o.pinionRootR * 0.62)}" class="mi-pinion-hub" />`;
  }

  out += `<path d="${wheelPath(o.teeth, o.outerR, o.rootR)}" class="mi-wheel mi-role--${role}" />`;
  if (web) {
    out += `<circle r="${f(o.rootR * 0.94)}" class="mi-wheel-band" />`;
    out += `<circle r="${f(o.rootR * 0.8)}" class="mi-wheel-web" />`;
    out += spokeMarkup(
      o.rootR * 0.2,
      o.rootR * 0.84,
      spokes,
      o.spokeHalfInner ?? 3.6,
      o.spokeHalfOuter ?? 5.2,
    );
    for (let i = 0; i < spokes; i += 1) {
      const [x, y] = polar(0, 0, o.rootR * 0.63, (360 / spokes) * i + 180 / spokes);
      out += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(3, o.rootR * 0.075))}" class="mi-cutout" />`;
    }
  }
  out += `<circle r="${f(o.rootR * 0.19)}" class="mi-hub" />`;
  out += `<circle r="${f(o.rootR * 0.13)}" class="mi-arbor" />`;
  if (o.jewelR) out += jewelMarkup(0, 0, o.jewelR);
  return out;
}

/** Refined escape wheel (15 pointed teeth) with a cut-out rim and hub jewel. */
export function escapeAssemblyMarkup(outerR: number, jewelR = 5): string {
  const rootR = outerR * 0.78;
  return `
    <path d="${escapeWheelPath(15, outerR, rootR)}" class="mi-escape" />
    <circle r="${f(rootR * 0.94)}" class="mi-escape-rim" />
    <circle r="${f(rootR * 0.76)}" class="mi-escape-web" />
    ${spokeMarkup(rootR * 0.2, rootR * 0.82, 5, outerR * 0.045, outerR * 0.06, 10)}
    <circle r="${f(rootR * 0.2)}" class="mi-escape-hub" />
    ${jewelMarkup(0, 0, jewelR)}
  `;
}

/** Balance wheel: rim, screws, three tapered spokes, hub (hairspring added by scenes). */
export function balanceAssemblyMarkup(outerR: number, screwCount = 12): string {
  const innerR = outerR * 0.9;
  return `
    <circle r="${f(outerR)}" class="mi-balance-rim" />
    <circle r="${f(innerR)}" class="mi-balance-rim-inner" />
    ${rimScrewsMarkup((outerR + innerR) / 2, screwCount, outerR * 0.032)}
    ${spokeMarkup(outerR * 0.16, innerR * 0.92, 3, outerR * 0.035, outerR * 0.05)}
    <circle r="${f(outerR * 0.2)}" class="mi-balance-hub" />
    <circle r="${f(outerR * 0.1)}" class="mi-arbor" />
  `;
}

/** Two-stone pallet fork around its pivot at (0,0); stones sit on the left. */
export function palletForkMarkup(): string {
  return `
    <path d="M -2 30 L -10 2 L -108 -44 L -118 -22 L -32 22 L -26 42 Z" class="mi-fork" />
    <path d="M -10 2 L -100 58 L -82 76 L -2 30 Z" class="mi-fork" />
    <path d="M 6 -6 L 54 6 L 50 16 L 2 6 Z" class="mi-fork" />
    <path d="M 54 0 L 74 -8 L 76 2 L 58 12 L 54 22 L 70 28 L 66 38 L 48 26 Z" class="mi-fork mi-fork--tail" />
    <g id="pallet-entry" class="pallet-stone" transform="rotate(-34 -132 -34)">
      <rect x="-140" y="-52" width="17" height="40" rx="5" class="mi-stone" />
    </g>
    <g id="pallet-exit" class="pallet-stone" transform="rotate(32 -106 68)">
      <rect x="-114" y="48" width="17" height="40" rx="5" class="mi-stone" />
    </g>
    ${jewelMarkup(0, 0, 8)}
  `;
}

/** Ruby jewel bearing with a gold chaton ring. */
export const jewel = jewelMarkup;
export const screw = screwMarkup;
