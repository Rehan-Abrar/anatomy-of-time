/**
 * Scene layouts built from the reusable mechanical illustration library.
 * Every moving component is addressed by a stable id and driven by the engine snapshot.
 */
import {
  escapeWheelPath,
  f,
  jewelMarkup,
  polar,
  screwMarkup,
  spiralPath,
  toothRingMarkup,
  wheelPath,
} from '../geometry/gearGeometry';
import {
  balanceAssemblyMarkup,
  escapeAssemblyMarkup,
  palletForkMarkup,
  wheelAssemblyMarkup,
} from '../components';

export const WINDING_CROWN_CENTRE = { x: 594, y: 386 };
export const CATCH_CENTRES = {
  wheel: { x: 246, y: 262 },
  fork: { x: 470, y: 250 },
};
export const BALANCE_CENTRE = { x: 262, y: 236 };

/** Pivot layout for the connected movement (approximate, rear view). */
export const WATCH_LAYOUT = {
  barrel: { x: 658, y: 214 },
  centre: { x: 764, y: 264 },
  third: { x: 836, y: 342 },
  fourth: { x: 732, y: 374 },
  escape: { x: 876, y: 236 },
  fork: { x: 920, y: 268 },
  balance: { x: 930, y: 364 },
} as const;

function label(
  x: number,
  y: number,
  text: string,
  options: {
    anchor?: 'start' | 'middle' | 'end';
    leaderTo?: [number, number];
    tone?: string;
  } = {},
): string {
  const anchor = options.anchor ?? 'start';
  const leader = options.leaderTo
    ? `<line x1="${f(x)}" y1="${f(y)}" x2="${f(options.leaderTo[0])}" y2="${f(options.leaderTo[1])}" class="hw-leader" />`
    : '';
  return `${leader}<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" class="hw-label ${options.tone ?? ''}">${text}</text>`;
}

function hourMinuteMarks(inner: number, outer: number, minorR: number): string {
  const hour: string[] = [];
  for (let i = 0; i < 12; i += 1) {
    const a = i * 30;
    const [x1, y1] = polar(0, 0, outer - 24, a);
    const [x2, y2] = polar(0, 0, outer - 8, a);
    hour.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="hw-hour-mark" />`,
    );
  }
  const minutes: string[] = [];
  for (let i = 0; i < 60; i += 1) {
    if (i % 5 === 0) continue;
    const [x1, y1] = polar(0, 0, minorR, i * 6);
    const [x2, y2] = polar(0, 0, outer - 8, i * 6);
    minutes.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="hw-minute-mark" />`,
    );
  }
  return minutes.join('') + hour.join('') + toothRingMarkup(0, inner, outer);
}

// ------------------------------------------------------------------ opening watch

