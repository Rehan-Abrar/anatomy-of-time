/**
 * Procedural SVG illustrations for the flagship experience.
 *
 * All geometry here is schematic and generated for clarity, not manufacturing CAD.
 * Wheel angles and spring states are applied at runtime from simulation snapshots.
 */

const f = (n: number): string => n.toFixed(2);

export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

/** Toothed wheel outline centred on 0,0 (apply translate/rotate on the group). */
export function gearPath(teeth: number, outerR: number, rootR: number): string {
  const step = 360 / teeth;
  const parts: string[] = [];
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step;
    const [x0, y0] = polar(0, 0, rootR, a);
    const [x1, y1] = polar(0, 0, outerR, a + step * 0.16);
    const [x2, y2] = polar(0, 0, outerR, a + step * 0.42);
    const [x3, y3] = polar(0, 0, rootR, a + step * 0.58);
    if (i === 0) parts.push(`M ${f(x0)} ${f(y0)}`);
    parts.push(`L ${f(x1)} ${f(y1)}`, `L ${f(x2)} ${f(y2)}`, `L ${f(x3)} ${f(y3)}`);
    const [nx, ny] = polar(0, 0, rootR, a + step);
    parts.push(`L ${f(nx)} ${f(ny)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

/** Escape wheel with asymmetric pointed teeth (15 teeth nominal). */
export function escapeWheelPath(teeth = 15, outerR = 120, rootR = 96): string {
  const step = 360 / teeth;
  const parts: string[] = [];
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step;
    const [x0, y0] = polar(0, 0, rootR, a);
    const [x1, y1] = polar(0, 0, outerR, a + step * 0.28);
    const [x2, y2] = polar(0, 0, rootR, a + step * 0.46);
    const [x3, y3] = polar(0, 0, rootR, a + step * 0.9);
    if (i === 0) parts.push(`M ${f(x0)} ${f(y0)}`);
    parts.push(
      `L ${f(x1)} ${f(y1)}`,
      `L ${f(x2)} ${f(y2)}`,
      `L ${f(x3)} ${f(y3)}`,
      `L ${f(x0)} ${f(y0)}`,
    );
  }
  parts.push('Z');
  return parts.join(' ');
}

export function spiralPath(
  cx: number,
  cy: number,
  turns: number,
  rInner: number,
  rOuter: number,
  phaseDeg = 0,
): string {
  const samples = Math.ceil(turns * 72);
  const parts: string[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const t = i / samples;
    const angle = phaseDeg + t * turns * 360;
    const radius = rInner + (rOuter - rInner) * t;
    const [x, y] = polar(cx, cy, radius, angle);
    parts.push(`${i === 0 ? 'M' : 'L'} ${f(x)} ${f(y)}`);
  }
  return parts.join(' ');
}

function spokes(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  count: number,
  width = 7,
): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const a = (360 / count) * i;
    const [x1, y1] = polar(cx, cy, innerR, a);
    const [x2, y2] = polar(cx, cy, outerR, a);
    parts.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke-width="${width}" />`,
    );
  }
  return parts.join('');
}

function rimScrews(cx: number, cy: number, radius: number, count: number, r = 4): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const [x, y] = polar(cx, cy, radius, (360 / count) * i + 14);
    parts.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" class="hw-screw" />`);
  }
  return parts.join('');
}

function label(
  x: number,
  y: number,
  text: string,
  options: { anchor?: 'start' | 'middle' | 'end'; leaderTo?: [number, number]; tone?: string } = {},
): string {
  const anchor = options.anchor ?? 'start';
  const leader = options.leaderTo
    ? `<line x1="${f(x)}" y1="${f(y)}" x2="${f(options.leaderTo[0])}" y2="${f(options.leaderTo[1])}" class="hw-leader" />`
    : '';
  return `${leader}<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" class="hw-label ${options.tone ?? ''}">${text}</text>`;
}

// ------------------------------------------------------------------ beat 1

