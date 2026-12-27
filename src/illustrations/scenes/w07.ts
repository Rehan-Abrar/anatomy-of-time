/**
 * W07 workshop scene: one schematic movement that carries all four repair
 * scenarios. Every moving part is driven by a WatchEngine snapshot; scenario
 * ownership only changes which part is highlighted and which control is live.
 *
 * The drawing is a deliberately simplified teaching mechanism. It is not a
 * servicing diagram and not manufacturing CAD.
 */
import {
  f,
  jewelMarkup,
  polar,
  screwMarkup,
  spiralPath,
  wheelPath,
} from '../geometry/gearGeometry';
import { balanceAssemblyMarkup, escapeAssemblyMarkup, wheelAssemblyMarkup } from '../components';

export const WORKSHOP_LAYOUT = {
  dial: { x: 78, y: 88, r: 46 },
  crown: { x: 46, y: 262 },
  barrel: { x: 158, y: 262 },
  centre: { x: 282, y: 196 },
  third: { x: 372, y: 292 },
  fourth: { x: 462, y: 196 },
  /** Engaged coupling position; the disengaged state is offset by `slide`. */
  coupling: { x: 514, y: 257, slide: { x: -30, y: 24 } },
  escape: { x: 566, y: 318 },
  lever: { x: 622, y: 252 },
  balance: { x: 660, y: 166 },
  reference: { x: 552, y: 66 },
} as const;

/** Weight radius range on the workshop balance (inertiaFactor 0.92 … 1.10). */
export const WORKSHOP_WEIGHT_RADIUS = { min: 36, max: 53 } as const;

function dialMarkup(): string {
  const cx = WORKSHOP_LAYOUT.dial.x;
  const cy = WORKSHOP_LAYOUT.dial.y;
  const marks: string[] = [];
  for (let i = 0; i < 12; i += 1) {
    const [x1, y1] = polar(0, 0, 36, i * 30);
    const [x2, y2] = polar(0, 0, 43, i * 30);
    marks.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="ws-dial-mark" />`,
    );
  }
  return `
  <g class="ws-part ws-part--dial" transform="translate(${cx} ${cy})" aria-hidden="true">
    <circle r="${WORKSHOP_LAYOUT.dial.r}" class="ws-dial" />
    ${marks.join('')}
    <circle r="38" class="ws-dial-inner" />
    <g id="ws-hand-hour" transform="rotate(0)">
      <line x1="0" y1="4" x2="0" y2="-20" class="ws-hand ws-hand--hour" />
    </g>
    <g id="ws-hand-minute" transform="rotate(0)">
      <line x1="0" y1="6" x2="0" y2="-31" class="ws-hand ws-hand--minute" />
    </g>
    <circle r="4" class="mi-hub" />
  </g>`;
}

function crownMarkup(): string {
  const { x, y } = WORKSHOP_LAYOUT.crown;
  const knurls = Array.from({ length: 12 })
    .map((_, i) => {
      const [x1, y1] = polar(0, 0, 16, i * 30);
      const [x2, y2] = polar(0, 0, 20, i * 30);
      return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="mi-crown-knurl-line" />`;
    })
    .join('');
  return `
  <path d="M ${x + 20} ${y} L ${WORKSHOP_LAYOUT.barrel.x - 62} ${y}" class="mi-stem-line" />
  <g class="ws-part ws-part--crown">
    <circle cx="${x}" cy="${y}" r="30" class="ws-halo" />
    <g id="ws-crown-orbit" class="ws-orbit" role="button" tabindex="0"
       aria-label="Crown. Drag in a circle or press the arrow keys to wind the spring.">
      <circle cx="${x}" cy="${y}" r="32" class="hw-orbit" />
      <circle cx="${x}" cy="${y}" r="32" class="hw-hit" />
      <g id="ws-crown" transform="translate(${x} ${y}) rotate(0)">
        <circle r="21" class="mi-crown-body" />
        ${knurls}
        <circle r="11" class="mi-crown-cap" />
        <line x1="0" y1="-10" x2="0" y2="-18" class="mi-crown-mark" />
      </g>
    </g>
  </g>`;
}

function barrelMarkup(): string {
  const { x, y } = WORKSHOP_LAYOUT.barrel;
  return `
  <g class="ws-part ws-part--barrel" transform="translate(${x} ${y})">
    <circle r="88" class="ws-halo" />
    <circle r="82" class="mi-guide-ring" />
    <g id="ws-barrel" transform="rotate(0)">
      <path d="${wheelPath(36, 76, 68)}" class="mi-wheel mi-role--energy" />
      <circle r="65" class="mi-wheel-web" />
      <circle r="64" class="ws-barrel-cavity" />
      <path id="ws-spring" class="ws-spring" d="" />
      <circle r="20" class="mi-arbor-disc" />
      ${jewelMarkup(0, 0, 5)}
    </g>
  </g>`;
}