export function heroWatchMarkup(): string {
  return `
<svg class="hero-watch__svg" id="hero-watch" viewBox="0 0 440 440" role="img"
  aria-labelledby="hero-watch-title hero-watch-desc">
  <title id="hero-watch-title">A mechanical wristwatch</title>
  <desc id="hero-watch-desc">A steel watch with a cream dial, hour, minute and small seconds hands, and a crown on the right. Open the watch to see the mainspring, gears, escapement and balance inside.</desc>

  <!-- case and lugs -->
  <g class="hero-watch__case">
    <path d="M 168 12 L 272 12 L 284 44 L 156 44 Z" class="hero-lug" />
    <path d="M 168 428 L 272 428 L 284 396 L 156 396 Z" class="hero-lug" />
    <circle cx="220" cy="220" r="190" class="hero-case-outer" />
    <circle cx="220" cy="220" r="180" class="hero-bezel" />
    <path d="M 220 40 A 180 180 0 0 1 370 130" class="hero-bezel-gleam" />
  </g>

  <!-- movement revealed when the case opens -->
  <g class="hero-watch__movement" id="hero-movement">
    <circle cx="220" cy="220" r="164" class="hero-mainplate" />
    <circle cx="220" cy="220" r="154" class="hero-mainplate-ring" />
    <path d="M 96 128 Q 220 66 352 150 L 366 194 Q 236 124 108 176 Z" class="hero-bridge" />
    <path d="M 330 300 Q 250 390 168 360 L 150 326 Q 244 346 300 276 Z" class="hero-bridge" />

    <g id="hero-spring-group" transform="translate(166 168)">
      <circle r="64" class="hero-barrel" />
      <circle r="56" class="hero-barrel-cavity" />
      <path id="hero-spring" class="hero-spring-path" d="" />
      <circle r="12" class="mi-arbor" />
      ${jewelMarkup(0, 0, 5)}
    </g>
    <g id="hero-barrel-ring" class="hero-energy-ring"></g>

    <g transform="translate(242 196)">
      ${wheelAssemblyMarkup({ teeth: 44, outerR: 40, rootR: 34, spokes: 4, role: 'motion', jewelR: 4 })}
    </g>
    <g transform="translate(296 244)">
      ${wheelAssemblyMarkup({ teeth: 30, outerR: 27, rootR: 22, spokes: 4, role: 'motion' })}
    </g>
    <g transform="translate(252 280)">
      ${wheelAssemblyMarkup({ teeth: 28, outerR: 25, rootR: 21, spokes: 4, role: 'motion' })}
    </g>
    <g transform="translate(310 156)">
      ${escapeAssemblyMarkup(24, 3)}
    </g>
    <path d="M 322 178 L 300 192 L 305 200 L 327 188 Z" class="mi-fork" />
    <g transform="translate(330 238)">
      <circle r="42" class="mi-balance-rim" />
      <circle r="37" class="mi-balance-rim-inner" />
      <path id="hero-hairspring" class="hero-hairspring" d="" />
      <circle r="9" class="mi-balance-hub" />
      ${jewelMarkup(0, 0, 4)}
    </g>
    <circle cx="152" cy="214" r="9" class="mi-screw" />
    <circle cx="286" cy="112" r="9" class="mi-screw" />
  </g>

  <!-- dial -->
  <g class="hero-watch__dial" id="hero-dial">
    <circle cx="220" cy="220" r="168" class="hero-dial-face" />
    <g transform="translate(220 220)">
      ${hourMinuteMarks(120, 165, 150)}
      <text x="0" y="-112" text-anchor="middle" class="hero-dial-brand">ANATOMY</text>
      <text x="0" y="-96" text-anchor="middle" class="hero-dial-sub">OF TIME · 6498</text>
      <g transform="translate(0 100)">
        <circle r="38" class="hw-subdial" />
        ${Array.from({ length: 12 })
          .map((_, i) => {
            const [x1, y1] = polar(0, 0, 31, i * 30);
            const [x2, y2] = polar(0, 0, 36, i * 30);
            return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="hw-subdial-mark" />`;
          })
          .join('')}
        <g id="hero-seconds">
          <line x1="0" y1="9" x2="0" y2="-31" class="hw-subdial-hand" />
          <circle r="4.5" class="hw-hand-pin" />
        </g>
      </g>
      <g id="hero-hour">
        <path d="M -5 18 L -3 -72 L 0 -86 L 3 -72 L 5 18 Z" class="hw-hand-hour" />
        <circle r="7" class="hw-hand-pin" />
      </g>
      <g id="hero-minute">
        <path d="M -4 24 L -2.5 -104 L 0 -122 L 2.5 -104 L 4 24 Z" class="hw-hand-minute" />
        <circle r="6" class="hw-hand-pin" />
      </g>
      <circle r="4" class="mi-jewel" />
    </g>
    <circle cx="220" cy="220" r="168" class="hero-glass" />
  </g>

  <!-- crown -->
  <g id="hero-crown" class="hero-crown" transform="translate(404 220) rotate(0)">
    <rect x="-14" y="-18" width="18" height="36" class="hero-stem" />
    <rect x="-2" y="-22" width="28" height="44" rx="7" class="hero-crown-body" />
    ${Array.from({ length: 5 })
      .map(
        (_, i) =>
          `<line x1="4" y1="${-16 + i * 8}" x2="22" y2="${-16 + i * 8}" class="hero-crown-ridge" />`,
      )
      .join('')}
  </g>

  <!-- energy arc around case -->
  <path class="hero-energy-track" d="M 220 30 A 190 190 0 0 1 410 220" />
  <path class="hero-energy-fill" id="hero-energy-arc" d="M 220 30 A 190 190 0 0 1 410 220" pathLength="100" stroke-dasharray="0 100" />
