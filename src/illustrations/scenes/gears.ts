import { f, polar, spiralPath } from '../geometry/gearGeometry';
import { balanceAssemblyMarkup, escapeAssemblyMarkup, wheelAssemblyMarkup } from '../components';

export const GEAR_DRIVER_CENTRE = { x: 220, y: 220 };

const DRIVER_TEETH = 40;
const DRIVER_OUTER = 96;
const DRIVER_ROOT = 87;
const DRIVER_PITCH = 82;

/** Two meshing gears with geometry chosen from the driven wheel's tooth count. */
export function gearPlaygroundMarkup(drivenTeeth: number, driverAngleDeg = 0): string {
  const ratio = drivenTeeth / DRIVER_TEETH;
  const drivenOuter = DRIVER_OUTER * ratio;
  const drivenRoot = DRIVER_ROOT * ratio;
  const drivenPitch = DRIVER_PITCH * ratio;
  const drivenX = GEAR_DRIVER_CENTRE.x + DRIVER_PITCH + drivenPitch;
  const drivenY = GEAR_DRIVER_CENTRE.y;
  const drivenAngle = -driverAngleDeg / ratio;

  const arc = (cx: number, cy: number, r: number, from: number, to: number, sweep: number) => {
    const [x0, y0] = polar(cx, cy, r, from);
    const [x1, y1] = polar(cx, cy, r, to);
    return `M ${f(x0)} ${f(y0)} A ${f(r)} ${f(r)} 0 0 ${sweep} ${f(x1)} ${f(y1)}`;
  };

  const driverArrowR = DRIVER_OUTER + 20;
  const drivenArrowR = drivenOuter + 18;
  return `
<svg class="hw hw--gears" viewBox="55 70 510 322" role="group"
  aria-label="A 40-tooth driver wheel meshing with a driven wheel">
  <defs>
    <marker id="gear-arrow-head" viewBox="0 0 10 10" refX="8" refY="5"
      markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" class="gear-arrow-head" />
    </marker>
  </defs>
  <rect x="58" y="74" width="504" height="314" rx="18" class="gear-panel-bg" />
  <g id="gear-driver" transform="translate(${GEAR_DRIVER_CENTRE.x} ${GEAR_DRIVER_CENTRE.y}) rotate(${f(driverAngleDeg)})" tabindex="0" role="button" aria-label="Driver wheel, 40 teeth. Drag or use left and right arrows to turn.">
    ${wheelAssemblyMarkup({
      teeth: DRIVER_TEETH,
      outerR: DRIVER_OUTER,
      rootR: DRIVER_ROOT,
      spokes: 5,
      role: 'motion',
      jewelR: 7,
    })}
    <circle r="16" class="gear-marker" />
    <circle cx="0" cy="${-DRIVER_ROOT * 0.76}" r="7" class="gear-mark gear-mark--driver" />
  </g>
  <g id="gear-driven" transform="translate(${f(drivenX)} ${f(drivenY)}) rotate(${f(drivenAngle)})">
    ${wheelAssemblyMarkup({
      teeth: drivenTeeth,
      outerR: drivenOuter,
      rootR: drivenRoot,
      spokes: drivenTeeth >= 30 ? 5 : drivenTeeth >= 20 ? 4 : 3,
      role: 'energy',
      jewelR: drivenTeeth >= 20 ? 5 : 3,
    })}
    <circle r="${f(Math.max(6, drivenRoot * 0.22))}" class="gear-marker gear-marker--driven" />
    <circle cx="0" cy="${f(-drivenRoot * 0.7)}" r="${f(Math.max(4, drivenRoot * 0.1))}" class="gear-mark gear-mark--driven" />
  </g>
  <path id="gear-arrow-driver" class="gear-arrow" marker-end="url(#gear-arrow-head)"
    d="${arc(GEAR_DRIVER_CENTRE.x, GEAR_DRIVER_CENTRE.y, driverArrowR, -142, -38, 1)}" />
  <path id="gear-arrow-driven" class="gear-arrow gear-arrow--driven" marker-end="url(#gear-arrow-head)"
    d="${arc(drivenX, drivenY, drivenArrowR, 142, 38, 0)}" />
  <text x="150" y="366" text-anchor="middle" class="hw-label">driver · 40 teeth</text>
  <text x="${Math.max(330, drivenX + 34)}" y="366" text-anchor="middle" class="hw-label">driven · ${drivenTeeth} teeth</text>
</svg>`;
}

/** Input wheel → idler pinion/wheel pair → output pinion. */
export function compoundSceneMarkup(): string {
  return `
<svg class="hw hw--compound" viewBox="0 58 196 120" role="img"
  aria-label="A compound wheel and pinion pair">
  <g id="compound-input" transform="translate(56 116) rotate(0)">
    ${wheelAssemblyMarkup({
      teeth: 40,
      outerR: 50,
      rootR: 44,
      spokes: 4,
      role: 'motion',
      jewelR: 4,
    })}
  </g>
  <g id="compound-idler" transform="translate(133 116) rotate(0)">
    ${wheelAssemblyMarkup({
      teeth: 30,
      outerR: 32,
      rootR: 27,
      spokes: 4,
      role: 'energy',
      pinionLeaves: 10,
      pinionOuterR: 13,
      pinionRootR: 10,
      jewelR: 3,
    })}
  </g>
  <g id="compound-output" transform="translate(176 116) rotate(0)">
    ${wheelAssemblyMarkup({
      teeth: 10,
      outerR: 15,
      rootR: 12,
      spokes: 3,
      role: 'impulse',
      jewelR: 3,
    })}
  </g>
</svg>`;
}