function trainMarkup(): string {
  const c = WORKSHOP_LAYOUT.centre;
  const t = WORKSHOP_LAYOUT.third;
  const fw = WORKSHOP_LAYOUT.fourth;
  return `
  <g class="ws-part ws-part--train">
    <g transform="translate(${c.x} ${c.y})">
      <circle r="58" class="ws-halo" />
      <g id="ws-centre" transform="rotate(0)">
        ${wheelAssemblyMarkup({ teeth: 30, outerR: 47, rootR: 39, spokes: 5, role: 'motion', jewelR: 4 })}
      </g>
    </g>
    <g transform="translate(${t.x} ${t.y})">
      <circle r="48" class="ws-halo" />
      <g id="ws-third" transform="rotate(0)">
        ${wheelAssemblyMarkup({ teeth: 24, outerR: 37, rootR: 30, spokes: 5, role: 'motion', jewelR: 4 })}
      </g>
    </g>
    <g transform="translate(${fw.x} ${fw.y})">
      <circle r="40" class="ws-halo" />
      <g id="ws-fourth" transform="rotate(0)">
        ${wheelAssemblyMarkup({ teeth: 20, outerR: 29, rootR: 23, spokes: 4, role: 'motion', jewelR: 3.5 })}
      </g>
    </g>
  </g>`;
}

function couplingMarkup(): string {
  const { x, y } = WORKSHOP_LAYOUT.coupling;
  const e = WORKSHOP_LAYOUT.escape;
  return `
  <g class="ws-part ws-part--coupling">
    <circle cx="${x}" cy="${y}" r="34" class="ws-halo" />
    <line x1="${e.x - 12}" y1="${e.y - 14}" x2="${x}" y2="${y}" class="ws-rail" aria-hidden="true" />
    <g id="ws-coupling" transform="translate(${x} ${y})" role="button" tabindex="0"
       aria-label="Transmission coupling. Drag it into mesh, or press the arrow keys.">
      <circle r="22" class="hw-hit" />
      <path d="${wheelPath(10, 15, 10.5)}" class="mi-wheel mi-role--motion" />
      <circle r="7" class="mi-pinion-hub" />
      <circle r="3" class="mi-arbor" />
    </g>
  </g>`;
}

function escapementMarkup(): string {
  const e = WORKSHOP_LAYOUT.escape;
  const l = WORKSHOP_LAYOUT.lever;
  return `
  <g class="ws-part ws-part--escape" transform="translate(${e.x} ${e.y})">
    <circle r="44" class="ws-halo" />
    <circle r="40" class="mi-guide-ring" />
    <g id="ws-escape" transform="rotate(0)">
      ${escapeAssemblyMarkup(32, 4)}
    </g>
  </g>

  <g class="ws-part ws-part--impulse" transform="translate(${l.x} ${l.y})">
    <circle r="52" class="ws-halo" />
    <g id="ws-impulse-lever" class="ws-lever" transform="rotate(-19)" role="button" tabindex="0"
       aria-label="Impulse lever. Drag it down to the escapement, or press the arrow keys.">
      <path d="M 0 0 L -30 46 L -20 52 L 4 12 Z" class="mi-fork" />
      <circle cx="-25" cy="48" r="7" class="mi-stone" />
      <path d="M 2 -6 L 26 -34 L 36 -26 L 12 4 Z" class="mi-fork mi-fork--tail" />
      <circle cx="-22" cy="42" r="13" class="hw-hit" />
      <circle cx="-22" cy="42" r="6" class="ws-knob" />
      ${jewelMarkup(0, 0, 6)}
    </g>
  </g>`;
}

function balanceMarkup(): string {
  const b = WORKSHOP_LAYOUT.balance;
  const weightSvg = (id: string, sign: number, label: string): string => `
    <g id="${id}" class="ws-weight" transform="translate(0 ${sign * 44})" tabindex="0"
       role="slider" aria-label="${label}"
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
      <circle r="19" class="hw-hit hw-hit--weight" />
      <rect x="-6" y="-11" width="12" height="22" rx="4" class="mi-weight-block" />
      <circle r="2.6" class="mi-weight-dot" />
    </g>`;
  return `
  <g class="ws-part ws-part--balance" transform="translate(${b.x} ${b.y})">
    <circle r="66" class="ws-halo" />
    <g id="ws-balance" transform="rotate(0)">
      ${balanceAssemblyMarkup(52, 12)}
    </g>
    <path id="ws-hairspring" class="hw-hairspring" d="" />
    <circle r="9" class="mi-balance-hub" />
    ${jewelMarkup(0, 0, 5)}
    ${weightSvg('ws-weight-a', -1, 'Rim weight A. Drag outward for a slower rhythm, inward for a faster one, or use the arrow keys.')}
    ${weightSvg('ws-weight-b', 1, 'Rim weight B. Drag outward for a slower rhythm, inward for a faster one, or use the arrow keys.')}
  </g>`;
}