export function windingSceneMarkup(): string {
  return `
<svg class="hw hw--winding" viewBox="0 0 640 470" role="group"
  aria-labelledby="winding-title" aria-describedby="winding-desc">
  <title id="winding-title">The barrel and mainspring</title>
  <desc id="winding-desc">A cutaway drawing of the barrel drum with the mainspring coiled inside. A ratchet wheel and click let the arbor turn one way. A crown at the right can be dragged in a circle to wind the spring.</desc>

  <!-- bridges behind -->
  <path d="M 96 132 Q 190 74 318 86 L 356 108 Q 240 112 144 176 Z" class="hw-bridge" />
  <circle cx="122" cy="146" r="7" class="hw-screw" />
  <circle cx="306" cy="96" r="7" class="hw-screw" />

  <!-- barrel drum -->
  <g id="winding-barrel" transform="translate(274 236)">
    <circle r="146" class="hw-drum" />
    <circle r="146" class="hw-drum-teeth" />
    <circle r="128" class="hw-drum-inner" />
    <path id="winding-spring" class="hw-spring" d="" />
    <circle r="15" class="hw-arbor" />
    <rect x="-8" y="-8" width="16" height="16" class="hw-square" />
  </g>

  <!-- ratchet wheel and click -->
  <g id="winding-ratchet" transform="translate(452 128)">
    <path d="${gearPath(26, 48, 39)}" class="hw-ratchet" />
    <circle r="15" class="hw-arbor" />
  </g>
  <g id="winding-click">
    <path d="M 500 68 L 516 74 L 502 112 L 436 140 L 428 128 L 486 102 Z" class="hw-click" />
    <circle cx="508" cy="78" r="7" class="hw-pivot" />
  </g>

  <!-- stem and crown -->
  <line x1="428" y1="330" x2="556" y2="372" class="hw-stem" />
  <path d="M 452 330 L 472 336 L 470 356 L 450 348 Z" class="hw-stem-block" />

  <g class="crown-orbit" id="crown-orbit" role="slider" tabindex="0"
     aria-label="Winding crown. Drag in a circle, or press arrow keys to wind."
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
    <circle cx="556" cy="372" r="72" class="hw-orbit" />
    <circle cx="556" cy="372" r="72" class="hw-hit" />
    <g id="winding-crown" transform="translate(556 372) rotate(0)">
      <circle r="34" class="hw-crown" />
      <circle r="34" class="hw-crown-knurl" />
      <circle r="16" class="hw-crown-cap" />
      <line x1="0" y1="-16" x2="0" y2="-30" class="hw-crown-mark" />
    </g>
    <path d="M 556 292 A 80 80 0 0 1 632 344" class="hw-drag-arrow" />
    <path d="M 632 344 l -12 -8 m 12 8 l -14 2" class="hw-drag-arrow" />
  </g>

  ${label(84, 250, 'Barrel drum', { anchor: 'end', leaderTo: [132, 244] })}
  ${label(276, 320, 'Mainspring', { anchor: 'middle' })}
  ${label(470, 40, 'Ratchet wheel', { anchor: 'middle' })}
  ${label(574, 196, 'Click: one way only', { anchor: 'middle', leaderTo: [506, 92] })}
  ${label(492, 462, 'Crown — drag around it', { anchor: 'middle', tone: 'hw-label--accent' })}
</svg>`;
}

// ------------------------------------------------------------------ beat 2

export function unregulatedSceneMarkup(): string {
  return `
<svg class="hw hw--wild" viewBox="0 0 640 430" role="img" aria-labelledby="wild-title wild-desc">
  <title id="wild-title">The unregulated wheel</title>
  <desc id="wild-desc">A bare wheel connected straight to the spring, with nothing to slow it down. Pulling the release lets it spin and drain the stored energy in seconds.</desc>

  <circle cx="300" cy="235" r="176" class="hw-dark-ring" />
  <circle cx="300" cy="235" r="154" class="hw-dark-ring hw-dark-ring--thin" />

  <g id="wild-streaks" class="hw-streaks" opacity="0">
    <line x1="80" y1="110" x2="150" y2="160" />
    <line x1="480" y1="90" x2="430" y2="150" />
    <line x1="70" y1="330" x2="140" y2="300" />
    <line x1="522" y1="318" x2="455" y2="292" />
  </g>

  <g id="wild-wheel" transform="translate(300 235) rotate(0)">
    <path d="${escapeWheelPath(18, 136, 108)}" class="hw-wild-wheel" />
    <circle r="86" class="hw-wild-rim" />
    ${spokes(0, 0, 18, 86, 5, 9)}
    <circle r="22" class="hw-wild-hub" />
    <circle r="8" class="hw-wild-jewel" />
  </g>

  <!-- release lever -->
  <g id="wild-lever-group">
    <line x1="536" y1="78" x2="512" y2="74" class="hw-lever-arm" />
    <path d="M 512 74 L 436 128 L 430 148 L 450 148 L 522 92 Z" class="hw-lever" />
    <circle cx="536" cy="78" r="8" class="hw-pivot-light" />
    <circle cx="444" cy="138" r="15" class="hw-lever-knob" id="wild-lever-knob" />
  </g>
  <text x="552" y="52" text-anchor="middle" class="hw-label hw-label--light">Release</text>

  ${''}
</svg>`;
}

