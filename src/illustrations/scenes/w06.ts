/**
 * W06 comparison scenes: small teaching illustrations added to make cause and
 * effect visible. They are schematic teaching drawings, not extra simulation
 * models — every moving part is driven by an engine snapshot.
 */
import {
  escapeWheelPath,
  jewelMarkup,
  spiralPath,
  toothRingMarkup,
} from '../geometry/gearGeometry';
import { balanceAssemblyMarkup } from '../components';

export const REGULATED_MINI_CENTRE = { x: 92, y: 118 };
export const REGULATED_BALANCE_CENTRE = { x: 232, y: 118 };

/** Chapter 02: the same spring, but held back by an escapement and balance. */
export function regulatedMiniMarkup(): string {
  return `
<svg class="hw hw--regulated-mini" viewBox="0 0 320 232" role="img"
  aria-labelledby="regulated-mini-title regulated-mini-desc">
  <title id="regulated-mini-title">The same spring with a catch in the way</title>
  <desc id="regulated-mini-desc">A small escape wheel and balance. Instead of unwinding at once, the wheel steps forward 12 degrees on each beat while the balance swings back and forth.</desc>

  <g transform="translate(${REGULATED_MINI_CENTRE.x} ${REGULATED_MINI_CENTRE.y})">
    <circle r="74" class="mi-guide-ring" />
    ${toothRingMarkup(24, 66, 72, 1)}
  </g>
  <g id="cmp-escape" transform="translate(${REGULATED_MINI_CENTRE.x} ${REGULATED_MINI_CENTRE.y}) rotate(0)">
    <path d="${escapeWheelPath(15, 60, 46)}" class="mi-escape" />
    <circle r="43" class="mi-escape-rim" />
    <circle r="36" class="mi-escape-web" />
    <circle r="10" class="mi-escape-hub" />
    ${jewelMarkup(0, 0, 4)}
  </g>

  <path d="M 148 118 L 178 118" class="mi-stem-line" />
  <path d="M 168 110 L 186 118 L 168 126 Z" class="mi-fork" />

  <g transform="translate(${REGULATED_BALANCE_CENTRE.x} ${REGULATED_BALANCE_CENTRE.y})">
    <circle r="52" class="mi-guide-ring" />
    <g id="cmp-balance" transform="rotate(0)">
      ${balanceAssemblyMarkup(44, 8)}
    </g>
    <path id="cmp-hairspring" class="hw-hairspring hw-hairspring--small" d="${spiralPath(0, 0, 4.6, 8, 34, 20)}" />
    <circle r="7" class="mi-balance-hub" />
  </g>

  <text x="92" y="214" text-anchor="middle" class="hw-label">escape wheel</text>
  <text x="232" y="214" text-anchor="middle" class="hw-label">balance</text>
</svg>`;
}

export const REFERENCE_BALANCE_CENTRE = { x: 82, y: 82 };

/** Chapter 05: a fixed reference oscillator to compare a tuned one against. */
export function referenceBalanceMarkup(): string {
  return `
<svg class="hw hw--refbalance" viewBox="0 0 164 164" role="img"
  aria-labelledby="ref-balance-title">
  <title id="ref-balance-title">Reference balance swinging at the normal rhythm</title>
  <g transform="translate(${REFERENCE_BALANCE_CENTRE.x} ${REFERENCE_BALANCE_CENTRE.y})">
    <circle r="74" class="mi-guide-ring" />
    <g id="ref-balance" transform="rotate(0)">
      ${balanceAssemblyMarkup(62, 8)}
      <circle cx="0" cy="-62" r="5" class="ref-mark" />
    </g>
    <path id="ref-spring" class="hw-hairspring hw-hairspring--small" d="${spiralPath(0, 0, 4.8, 10, 46, 20)}" />
    <circle r="9" class="mi-balance-hub" />
  </g>
</svg>`;
}

/** Chapter 05: the two springs side by side so their jobs can be told apart. */
export function springPairMarkup(): string {
  return `
<svg class="hw hw--springpair" viewBox="0 0 560 250" role="img"
  aria-labelledby="springpair-title springpair-desc">
  <title id="springpair-title">The mainspring and the hairspring</title>
  <desc id="springpair-desc">Two different springs. The mainspring in its barrel slowly gives back the energy stored by winding. The hairspring at the centre of the balance tightens and relaxes twice per oscillation and sets the rhythm.</desc>

  <g transform="translate(140 122)">
    <circle r="92" class="mi-drum-wall" />
    <circle r="82" class="mi-drum-cavity" />
    <path id="pair-mainspring" class="hw-spring hw-spring--barrel" d="" />
    <circle r="18" class="mi-arbor-disc" />
    ${jewelMarkup(0, 0, 5)}
    <path class="pair-arrow" d="M -96 0 A 96 96 0 0 1 -46 -84" />
  </g>
  <text x="140" y="236" text-anchor="middle" class="hw-label">Mainspring · winds down slowly</text>

  <g transform="translate(420 122)">
    <circle r="76" class="mi-guide-ring" />
    <g id="pair-balance" transform="rotate(0)">
      ${balanceAssemblyMarkup(64, 10)}
    </g>
    <path id="pair-hairspring" class="hw-hairspring" d="${spiralPath(0, 0, 4.8, 12, 48, 20)}" />
    <circle r="10" class="mi-balance-hub" />
    ${jewelMarkup(0, 0, 4)}
  </g>
  <text x="420" y="236" text-anchor="middle" class="hw-label">Hairspring · tightens and relaxes</text>

  <path d="M 268 122 L 300 122" class="pair-divider" stroke-dasharray="4 8" />
</svg>`;
}