/** Side elevation: a wheel and its pinion sitting on one shaft. */
export function shaftSideViewMarkup(): string {
  return `
<svg class="hw hw--shaft" viewBox="0 0 210 146" role="img"
  aria-label="Side view of one shaft carrying a large wheel and a small pinion">
  <line x1="14" y1="64" x2="196" y2="64" class="shaft-line" />
  <ellipse cx="66" cy="64" rx="7" ry="44" class="shaft-disc" />
  <ellipse cx="140" cy="64" rx="6" ry="15" class="shaft-disc shaft-disc--pinion" />
  <circle id="shaft-wheel-dot" cx="70" cy="22" r="4.5" class="shaft-dot" />
  <circle id="shaft-pinion-dot" cx="144" cy="51" r="3.5" class="shaft-dot shaft-dot--pinion" />
  <text x="66" y="134" text-anchor="middle" class="hw-label">wheel</text>
  <text x="140" y="134" text-anchor="middle" class="hw-label">pinion</text>
  <text x="176" y="52" text-anchor="middle" class="hw-label hw-label--small">shaft</text>
</svg>`;
}

const TRAIN_STAGES = [
  { id: 'barrel', label: 'Barrel · 88', x: 100, teeth: 88, outer: 62, root: 55, role: 'energy' },
  {
    id: 'centre',
    label: 'Centre · 80 / 12',
    x: 270,
    teeth: 80,
    outer: 52,
    root: 46,
    role: 'motion',
  },
  { id: 'third', label: 'Third · 60 / 10', x: 440, teeth: 60, outer: 42, root: 37, role: 'motion' },
  {
    id: 'fourth',
    label: 'Fourth · 70 / 8',
    x: 610,
    teeth: 70,
    outer: 46,
    root: 40,
    role: 'motion',
  },
  {
    id: 'escape',
    label: 'Escape · 15 / 7',
    x: 790,
    teeth: 15,
    outer: 34,
    root: 27,
    role: 'impulse',
  },
] as const;

export function trainSceneMarkup(): string {
  const wheels = TRAIN_STAGES.map((stage, i) => {
    const inner =
      stage.id === 'escape'
        ? escapeAssemblyMarkup(stage.outer, 4)
        : wheelAssemblyMarkup({
            teeth: stage.teeth,
            outerR: stage.outer,
            rootR: stage.root,
            spokes: 5,
            role: stage.role,
            ...(i > 0
              ? {
                  pinionLeaves: i === 1 ? 12 : i === 2 ? 10 : i === 3 ? 8 : 7,
                  pinionOuterR: 14,
                  pinionRootR: 10,
                }
              : {}),
            jewelR: 4,
          });
    return `
  <g class="train-stage" data-stage="${i + 1}" transform="translate(${stage.x} 110)">
    <circle r="${stage.outer + 12}" class="train-ring" />
    <g id="train-wheel-${stage.id}" class="train-wheel">${inner}</g>
    <text x="0" y="104" text-anchor="middle" class="hw-label">${stage.label}</text>
  </g>`;
  }).join('');
  return `
<svg class="hw hw--train" viewBox="0 0 900 240" role="img"
  aria-label="The going train from barrel to escape wheel">
  ${wheels}
  <g class="train-arrows" aria-hidden="true">
    <path d="M 176 110 L 206 110" class="train-arrow" data-arrow="1" />
    <path d="M 346 110 L 376 110" class="train-arrow" data-arrow="2" />
    <path d="M 516 110 L 546 110" class="train-arrow" data-arrow="3" />
    <path d="M 686 110 L 716 110" class="train-arrow" data-arrow="4" />
  </g>
</svg>`;
}

/** Small isolated balance-and-escape scene for the final repair challenge. */
export function repairSceneMarkup(): string {
  return `
<svg class="hw hw--repair" viewBox="0 0 560 420" role="img"
  aria-label="A balance wheel and escape wheel for the repair challenge">
  <circle cx="280" cy="210" r="190" class="mi-mainplate" />
  <circle cx="280" cy="210" r="176" class="mi-mainplate-ring" />
  <g id="repair-escape" transform="translate(180 200) rotate(0)">
    ${escapeAssemblyMarkup(68, 0)}
  </g>
  <g id="repair-rotor" transform="translate(370 218) rotate(0)">
    ${balanceAssemblyMarkup(76, 12)}
    <path id="repair-spring" class="hw-hairspring" d="${spiralPath(0, 0, 5.4, 12, 58, 20)}" />
  </g>
  <path d="M 250 188 L 292 205 L 288 214 L 246 196 Z" class="mi-fork" />
</svg>`;
}