// ------------------------------------------------------------------ beat 3

export function catchSceneMarkup(): string {
  return `
<svg class="hw hw--catch" viewBox="0 0 640 420" role="group"
  aria-labelledby="catch-title" aria-describedby="catch-desc">
  <title id="catch-title">The catch and the escape wheel</title>
  <desc id="catch-desc">A 15-tooth escape wheel held by a two-stone pallet fork. Lifting the catch lets the wheel advance one half step before the fork locks it again.</desc>

  <path d="M 52 92 Q 250 48 512 100 L 554 134 Q 300 102 72 148 Z" class="hw-bridge" />
  <circle cx="82" cy="118" r="6" class="hw-screw" />
  <circle cx="526" cy="116" r="6" class="hw-screw" />

  <g id="catch-wheel" transform="translate(214 248) rotate(0)">
    <path d="${escapeWheelPath(15, 118, 90)}" class="hw-escape" />
    <circle r="68" class="hw-escape-rim" />
    ${spokes(0, 0, 15, 68, 5, 6)}
    <circle r="18" class="hw-arbor" />
    <circle r="6.5" class="hw-jewel" />
  </g>

  <!-- pallet fork pivoting at (406 236); the two stones touch the wheel teeth -->
  <g id="catch-fork" transform="translate(406 236) rotate(0)">
    <path d="M -4 34 L -8 -8 L -96 -62 L -106 -40 L -28 12 L -22 40 Z" class="hw-fork" />
    <path d="M -8 -8 L -84 58 L -70 74 L 2 22 Z" class="hw-fork" />
    <rect x="-122" y="-70" width="16" height="38" rx="5" class="hw-stone" transform="rotate(-34 -114 -51)" />
    <rect x="-96" y="48" width="16" height="38" rx="5" class="hw-stone" transform="rotate(32 -88 67)" />
    <circle cx="0" cy="0" r="10" class="hw-pivot" />
    <path d="M 12 6 L 46 18 L 42 28 L 8 16 Z" class="hw-fork" />
  </g>

  <!-- manual catch lever -->
  <g class="catch-control">
    <line x1="596" y1="312" x2="566" y2="312" class="hw-lever-arm" />
    <g id="catch-lever" role="slider" tabindex="0" aria-label="Catch lever. Drag upward or press the button to lift the catch."
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" transform="translate(0 0)">
      <path d="M 566 302 L 534 292 L 526 310 L 558 324 Z" class="hw-lever hw-lever--catch" />
      <circle cx="530" cy="302" r="14" class="hw-lever-knob hw-lever-knob--teal" />
      <line x1="530" y1="302" x2="530" y2="284" class="hw-lift-hint" />
    </g>
    <text x="510" y="364" text-anchor="middle" class="hw-label">Lift the catch</text>
  </g>

  ${label(40, 382, 'Escape wheel', { anchor: 'start', leaderTo: [140, 336] })}
  ${label(452, 62, 'Pallet fork', { anchor: 'middle', leaderTo: [404, 206] })}
  ${label(622, 182, 'Two pallet stones', { anchor: 'end', leaderTo: [374, 182] })}
</svg>`;
}

// ------------------------------------------------------------------ beat 4