</svg>`;
}

// ------------------------------------------------------------------ beat 1: winding

export function windingSceneMarkup(): string {
  return `
<svg class="hw hw--winding" viewBox="0 0 680 500" role="group"
  aria-labelledby="winding-title" aria-describedby="winding-desc">
  <title id="winding-title">The barrel and mainspring</title>
  <desc id="winding-desc">A cutaway drawing of the barrel drum. The mainspring coils inside it tighten around the arbor as the crown turns. A ratchet wheel and click allow the arbor to turn one way only.</desc>

  <!-- upper bridge and screws -->
  <path d="M 64 96 Q 208 22 392 62 L 426 96 Q 240 66 110 138 Z" class="hw-bridge" />
  ${screwMarkup(86, 104, 7, 20)}
  ${screwMarkup(382, 74, 7, 75)}

  <!-- barrel drum, cutaway -->
  <g id="winding-barrel" transform="translate(258 256)">
    <path d="${wheelPath(72, 152, 138)}" class="mi-drum-teeth" />
    <circle r="136" class="mi-drum-wall" />
    <circle r="122" class="mi-drum-cavity" />
    <circle r="123" class="mi-drum-rim-line" />
    <path id="winding-spring" class="hw-spring hw-spring--barrel" d="" />
    <path d="M -118 34 A 123 123 0 0 1 -82 -91" class="mi-outer-hook" />
    <circle r="27" class="mi-arbor-disc" />
    <rect x="-10" y="-10" width="20" height="20" rx="2" class="mi-square-arbor" />
    ${jewelMarkup(0, 0, 7)}
  </g>

  <!-- ratchet wheel and click -->
  <g id="winding-ratchet" transform="translate(474 138) rotate(0)">
    <path d="${wheelPath(30, 58, 46)}" class="mi-ratchet-teeth" />
    <circle r="40" class="mi-ratchet-web" />
    ${Array.from({ length: 6 })
      .map((_, i) => {
        const [x, y] = polar(0, 0, 27, i * 60);
        return `<circle cx="${f(x)}" cy="${f(y)}" r="8" class="mi-cutout" />`;
      })
      .join('')}
    <circle r="14" class="mi-hub" />
    <rect x="-5" y="-5" width="10" height="10" class="mi-square-arbor" />
  </g>
  <g id="winding-click" transform="rotate(0 552 88)">
    <path d="M 504 70 L 560 62 L 574 80 L 556 96 L 536 84 L 482 112 L 472 100 Z" class="mi-click" />
    ${jewelMarkup(552, 88, 6)}
    <path d="M 566 122 Q 592 114 598 96" class="mi-click-spring" />
  </g>

  <!-- winding stem and crown -->
  <path d="M 474 138 L 498 306 L 566 360" class="mi-stem-line" />
  <rect x="486" y="280" width="38" height="18" rx="3" transform="rotate(37 505 289)" class="mi-stem-block" />
  <g class="crown-orbit" id="crown-orbit" role="slider" tabindex="0"
     aria-label="Winding crown. Drag in a circle, or press arrow keys to wind."
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
    <circle cx="${WINDING_CROWN_CENTRE.x}" cy="${WINDING_CROWN_CENTRE.y}" r="78" class="hw-orbit" />
    <circle cx="${WINDING_CROWN_CENTRE.x}" cy="${WINDING_CROWN_CENTRE.y}" r="78" class="hw-hit" />
    <g id="winding-crown" transform="translate(${WINDING_CROWN_CENTRE.x} ${WINDING_CROWN_CENTRE.y}) rotate(0)">
      <circle r="36" class="mi-crown-body" />
      ${Array.from({ length: 12 })
        .map((_, i) => {
          const [x1, y1] = polar(0, 0, 28, i * 30);
          const [x2, y2] = polar(0, 0, 34, i * 30);
          return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="mi-crown-knurl-line" />`;
        })
        .join('')}
      <circle r="18" class="mi-crown-cap" />
      <line x1="0" y1="-16" x2="0" y2="-30" class="mi-crown-mark" />
    </g>
    <path d="M ${WINDING_CROWN_CENTRE.x} ${WINDING_CROWN_CENTRE.y - 88} A 88 88 0 0 1 ${WINDING_CROWN_CENTRE.x + 62} ${WINDING_CROWN_CENTRE.y - 62}" class="mi-drag-arrow" />
    <path d="M ${WINDING_CROWN_CENTRE.x + 62} ${WINDING_CROWN_CENTRE.y - 62} l -14 -4 m 14 4 l -10 10" class="mi-drag-arrow" />
  </g>

  ${label(18, 352, 'Barrel drum', { anchor: 'start', leaderTo: [122, 320] })}
  ${label(258, 460, 'Mainspring packed inside', { anchor: 'middle' })}
  ${label(474, 26, 'Ratchet wheel', { anchor: 'middle' })}
  ${label(646, 52, 'Click — one way only', { anchor: 'end', leaderTo: [580, 96] })}
  ${label(594, 484, 'Crown · drag in a circle', { anchor: 'middle', tone: 'hw-label--accent' })}
</svg>`;
}

// ------------------------------------------------------------------ beat 2: release

export function unregulatedSceneMarkup(): string {
  return `
<svg class="hw hw--wild" viewBox="0 0 680 460" role="img" aria-labelledby="wild-title wild-desc">
  <title id="wild-title">The unregulated wheel</title>
  <desc id="wild-desc">A bare wheel connected straight to the spring with nothing to slow it down. Dragging the release lever past its catch or pressing the release button lets the wheel spin and drains the stored energy in seconds.</desc>

  <circle cx="310" cy="250" r="196" class="hw-dark-ring" />
  <circle cx="310" cy="250" r="176" class="hw-dark-ring hw-dark-ring--thin" />
  ${toothRingMarkup(48, 168, 176, 1.2)}

  <g id="wild-streaks" class="hw-streaks" opacity="0">
    <line x1="92" y1="128" x2="162" y2="178" />
    <line x1="518" y1="106" x2="466" y2="164" />
    <line x1="76" y1="350" x2="146" y2="318" />
    <line x1="560" y1="336" x2="492" y2="310" />
  </g>

  <g id="wild-wheel" transform="translate(310 250) rotate(0)">
    <path d="${escapeWheelPath(18, 140, 112)}" class="hw-wild-wheel" />
    <circle r="104" class="hw-wild-rim" />
    <circle r="90" class="mi-wild-web" />
    <path d="${spiralSpokes(5, 20, 88, 6, 9)}" class="mi-wild-spokes" />
    <circle r="24" class="hw-wild-hub" />
    ${jewelMarkup(0, 0, 7)}
  </g>

  <!-- release lever group slides along a short track -->
  <path d="M 566 88 L 506 214" class="mi-lever-track" />
  <g id="wild-lever-group" transform="translate(0 0)">
    <circle cx="566" cy="88" r="9" class="mi-pivot-ring" />
    <path d="M 562 92 L 534 152 L 516 210 L 498 202 L 516 128 Z" class="hw-lever" />
    <path d="M 516 210 L 488 232 L 476 220 L 500 194 Z" class="hw-lever" />
    <circle cx="512" cy="212" r="18" class="hw-lever-knob" id="wild-lever-knob" />
    <circle cx="512" cy="212" r="7" class="mi-knob-dot" />
  </g>
  <text x="604" y="70" text-anchor="middle" class="hw-label hw-label--light">Release</text>
  <text x="512" y="274" text-anchor="middle" class="hw-label hw-label--light hw-label--small">drag to release</text>
</svg>`;
}

function spiralSpokes(
  count: number,
  innerR: number,
  outerR: number,
  wi: number,
  wo: number,
): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const a = (360 / count) * i;
    const [ix1, iy1] = polar(0, 0, innerR, a);
    const [ox1, oy1] = polar(0, 0, outerR, a + 14);
    const r = (Math.PI / 180) * a;
    const nx = Math.cos(r);
    const ny = Math.sin(r);
    parts.push(
      `M ${f(ix1 - ny * wi)} ${f(iy1 + nx * wi)} L ${f(ox1 - ny * wo)} ${f(oy1 + nx * wo)} L ${f(ox1 + ny * wo)} ${f(oy1 - nx * wo)} L ${f(ix1 + ny * wi)} ${f(iy1 - nx * wi)} Z`,
    );
  }
  return parts.join(' ');
}