/** Small fixed reference oscillator, revealed in the timing scenario. */
function referenceMarkup(): string {
  const { x, y } = WORKSHOP_LAYOUT.reference;
  return `
  <g class="ws-part ws-part--reference" transform="translate(${x} ${y})">
    <circle r="28" class="mi-guide-ring" />
    <g id="ws-reference-rotor" transform="rotate(0)">
      ${balanceAssemblyMarkup(22, 8)}
    </g>
    <path id="ws-reference-spring" class="hw-hairspring hw-hairspring--small" d="${spiralPath(0, 0, 4.6, 6, 18, 20)}" />
    <circle r="5" class="mi-balance-hub" />
  </g>`;
}

export function workshopSceneMarkup(): string {
  const e = WORKSHOP_LAYOUT.escape;
  return `
<svg class="hw hw--workshop" id="ws-svg" viewBox="0 0 760 470" role="img"
  aria-labelledby="ws-scene-title ws-scene-desc">
  <title id="ws-scene-title">The movement open on the watchmaker's bench</title>
  <desc id="ws-scene-desc">A simplified teaching movement. At the left are the crown and the barrel that holds the mainspring. Four toothed wheels carry the turn across the plate to a sliding coupling, an escape wheel with its lever, and a balance wheel with a hairspring. A small dial at the top left shows the hands.</desc>

  <rect x="8" y="8" width="744" height="454" rx="16" class="mi-mainplate" />
  <rect x="20" y="20" width="720" height="430" rx="10" class="ws-plate-ring" />
  ${screwMarkup(30, 30, 5, 20)}
  ${screwMarkup(730, 30, 5, 70)}
  ${screwMarkup(30, 440, 5, 65)}
  ${screwMarkup(730, 440, 5, 15)}

  ${dialMarkup()}
  ${crownMarkup()}
  ${barrelMarkup()}
  ${trainMarkup()}
  ${couplingMarkup()}
  ${escapementMarkup()}
  ${balanceMarkup()}
  ${referenceMarkup()}

  <text x="${WORKSHOP_LAYOUT.barrel.x}" y="366" text-anchor="middle" class="hw-label">mainspring</text>
  <text x="392" y="404" text-anchor="middle" class="hw-label">gear train</text>
  <text x="${e.x}" y="388" text-anchor="middle" class="hw-label">escape wheel</text>
  <text x="700" y="252" text-anchor="middle" class="hw-label">balance</text>
  <text x="474" y="316" text-anchor="middle" class="hw-label hw-label--small">coupling</text>
  <text x="${WORKSHOP_LAYOUT.reference.x}" y="102" text-anchor="middle" class="hw-label hw-label--small ws-part--reference">reference</text>
</svg>`;
}

// ------------------------------------------------------------------ finale

export const FINALE_LAYOUT = {
  barrel: { x: 108, y: 214 },
  wheel: { x: 208, y: 292 },
  escape: { x: 302, y: 208 },
  balance: { x: 396, y: 126 },
  dial: { x: 566, y: 214, r: 122 },
} as const;