export function balanceSceneMarkup(): string {
  return `
<svg class="hw hw--balance" viewBox="0 0 540 440" role="group"
  aria-labelledby="balance-title" aria-describedby="balance-desc">
  <title id="balance-title">The balance wheel and hairspring</title>
  <desc id="balance-desc">A large balance wheel with a coiled hairspring at its centre. Each swing of the wheel lets the escape wheel step once.</desc>

  <g transform="translate(232 220)">
    <circle r="168" class="hw-swing-arc" />
    <g id="balance-rotor" transform="rotate(0)">
      <circle r="140" class="hw-balance-rim" />
      <circle r="126" class="hw-balance-rim-inner" />
      ${rimScrews(0, 0, 133, 12, 4.5)}
      ${spokes(0, 0, 22, 126, 3, 8)}
    </g>
    <path id="balance-spring" class="hw-hairspring" d="" />
    <circle r="24" class="hw-balance-hub" />
    <circle r="9" class="hw-jewel" />
    <circle r="156" class="hw-hit" id="balance-hit" role="slider" tabindex="0"
       aria-label="Balance wheel. Drag to turn it and start a swing."
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" />
  </g>

  <!-- linked escape wheel preview -->
  <g transform="translate(466 348)">
    <circle r="56" class="hw-preview-ring" />
    <g id="balance-escape" transform="rotate(0)">
      <path d="${escapeWheelPath(15, 46, 36)}" class="hw-escape" />
      <circle r="12" class="hw-arbor" />
    </g>
  </g>
  <text x="466" y="424" text-anchor="middle" class="hw-label">1 step per swing</text>
  <text x="232" y="36" text-anchor="middle" class="hw-label hw-label--accent">drag the balance, then let go</text>
</svg>`;
}

// ------------------------------------------------------------------ beat 5