// ------------------------------------------------------------------ beat 3: catch

export function catchSceneMarkup(): string {
  return `
<svg class="hw hw--catch" viewBox="0 0 760 480" role="group"
  aria-labelledby="catch-title" aria-describedby="catch-desc">
  <title id="catch-title">The catch and the escape wheel</title>
  <desc id="catch-desc">A 15-tooth escape wheel held by a two-stone pallet fork. Each lift of the catch moves the wheel one step of 12 degrees, half the distance from one tooth to the next on average, then the fork locks it again.</desc>

  <path d="M 52 92 Q 292 40 616 84 L 660 122 Q 346 94 76 152 Z" class="hw-bridge" />
  ${screwMarkup(82, 118, 7, 20)}
  ${screwMarkup(624, 102, 7, 70)}

  <g transform="translate(${CATCH_CENTRES.wheel.x} ${CATCH_CENTRES.wheel.y})">
    <circle r="154" class="mi-guide-ring" />
    ${toothRingMarkup(30, 144, 152, 1)}
  </g>

  <g id="catch-wheel" transform="translate(${CATCH_CENTRES.wheel.x} ${CATCH_CENTRES.wheel.y}) rotate(0)">
    ${escapeAssemblyMarkup(130, 7)}
  </g>
  <!-- direction the wheel is allowed to step, revealed by the stage stepper -->
  <path id="catch-step-arrow" class="catch-step-arrow" aria-hidden="true"
    d="M ${f(polar(CATCH_CENTRES.wheel.x, CATCH_CENTRES.wheel.y, 168, -32)[0])} ${f(polar(CATCH_CENTRES.wheel.x, CATCH_CENTRES.wheel.y, 168, -32)[1])} A 168 168 0 0 1 ${f(polar(CATCH_CENTRES.wheel.x, CATCH_CENTRES.wheel.y, 168, 12)[0])} ${f(polar(CATCH_CENTRES.wheel.x, CATCH_CENTRES.wheel.y, 168, 12)[1])}" />
  <path id="catch-step-arrow-head" class="catch-step-arrow" aria-hidden="true"
    d="M ${f(polar(CATCH_CENTRES.wheel.x, CATCH_CENTRES.wheel.y, 168, 12)[0])} ${f(polar(CATCH_CENTRES.wheel.x, CATCH_CENTRES.wheel.y, 168, 12)[1])} l -16 -2 l 4 14 z" />

  <!-- forked lever, with its pivot at (470 250) -->
  <g id="catch-fork" transform="translate(${CATCH_CENTRES.fork.x} ${CATCH_CENTRES.fork.y}) rotate(0)">
    ${palletForkMarkup()}
  </g>
  ${screwMarkup(548, 178, 5, 15)}

  <!-- fixed banking pins and catch lever -->
  <circle cx="636" cy="292" r="5" class="mi-banking-pin" />
  <circle cx="654" cy="326" r="5" class="mi-banking-pin" />
  <g class="catch-control">
    <line x1="712" y1="338" x2="676" y2="332" class="mi-lever-arm" />
    <g id="catch-lever" role="slider" tabindex="0"
       aria-label="Catch lever. Drag upward or press the button to lift the catch."
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" transform="translate(0 0)">
      <path d="M 684 328 L 642 320 L 632 342 L 674 352 Z" class="hw-lever hw-lever--catch" />
      <circle cx="638" cy="331" r="16" class="hw-lever-knob hw-lever-knob--teal" />
      <line x1="638" y1="314" x2="638" y2="298" class="hw-lift-hint" />
      <path d="M 638 296 l -5 8 m 5 -8 l 5 8" class="hw-lift-hint" />
    </g>
    <text x="640" y="412" text-anchor="middle" class="hw-label">Lift the catch</text>
  </g>

  ${label(44, 430, 'Escape wheel · 15 teeth', { anchor: 'start', leaderTo: [142, 350] })}
  ${label(520, 44, 'Pallet fork', { anchor: 'middle', leaderTo: [466, 214] })}
  ${label(420, 176, 'Pallet stones', { anchor: 'middle', leaderTo: [364, 208] })}
</svg>`;
}