/** The restored watch: open movement on the left, working dial on the right. */
export function finaleSceneMarkup(): string {
  const b = FINALE_LAYOUT.barrel;
  const w = FINALE_LAYOUT.wheel;
  const e = FINALE_LAYOUT.escape;
  const bal = FINALE_LAYOUT.balance;
  const d = FINALE_LAYOUT.dial;

  const hourMarks: string[] = [];
  for (let i = 0; i < 12; i += 1) {
    const [x1, y1] = polar(0, 0, 100, i * 30);
    const [x2, y2] = polar(0, 0, 112, i * 30);
    hourMarks.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="fin-hour-mark" />`,
    );
  }
  const minuteMarks: string[] = [];
  for (let i = 0; i < 60; i += 1) {
    if (i % 5 === 0) continue;
    const [x1, y1] = polar(0, 0, 108, i * 6);
    const [x2, y2] = polar(0, 0, 113, i * 6);
    minuteMarks.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="fin-minute-mark" />`,
    );
  }

  return `
<svg class="hw hw--finale" id="finale-svg" viewBox="0 0 760 440" role="img"
  aria-labelledby="finale-scene-title finale-scene-desc">
  <title id="finale-scene-title">The restored watch, running</title>
  <desc id="finale-scene-desc">On the left, the movement runs: a wound mainspring in its barrel drives three wheels, an escape wheel steps one tooth at a time, and a balance swings under its hairspring. On the right, the dial shows the time those beats have counted.</desc>

  <rect x="8" y="8" width="744" height="424" rx="16" class="mi-mainplate" />
  <rect x="20" y="20" width="720" height="400" rx="10" class="ws-plate-ring" />

  <!-- energy path, drawn on demand -->
  <path id="finale-path" class="fin-path"
    d="M ${b.x} ${b.y} C ${b.x + 44} ${b.y + 10}, ${w.x - 44} ${w.y - 6}, ${w.x} ${w.y}
       S ${e.x - 30} ${e.y + 40}, ${e.x} ${e.y}
       S ${bal.x - 36} ${bal.y + 34}, ${bal.x} ${bal.y}
       S ${d.x - 150} ${d.y - 96}, ${d.x} ${d.y}" />

  <g class="fin-part" data-part="spring" transform="translate(${b.x} ${b.y})">
    <circle r="68" class="fin-halo" />
    <g id="fin-barrel" transform="rotate(0)">
      <path d="${wheelPath(28, 58, 51)}" class="mi-wheel mi-role--energy" />
      <circle r="48" class="mi-wheel-web" />
      <circle r="47" class="ws-barrel-cavity" />
      <path id="fin-spring" class="ws-spring" d="" />
      <circle r="14" class="mi-arbor-disc" />
      ${jewelMarkup(0, 0, 4)}
    </g>
  </g>

  <g class="fin-part" data-part="gears">
    <g transform="translate(${w.x} ${w.y})">
      <circle r="50" class="fin-halo" />
      <g id="fin-wheel" transform="rotate(0)">
        ${wheelAssemblyMarkup({ teeth: 26, outerR: 40, rootR: 33, spokes: 5, role: 'motion', jewelR: 4 })}
      </g>
    </g>
  </g>

  <g class="fin-part" data-part="escapement" transform="translate(${e.x} ${e.y})">
    <circle r="44" class="fin-halo" />
    <circle r="40" class="mi-guide-ring" />
    <g id="fin-escape" transform="rotate(0)">
      ${escapeAssemblyMarkup(31, 4)}
    </g>
  </g>

  <g class="fin-part" data-part="balance" transform="translate(${bal.x} ${bal.y})">
    <circle r="62" class="fin-halo" />
    <g id="fin-balance" transform="rotate(0)">
      ${balanceAssemblyMarkup(48, 12)}
    </g>
    <path id="fin-hairspring" class="hw-hairspring" d="" />
    <circle r="8" class="mi-balance-hub" />
    ${jewelMarkup(0, 0, 4)}
  </g>

  <g class="fin-part" data-part="hands" transform="translate(${d.x} ${d.y})">
    <circle r="${d.r + 12}" class="fin-halo" />
    <circle r="${d.r}" class="fin-dial" />
    <circle r="${d.r - 10}" class="fin-dial-ring" />
    ${minuteMarks.join('')}
    ${hourMarks.join('')}
    <g id="fin-hour" transform="rotate(0)">
      <line x1="0" y1="10" x2="0" y2="-58" class="fin-hand fin-hand--hour" />
    </g>
    <g id="fin-minute" transform="rotate(0)">
      <line x1="0" y1="14" x2="0" y2="-88" class="fin-hand fin-hand--minute" />
    </g>
    <g transform="translate(0 66)">
      <circle r="26" class="fin-subdial" />
      <g id="fin-seconds" transform="rotate(0)">
        <line x1="0" y1="4" x2="0" y2="-20" class="fin-hand fin-hand--seconds" />
      </g>
      <circle r="3" class="mi-hub" />
    </g>
    <circle r="6" class="mi-hub" />
  </g>

  <text x="${b.x}" y="${b.y + 86}" text-anchor="middle" class="hw-label">spring</text>
  <text x="${w.x}" y="${w.y + 64}" text-anchor="middle" class="hw-label">gears</text>
  <text x="${e.x}" y="${e.y + 64}" text-anchor="middle" class="hw-label">escapement</text>
  <text x="${bal.x}" y="${bal.y + 76}" text-anchor="middle" class="hw-label">balance</text>
  <text x="${d.x}" y="${d.y + d.r + 26}" text-anchor="middle" class="hw-label">hands</text>
</svg>`;
}
