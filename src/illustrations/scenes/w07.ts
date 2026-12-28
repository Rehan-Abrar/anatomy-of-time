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
       aria-label="Transmission coupling. Drag it until it touches, or press the arrow keys.">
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
       aria-label="Pallet fork. Drag it down to the escapement, or press the arrow keys.">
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
<svg class="hw hw--workshop" id="ws-svg" viewBox="0 0 760 470" role="group"
  aria-labelledby="ws-scene-title" aria-describedby="ws-scene-desc">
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
  <text x="${WORKSHOP_LAYOUT.reference.x}" y="102" text-anchor="middle" class="hw-label hw-label--small ws-part--reference">reference watch</text>
</svg>`;
}

// ------------------------------------------------------------------ finale

/**
 * The restored watch reuses the W04 assembled-movement language: a full plate
 * with perlage, coaxial wheel-and-pinion assemblies, a pallet fork, a balance
 * with a breathing hairspring, bridges and a complete dial. Pivots follow the
 * connected movement in scenes/index.ts so the finale reads as the same watch
 * the visitor met in chapter 07, now running with every part in place.
 */
export const FINALE_LAYOUT = {
  barrel: { x: 654, y: 212 },
  centre: { x: 760, y: 264 },
  third: { x: 834, y: 340 },
  fourth: { x: 730, y: 376 },
  escape: { x: 876, y: 234 },
  fork: { x: 922, y: 266 },
  balance: { x: 932, y: 366 },
  dial: { x: 286, y: 300, r: 208 },
} as const;

function finaleDialMarkup(): string {
  const d = FINALE_LAYOUT.dial;
  const hour: string[] = [];
  for (let i = 0; i < 12; i += 1) {
    const [x1, y1] = polar(0, 0, d.r - 30, i * 30);
    const [x2, y2] = polar(0, 0, d.r - 12, i * 30);
    hour.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="fin-hour-mark" />`,
    );
  }
  const minutes: string[] = [];
  for (let i = 0; i < 60; i += 1) {
    if (i % 5 === 0) continue;
    const [x1, y1] = polar(0, 0, d.r - 17, i * 6);
    const [x2, y2] = polar(0, 0, d.r - 11, i * 6);
    minutes.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="fin-minute-mark" />`,
    );
  }
  const secondsMarks: string[] = [];
  for (let i = 0; i < 60; i += 1) {
    const len = i % 5 === 0 ? 9 : 4;
    const [x1, y1] = polar(0, 0, 46 - len, i * 6);
    const [x2, y2] = polar(0, 0, 46, i * 6);
    secondsMarks.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="${i % 5 === 0 ? 'fin-minute-mark' : 'fin-minute-mark fin-minute-mark--minor'}" />`,
    );
  }
  return `
  <g class="fin-part" data-part="hands" transform="translate(${d.x} ${d.y})">
    <circle r="${d.r + 40}" class="fin-halo" />
    <circle r="${d.r + 14}" class="fin-case" />
    <circle r="${d.r + 6}" class="fin-case-inner" />
    <circle r="${d.r}" class="fin-dial" />
    <circle r="${d.r - 9}" class="fin-dial-ring" />
    ${minutes.join('')}
    ${hour.join('')}
    <text x="0" y="-112" text-anchor="middle" class="hw-dial-brand">ANATOMY · 6498</text>
    <text x="0" y="184" text-anchor="middle" class="hw-dial-small">small seconds</text>
    <g transform="translate(0 116)">
      <circle r="52" class="fin-subdial" />
      <circle r="47" class="fin-subdial-ring" />
      ${secondsMarks.join('')}
      <g id="fin-seconds" transform="rotate(0)">
        <line x1="0" y1="16" x2="0" y2="-44" class="fin-hand fin-hand--seconds" />
        <circle r="4" class="mi-hub" />
      </g>
    </g>
    <g id="fin-hour" transform="rotate(0)">
      <path d="M -7 22 L -4 -84 L 0 -102 L 4 -84 L 7 22 Z" class="fin-hand-fill fin-hand-fill--hour" />
      <circle r="9" class="mi-hub" />
    </g>
    <g id="fin-minute" transform="rotate(0)">
      <path d="M -5 28 L -3 -124 L 0 -146 L 3 -124 L 5 28 Z" class="fin-hand-fill fin-hand-fill--minute" />
      <circle r="6" class="mi-hub" />
    </g>
    <circle r="4" class="mi-jewel" />
    <g transform="translate(${d.r + 30} 0)">
      <rect x="-12" y="-18" width="26" height="36" rx="5" class="fin-crown" />
      ${Array.from({ length: 4 })
        .map(
          (_, i) =>
            `<line x1="-1" y1="${-12 + i * 8}" x2="10" y2="${-12 + i * 8}" class="fin-crown-knurl" />`,
        )
        .join('')}
    </g>
  </g>`;
}

