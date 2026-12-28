import {
  balanceAssemblyMarkup,
  escapeAssemblyMarkup,
  wheelAssemblyMarkup,
} from '../illustrations/components';
import { spiralPath } from '../illustrations/geometry/gearGeometry';

/**
 * One shared experiment stage: two mechanisms drawn at the same scale.
 *
 * Left: a wheel bolted straight to the mainspring, nothing to slow it.
 * Right: the same spring, held back by an escapement and a balance.
 * Both carry the same charge; the visitor releases them together.
 */
export function compareLabMarkup(): string {
  const spring = spiralPath(0, 0, 5.5, 18, 80, 24);
  const hairspring = spiralPath(0, 0, 5, 12, 60, 22);
  return `
<svg class="hw hw--lab" viewBox="0 0 900 380" role="group"
  aria-labelledby="lab-title lab-desc">
  <title id="lab-title">Two springs, same charge</title>
  <desc id="lab-desc">On the left, a spring drives a wheel directly with nothing to slow it. On the right, the same spring drives an escape wheel held by a pallet fork and linked to a balance wheel and hairspring.</desc>

  <!-- left: bare spring and wheel -->
  <g transform="translate(230 185)">
    <circle r="126" class="lab-track" />
    <circle id="lab-wild-ring" r="126" pathLength="100" stroke-dasharray="45 100"
      class="lab-ring lab-ring--wild" transform="rotate(-90)" />
    <g id="lab-wild-wheel">
      ${wheelAssemblyMarkup({
        teeth: 30,
        outerR: 100,
        rootR: 88,
        spokes: 5,
        role: 'energy',
        jewelR: 7,
        web: false,
      })}
      <circle cy="-72" r="6" class="lab-mark lab-mark--wild" />
    </g>
    <path id="lab-wild-spring" class="lab-spring" d="${spring}" />
  </g>

  <!-- right: escape wheel + balance -->
  <g transform="translate(670 185)">
    <circle r="126" class="lab-track" />
    <circle id="lab-reg-ring" r="126" pathLength="100" stroke-dasharray="45 100"
      class="lab-ring lab-ring--reg" transform="rotate(-90)" />
    <g id="lab-reg-escape" transform="translate(-70 0) rotate(0)">
      ${escapeAssemblyMarkup(62, 6)}
    </g>
    <path d="M -40 -16 L 4 -8 L 6 8 L -40 16 L -27 0 Z" class="lab-fork" />
    <g id="lab-reg-balance" transform="translate(76 0) rotate(0)">
      ${balanceAssemblyMarkup(72, 9)}
      <path id="lab-hairspring" class="lab-hairspring" d="${hairspring}" />
    </g>
  </g>
</svg>`;
}