export function watchSceneMarkup(): string {
  const hourMarks: string[] = [];
  for (let i = 0; i < 12; i += 1) {
    const a = i * 30;
    const [x1, y1] = polar(0, 0, 108, a);
    const [x2, y2] = polar(0, 0, 122, a);
    hourMarks.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="hw-hour-mark" />`,
    );
  }
  const minuteMarks: string[] = [];
  for (let i = 0; i < 60; i += 1) {
    if (i % 5 === 0) continue;
    const [x1, y1] = polar(0, 0, 114, i * 6);
    const [x2, y2] = polar(0, 0, 122, i * 6);
    minuteMarks.push(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="hw-minute-mark" />`,
    );
  }
  return `
<svg class="hw hw--watch" viewBox="0 0 940 500" role="img" aria-labelledby="watch-title watch-desc">
  <title id="watch-title">The running watch</title>
  <desc id="watch-desc">The wound spring drives a train of gears that ends at the escapement and balance wheel. The dial shows time advanced only by completed beats.</desc>

  <!-- dial -->
  <g transform="translate(232 250)">
    <circle r="192" class="hw-case" />
    <circle r="176" class="hw-dial" />
    ${minuteMarks.join('')}
    ${hourMarks.join('')}
    <text x="0" y="-136" text-anchor="middle" class="hw-dial-brand">ANATOMY · 6498</text>
    <text x="0" y="164" text-anchor="middle" class="hw-dial-small">small seconds</text>
    <!-- small seconds subdial -->
    <g transform="translate(0 104)">
      <circle r="42" class="hw-subdial" />
      ${Array.from({ length: 12 })
        .map((_, i) => {
          const [x1, y1] = polar(0, 0, 34, i * 30);
          const [x2, y2] = polar(0, 0, 40, i * 30);
          return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="hw-subdial-mark" />`;
        })
        .join('')}
      <g id="hand-seconds">
        <line x1="0" y1="8" x2="0" y2="-34" class="hw-subdial-hand" />
        <circle r="4" class="hw-hand-pin" />
      </g>
    </g>
    <g id="hand-hour">
      <line x1="0" y1="14" x2="0" y2="-88" class="hw-hand-hour" />
    </g>
    <g id="hand-minute">
      <line x1="0" y1="18" x2="0" y2="-126" class="hw-hand-minute" />
    </g>
    <circle r="8" class="hw-hand-pin" />
    <circle r="4" class="hw-jewel" />
    <g id="watch-crown" transform="translate(196 0)">
      <rect x="-8" y="-14" width="22" height="28" rx="4" class="hw-watch-crown" />
      <line x1="6" y1="-12" x2="6" y2="12" class="hw-watch-crown-knurl" />
    </g>
  </g>

  <!-- cutaway movement -->
  <g transform="translate(20 0)">
    <!-- bridge silhouettes -->
    <path d="M 520 104 Q 660 58 840 96 L 892 148 Q 720 128 556 166 Z" class="hw-bridge" />
    <path d="M 596 388 Q 738 338 872 374 L 892 420 Q 754 398 628 424 Z" class="hw-bridge" />
    <circle cx="548" cy="144" r="6" class="hw-screw" />
    <circle cx="876" cy="132" r="6" class="hw-screw" />
    <circle cx="874" cy="402" r="6" class="hw-screw" />

    <!-- barrel -->
    <g id="m-barrel" transform="translate(566 180) rotate(0)">
      <circle r="92" class="hw-barrel-shell" />
      <circle r="84" class="hw-barrel-band" />
      <path id="watch-spring" class="hw-spring hw-spring--inside" d="" />
      <circle r="15" class="hw-arbor" />
    </g>
    <!-- centre wheel -->
    <g id="m-centre" transform="translate(700 216) rotate(0)">
      <path d="${gearPath(48, 62, 54)}" class="hw-wheel-teal" />
      <circle r="46" class="hw-wheel-cutout" />
      ${spokes(0, 0, 12, 46, 4, 5)}
      <circle r="12" class="hw-arbor" />
    </g>
    <!-- third wheel -->
    <g id="m-third" transform="translate(770 312) rotate(0)">
      <path d="${gearPath(36, 46, 40)}" class="hw-wheel-teal" />
      <circle r="33" class="hw-wheel-cutout" />
      ${spokes(0, 0, 9, 33, 4, 4)}
      <circle r="9" class="hw-arbor" />
    </g>
    <!-- fourth wheel -->
    <g id="m-fourth" transform="translate(668 332) rotate(0)">
      <path d="${gearPath(34, 43, 37)}" class="hw-wheel-teal" />
      <circle r="31" class="hw-wheel-cutout" />
      ${spokes(0, 0, 8, 31, 4, 4)}
      <circle r="8" class="hw-arbor" />
    </g>
    <!-- escape wheel -->
    <g id="m-escape" transform="translate(792 172) rotate(0)">
      <path d="${escapeWheelPath(15, 40, 31)}" class="hw-escape" />
      <circle r="24" class="hw-escape-rim" />
      <circle r="8" class="hw-arbor" />
    </g>
    <!-- pallet fork -->
    <path d="M 836 208 L 812 190 L 804 200 L 828 224 Z" class="hw-fork" />
    <circle cx="836" cy="208" r="5" class="hw-pivot" />
    <!-- balance wheel -->
    <g id="m-balance" transform="translate(862 282) rotate(0)">
      <circle r="52" class="hw-balance-rim hw-balance-rim--small" />
      <circle r="44" class="hw-balance-rim-inner" />
      ${spokes(0, 0, 10, 44, 3, 4)}
      <path id="watch-hairspring" class="hw-hairspring hw-hairspring--small" d="" />
      <circle r="10" class="hw-balance-hub" />
      <circle r="4" class="hw-jewel" />
    </g>

    <text x="566" y="308" text-anchor="middle" class="hw-label">barrel</text>
    <text x="792" y="102" text-anchor="middle" class="hw-label">escape wheel</text>
    <text x="862" y="356" text-anchor="middle" class="hw-label">balance</text>
  </g>
</svg>`;
}

// ------------------------------------------------------------------ beat 6

export function experimentSceneMarkup(): string {
  return `
<svg class="hw hw--experiment" viewBox="0 0 480 380" role="img" aria-labelledby="exp-title exp-desc">
  <title id="exp-title">Oscillator experiment</title>
  <desc id="exp-desc">A balance wheel and hairspring. Change the spring stiffness or remove the push on each beat and watch how the swing changes.</desc>
  <g transform="translate(240 186)">
    <circle r="152" class="hw-swing-arc" />
    <g id="exp-balance" transform="rotate(0)">
      <circle r="126" class="hw-balance-rim" />
      <circle r="113" class="hw-balance-rim-inner" />
      ${rimScrews(0, 0, 119, 12, 4)}
      ${spokes(0, 0, 20, 113, 3, 7)}
    </g>
    <path id="exp-spring" class="hw-hairspring" d="" />
    <circle r="22" class="hw-balance-hub" />
    <circle r="8" class="hw-jewel" />
  </g>
  <text x="240" y="360" text-anchor="middle" class="hw-label">swing shown enlarged; impulses come from the escapement</text>
</svg>`;
}