// ------------------------------------------------------------------ beat 4: balance

export function balanceSceneMarkup(): string {
  return `
<svg class="hw hw--balance" viewBox="0 0 600 480" role="group"
  aria-labelledby="balance-title" aria-describedby="balance-desc">
  <title id="balance-title">The balance wheel and hairspring</title>
  <desc id="balance-desc">A large balance wheel with a coiled hairspring at its centre. Each oscillation takes it back and forth and lets the escape wheel step twice.</desc>

  <g transform="translate(${BALANCE_CENTRE.x} ${BALANCE_CENTRE.y})">
    <circle r="188" class="mi-calibration-arc" />
    <circle r="180" class="mi-guide-ring" />
    ${toothRingMarkup(60, 190, 197, 1)}
    <g id="balance-rotor" transform="rotate(0)">
      ${balanceAssemblyMarkup(168, 12)}
    </g>
    <path id="balance-spring" class="hw-hairspring" d="" />
    <circle r="26" class="mi-balance-hub" />
    ${jewelMarkup(0, 0, 9)}
    <circle r="182" class="hw-hit" id="balance-hit" role="slider" tabindex="0"
       aria-label="Balance wheel. Drag to turn it and start an oscillation."
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" />
    <!-- two movable rim weights: slide them in or out to change inertia -->
    <g id="balance-weight-a" class="balance-weight" transform="translate(0 -142)" tabindex="0"
       role="slider" aria-label="Balance weight A. Drag outward for a slower rhythm, or press arrow keys."
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
      <circle r="26" class="hw-hit hw-hit--weight" />
      <rect x="-9" y="-15" width="18" height="30" rx="5" class="mi-weight-block" />
      <circle r="4" class="mi-weight-dot" />
    </g>
    <g id="balance-weight-b" class="balance-weight" transform="translate(0 142)" tabindex="0"
       role="slider" aria-label="Balance weight B. Drag outward for a slower rhythm, or press arrow keys."
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
      <circle r="26" class="hw-hit hw-hit--weight" />
      <rect x="-9" y="-15" width="18" height="30" rx="5" class="mi-weight-block" />
      <circle r="4" class="mi-weight-dot" />
    </g>
  </g>

  <!-- linked escape wheel preview -->
  <g transform="translate(520 374)">
    <circle r="64" class="mi-preview-ring" />
    <g id="balance-escape" transform="rotate(0)">
      ${escapeAssemblyMarkup(48, 4)}
    </g>
  </g>
  <text x="520" y="454" text-anchor="middle" class="hw-label">1 step per beat</text>
  <text x="${BALANCE_CENTRE.x}" y="28" text-anchor="middle" class="hw-label hw-label--accent">drag to twist, then release</text>
</svg>`;
}