/** The restored watch: the full movement on the right, the working dial on the left. */
export function finaleSceneMarkup(): string {
  const L = FINALE_LAYOUT;
  const b = L.barrel;
  const c = L.centre;
  const t = L.third;
  const w = L.fourth;
  const e = L.escape;
  const fk = L.fork;
  const bal = L.balance;
  const d = L.dial;

  return `
<svg class="hw hw--finale" id="finale-svg" viewBox="0 0 1080 600" role="img"
  aria-labelledby="finale-scene-title finale-scene-desc">
  <title id="finale-scene-title">The finished watch, running</title>
  <desc id="finale-scene-desc">A complete watch. On the left, the dial shows the time counted by the beats. On the right, the movement is open: a wound mainspring in its barrel drives four wheel-and-pinion pairs, an escape wheel and pallet fork step once per beat, and a balance swings under its hairspring. Choose a part to see its job.</desc>

  <circle cx="790" cy="300" r="218" class="mi-mainplate-edge" />
  <circle cx="790" cy="300" r="208" class="mi-mainplate" />
  <circle cx="790" cy="300" r="196" class="mi-mainplate-ring" />
  ${Array.from({ length: 24 })
    .map((_, i) => {
      const [x, y] = polar(790, 300, 186, i * 15);
      return `<circle cx="${f(x)}" cy="${f(y)}" r="16" class="mi-perlage" />`;
    })
    .join('')}

  <!-- energy path, drawn on demand -->
  <path id="finale-path" class="fin-path"
    d="M ${b.x} ${b.y} L ${c.x} ${c.y} L ${t.x} ${t.y} L ${w.x} ${w.y} L ${e.x} ${e.y} L ${bal.x} ${bal.y}
       M ${b.x} ${b.y} Q ${b.x - 140} ${b.y - 80} ${d.x} ${d.y - 40}" />

  <!-- barrel and mainspring -->
  <g class="fin-part" data-part="spring">
    <circle cx="${b.x}" cy="${b.y}" r="102" class="fin-halo" />
    <g id="fin-barrel" transform="translate(${b.x} ${b.y}) rotate(0)">
      <path d="${wheelPath(64, 86, 78)}" class="mi-barrel-teeth" />
      <circle r="76" class="mi-barrel-shell" />
      <circle r="68" class="mi-barrel-band" />
      <circle r="62" class="mi-barrel-cavity" />
      <path id="fin-spring" class="hw-spring hw-spring--inside" d="" />
      <circle r="17" class="mi-arbor-disc" />
      <rect x="-7" y="-7" width="14" height="14" class="mi-square-arbor" />
    </g>
  </g>

  <!-- going train: each wheel carries its pinion on the same arbor -->
  <g class="fin-part" data-part="gears">
    <circle cx="778" cy="322" r="140" class="fin-halo" />
    <g id="fin-centre" transform="translate(${c.x} ${c.y}) rotate(0)">
      ${wheelAssemblyMarkup({ teeth: 60, outerR: 66, rootR: 56, spokes: 5, role: 'motion', pinionLeaves: 12, pinionOuterR: 20, pinionRootR: 15, jewelR: 5 })}
    </g>
    <g id="fin-third" transform="translate(${t.x} ${t.y}) rotate(0)">
      ${wheelAssemblyMarkup({ teeth: 48, outerR: 48, rootR: 40, spokes: 4, role: 'motion', pinionLeaves: 10, pinionOuterR: 14, pinionRootR: 10, jewelR: 4 })}
    </g>
    <g id="fin-fourth" transform="translate(${w.x} ${w.y}) rotate(0)">
      ${wheelAssemblyMarkup({ teeth: 42, outerR: 42, rootR: 35, spokes: 4, role: 'motion', pinionLeaves: 8, pinionOuterR: 12, pinionRootR: 8.5, jewelR: 4 })}
    </g>
  </g>

  <!-- escapement: escape wheel and pallet fork -->
  <g class="fin-part" data-part="escapement">
    <circle cx="898" cy="252" r="76" class="fin-halo" />
    <g id="fin-escape" transform="translate(${e.x} ${e.y}) rotate(0)">
      ${escapeAssemblyMarkup(34, 4)}
    </g>
    <g id="fin-fork" transform="translate(${fk.x} ${fk.y}) rotate(0)">
      <path d="M 2 14 L -40 -12 L -46 0 L -8 22 Z" class="mi-fork" />
      <path d="M -40 -12 L -52 16 L -40 22 L -28 0 Z" class="mi-fork" />
      <rect x="-56" y="-24" width="10" height="24" rx="3" class="mi-stone" transform="rotate(20 -51 -12)" />
      <rect x="-54" y="16" width="10" height="24" rx="3" class="mi-stone" transform="rotate(-20 -49 28)" />
      <path d="M 6 14 L 32 4 L 36 14 L 12 28 Z" class="mi-fork" />
      ${jewelMarkup(0, 0, 5)}
    </g>
  </g>

  <!-- balance assembly and hairspring -->
  <g class="fin-part" data-part="balance">
    <circle cx="${bal.x}" cy="${bal.y}" r="82" class="fin-halo" />
    <g id="fin-balance" transform="translate(${bal.x} ${bal.y}) rotate(0)">
      ${balanceAssemblyMarkup(62, 10)}
    </g>
    <path id="fin-hairspring" class="hw-hairspring hw-hairspring--small" d="" />
  </g>

  <!-- bridges sit over the train, semi-transparent so wheels remain readable -->
  <g class="fin-bridges mi-bridges">
    <path d="M 596 128 Q 748 66 916 118 L 972 168 Q 792 132 622 192 Z" class="mi-bridge" />
    <path d="M 640 402 Q 778 452 944 400 L 986 448 Q 820 486 664 448 Z" class="mi-bridge" />
    <path d="M 896 188 Q 980 232 986 330 L 946 346 Q 934 258 876 224 Z" class="mi-bridge" />
    <circle cx="942" cy="356" r="34" class="mi-balance-cock" />
    <circle cx="942" cy="356" r="22" class="mi-balance-cock-inner" />
    ${screwMarkup(608, 152, 7, 20)}
    ${screwMarkup(950, 148, 7, 75)}
    ${screwMarkup(956, 432, 7, 40)}
    ${screwMarkup(930, 382, 5, 10)}
  </g>

  ${finaleDialMarkup()}

  <text x="${b.x}" y="${b.y + 112}" text-anchor="middle" class="hw-label">spring</text>
  <text x="690" y="470" text-anchor="middle" class="hw-label">gears</text>
  <text x="860" y="152" text-anchor="middle" class="hw-label">escapement</text>
  <text x="944" y="440" text-anchor="middle" class="hw-label">balance</text>
  <text x="${d.x}" y="${d.y + d.r + 78}" text-anchor="middle" class="hw-label hw-label--on-dark">hands</text>
</svg>`;
}