// ------------------------------------------------------------------ beat 5: watch

function dialMarkup(): string {
  return `
  <g id="watch-dial-layer" transform="translate(276 300)">
    <circle r="236" class="hw-case" />
    <circle r="226" class="hw-case-inner" />
    <circle r="210" class="hw-dial" />
    <circle r="206" class="hw-dial-ring" />
    ${hourMinuteMarks(126, 204, 186)}
    <text x="0" y="-140" text-anchor="middle" class="hw-dial-brand">ANATOMY · 6498</text>
    <text x="0" y="180" text-anchor="middle" class="hw-dial-small">small seconds</text>
    <g transform="translate(0 112)">
      <circle r="52" class="hw-subdial" />
      <circle r="47" class="hw-subdial-ring" />
      ${Array.from({ length: 60 })
        .map((_, i) => {
          const len = i % 5 === 0 ? 11 : 5;
          const [x1, y1] = polar(0, 0, 46 - len, i * 6);
          const [x2, y2] = polar(0, 0, 46, i * 6);
          return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="${i % 5 === 0 ? 'hw-subdial-mark' : 'hw-subdial-mark hw-subdial-mark--minor'}" />`;
        })
        .join('')}
      <g id="hand-seconds">
        <path d="M -3 18 L -2 -40 L 0 -46 L 2 -40 L 3 18 Z" class="hw-subdial-hand" />
        <circle r="5" class="hw-hand-pin" />
      </g>
    </g>
    <g id="hand-hour">
      <path d="M -7 24 L -4 -92 L 0 -110 L 4 -92 L 7 24 Z" class="hw-hand-hour" />
      <circle r="10" class="hw-hand-pin" />
    </g>
    <g id="hand-minute">
      <path d="M -5 28 L -3 -132 L 0 -152 L 3 -132 L 5 28 Z" class="hw-hand-minute" />
      <circle r="8" class="hw-hand-pin" />
    </g>
    <circle r="5" class="mi-jewel" />
    <g id="watch-crown" transform="translate(240 0)">
      <rect x="-10" y="-17" width="26" height="34" rx="5" class="hw-watch-crown" />
      ${Array.from({ length: 4 })
        .map(
          (_, i) =>
            `<line x1="2" y1="${-12 + i * 8}" x2="12" y2="${-12 + i * 8}" class="hw-watch-crown-knurl" />`,
        )
        .join('')}
    </g>
  </g>`;
}

function movementMarkup(): string {
  const L = WATCH_LAYOUT;
  return `
  <g id="watch-movement-layer">
    <circle cx="790" cy="300" r="218" class="mi-mainplate-edge" />
    <circle cx="790" cy="300" r="208" class="mi-mainplate" />
    <circle cx="790" cy="300" r="196" class="mi-mainplate-ring" />
    ${Array.from({ length: 24 })
      .map((_, i) => {
        const [x, y] = polar(790, 300, 186, i * 15);
        return `<circle cx="${f(x)}" cy="${f(y)}" r="16" class="mi-perlage" />`;
      })
      .join('')}

    <!-- jewelled pivot points -->
    ${jewelMarkup(L.centre.x, L.centre.y, 6)}
    ${jewelMarkup(L.third.x, L.third.y, 5)}
    ${jewelMarkup(L.balance.x, L.balance.y, 7)}

    <!-- barrel and mainspring -->
    <g id="m-barrel" transform="translate(${L.barrel.x} ${L.barrel.y}) rotate(0)">
      <path d="${wheelPath(64, 86, 78)}" class="mi-barrel-teeth" />
      <circle r="76" class="mi-barrel-shell" />
      <circle r="68" class="mi-barrel-band" />
      <circle r="62" class="mi-barrel-cavity" />
      <path id="watch-spring" class="hw-spring hw-spring--inside" d="" />
      <circle r="17" class="mi-arbor-disc" />
      <rect x="-7" y="-7" width="14" height="14" class="mi-square-arbor" />
    </g>

    <!-- going train: each wheel carries its pinion on the same arbor -->
    <g id="m-centre" transform="translate(${L.centre.x} ${L.centre.y}) rotate(0)">
      ${wheelAssemblyMarkup({ teeth: 60, outerR: 66, rootR: 56, spokes: 5, role: 'motion', pinionLeaves: 12, pinionOuterR: 20, pinionRootR: 15, jewelR: 5 })}
    </g>
    <g id="m-third" transform="translate(${L.third.x} ${L.third.y}) rotate(0)">
      ${wheelAssemblyMarkup({ teeth: 48, outerR: 48, rootR: 40, spokes: 4, role: 'motion', pinionLeaves: 10, pinionOuterR: 14, pinionRootR: 10, jewelR: 4 })}
    </g>
    <g id="m-fourth" transform="translate(${L.fourth.x} ${L.fourth.y}) rotate(0)">
      ${wheelAssemblyMarkup({ teeth: 42, outerR: 42, rootR: 35, spokes: 4, role: 'motion', pinionLeaves: 8, pinionOuterR: 12, pinionRootR: 8.5, jewelR: 4 })}
    </g>
    <g id="m-escape" transform="translate(${L.escape.x} ${L.escape.y}) rotate(0)">
      ${escapeAssemblyMarkup(34, 4)}
    </g>

    <!-- pallet fork -->
    <g id="m-fork" transform="translate(${L.fork.x} ${L.fork.y}) rotate(0)">
      <path d="M 2 14 L -40 -12 L -46 0 L -8 22 Z" class="mi-fork" />
      <path d="M -40 -12 L -52 16 L -40 22 L -28 0 Z" class="mi-fork" />
      <rect x="-56" y="-24" width="10" height="24" rx="3" class="mi-stone" transform="rotate(20 -51 -12)" />
      <rect x="-54" y="16" width="10" height="24" rx="3" class="mi-stone" transform="rotate(-20 -49 28)" />
      <path d="M 6 14 L 32 4 L 36 14 L 12 28 Z" class="mi-fork" />
      ${jewelMarkup(0, 0, 5)}
    </g>

    <!-- balance assembly -->
    <g id="m-balance" transform="translate(${L.balance.x} ${L.balance.y}) rotate(0)">
      ${balanceAssemblyMarkup(62, 10)}
    </g>
    <path id="watch-hairspring" class="hw-hairspring hw-hairspring--small" d="" />

    <!-- bridges sit over the train, semi-transparent so wheels remain readable -->
    <g id="watch-bridges" class="mi-bridges">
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

    <!-- energy path overlay (highlighted in the Energy mode) -->
    <g id="watch-energy-path" class="mi-energy-path">
      <path d="M ${L.barrel.x} ${L.barrel.y} L ${L.centre.x} ${L.centre.y} L ${L.third.x} ${L.third.y} L ${L.fourth.x} ${L.fourth.y} L ${L.escape.x} ${L.escape.y}" />
      ${[L.barrel, L.centre, L.third, L.fourth, L.escape]
        .map(
          (p) => `<circle cx="${p.x}" cy="${p.y}" r="10" class="mi-path-node" />
                  <circle cx="${p.x}" cy="${p.y}" r="17" class="mi-path-halo" />`,
        )
        .join('')}
    </g>
    <text x="590" y="528" text-anchor="middle" class="hw-label hw-label--dark">barrel</text>
    <text x="876" y="152" text-anchor="middle" class="hw-label hw-label--dark">escape wheel</text>
    <text x="932" y="456" text-anchor="middle" class="hw-label hw-label--dark">balance</text>
  </g>`;
}

export function watchSceneMarkup(): string {
  return `
<svg class="hw hw--watch" viewBox="0 0 1080 600" role="img" aria-labelledby="watch-title watch-desc">
  <title id="watch-title">The running watch</title>
  <desc id="watch-desc">The dial shows time advanced only by completed beats. Beside it, the movement shows the barrel, centre, third, fourth and escape wheels, the pallet fork and the balance. Use the view buttons below to move between the dial, the movement, the escapement and the balance.</desc>
  ${movementMarkup()}
  ${dialMarkup()}
</svg>`;
}

// ------------------------------------------------------------------ beat 6: experiment

export function experimentSceneMarkup(): string {
  return `
<svg class="hw hw--experiment" viewBox="0 0 540 420" role="img" aria-labelledby="exp-title exp-desc">
  <title id="exp-title">Oscillator experiment</title>
  <desc id="exp-desc">A balance wheel and hairspring. Change the hairspring stiffness or the balance weight, or remove the push on each beat, and watch how the rhythm changes.</desc>
  <g transform="translate(270 196)">
    <circle r="166" class="mi-guide-ring" />
    <circle r="158" class="mi-calibration-arc" />
    ${toothRingMarkup(60, 166, 172, 1)}
    <g id="exp-balance" transform="rotate(0)">
      ${balanceAssemblyMarkup(144, 12)}
    </g>
    <path id="exp-spring" class="hw-hairspring" d="" />
    <circle r="22" class="mi-balance-hub" />
    ${jewelMarkup(0, 0, 8)}
    <g id="exp-push" class="hw-push" aria-hidden="true">
      <path d="M ${f(polar(0, 0, 158, 218)[0])} ${f(polar(0, 0, 158, 218)[1])} A 158 158 0 0 1 ${f(polar(0, 0, 158, 250)[0])} ${f(polar(0, 0, 158, 250)[1])}" />
      <circle cx="${f(polar(0, 0, 158, 234)[0])}" cy="${f(polar(0, 0, 158, 234)[1])}" r="7" />
    </g>
  </g>
  <text x="270" y="398" text-anchor="middle" class="hw-label">hairspring and balance</text>
</svg>`;
}

// Static hairspring initial paths (breathing updates applied at runtime).
export function initialSpiralPath(rInner: number, rOuter: number, turns: number): string {
  return spiralPath(0, 0, turns, rInner, rOuter, 30);
}
