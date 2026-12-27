import './notebook.css';
import { EscapementModel, WindingModel, gearPair } from '../shared/model';
import { gearPath, spiralPath } from '../shared/svg';
import { attachRotaryDrag, percent, rotateAttr, setText, startLoop } from '../shared/ui';

function el<T extends HTMLElement>(selector: string): T {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Missing element: ${selector}`);
  return node;
}

/* =========================================================================
   Scene 1 — the stopped watch, with a caseback reveal
   ========================================================================= */

const watchFigure = el<HTMLDivElement>('#watch-figure');
const revealToggle = el<HTMLButtonElement>('#reveal-toggle');
const revealStatus = el<HTMLParagraphElement>('#reveal-status');
const watchCaption = el<HTMLSpanElement>('#watch-caption');

function dialDrawing(): string {
  const ticks: string[] = [];
  for (let i = 0; i < 60; i += 1) {
    const angle = (i * 6 * Math.PI) / 180;
    const hour = i % 5 === 0;
    const r1 = 142;
    const r2 = hour ? 126 : 134;
    ticks.push(
      `<line class="ink-line" stroke-width="${hour ? 2 : 0.9}" x1="${(210 + Math.sin(angle) * r1).toFixed(1)}" y1="${(210 - Math.cos(angle) * r1).toFixed(1)}" x2="${(210 + Math.sin(angle) * r2).toFixed(1)}" y2="${(210 - Math.cos(angle) * r2).toFixed(1)}" />`,
    );
  }
  const numerals = [
    [12, '12'],
    [3, '3'],
    [6, '6'],
    [9, '9'],
  ]
    .map(([hour, label]) => {
      const angle = ((hour as number) * 30 * Math.PI) / 180;
      const x = 210 + Math.sin(angle) * 104;
      const y = 210 - Math.cos(angle) * 104;
      return `<text class="svg-label" x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" font-size="17" fill="#26221b" font-style="normal">${label}</text>`;
    })
    .join('');

  return `
  <svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg">
    <circle cx="210" cy="210" r="190" class="ink-line" stroke-width="2.2" fill="#f2ecdd" />
    <circle cx="210" cy="210" r="182" class="ink-line" stroke-width="0.9" />
    <circle cx="210" cy="210" r="164" class="ink-line" stroke-width="1" fill="#e9e1cd" />
    <!-- crown at 3 o'clock -->
    <rect x="398" y="198" width="14" height="24" class="ink-line" stroke-width="1.2" fill="#e9e1cd" />
    <circle cx="416" cy="210" r="12" class="ink-line" stroke-width="1.4" fill="#d9cfb6" />
    ${ticks.join('')}
    ${numerals}
    <!-- small seconds at 6 -->
    <circle cx="210" cy="292" r="40" class="ink-line" stroke-width="1" fill="#f2ecdd" />
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      return `<line class="ink-line" stroke-width="0.8" x1="${(210 + Math.sin(a) * 36).toFixed(1)}" y1="${(292 - Math.cos(a) * 36).toFixed(1)}" x2="${(210 + Math.sin(a) * 40).toFixed(1)}" y2="${(292 - Math.cos(a) * 40).toFixed(1)}" />`;
    }).join('')}
    <!-- hands frozen at 10:08, seconds at 37 -->
    <g transform="${rotateAttr(304, 210, 210)}">
      <path class="ink-line" stroke-width="5" stroke-linecap="round" d="M210 210 L210 108" />
      <path class="ink-line" stroke-width="5" stroke-linecap="round" d="M210 210 L168 94" opacity="0" />
    </g>
    <g transform="${rotateAttr(48, 210, 210)}">
      <path class="ink-line" stroke-width="3.2" stroke-linecap="round" d="M210 210 L210 74" />
    </g>
    <g transform="${rotateAttr(222, 210, 292)}">
      <path class="ink-line stroke-red" stroke-width="1.6" stroke-linecap="round" d="M210 292 L210 258" />
    </g>
    <circle cx="210" cy="210" r="5" class="ink-fill" />
    <circle cx="210" cy="292" r="2.6" class="ink-fill" />
  </svg>`;
}

function movementDrawing(): string {
  const teeth = (cx: number, cy: number, r: number, count: number, phase: number) =>
    `<g transform="${rotateAttr(phase, cx, cy)}">
      <path d="${gearPath({ cx, cy, teeth: count, radius: r, toothDepth: r * 0.12 })}" class="ink-line" stroke-width="1" fill="#e9e1cd" />
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.22).toFixed(1)}" class="ink-line" stroke-width="0.8" fill="#f2ecdd" />
      <circle cx="${cx}" cy="${cy}" r="2.2" class="ink-fill" />
    </g>`;

  return `
  <svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg">
    <circle cx="210" cy="210" r="184" class="ink-line" stroke-width="2" fill="#e9e1cd" />
    <circle cx="210" cy="210" r="176" class="hair" />
    <!-- barrel and ratchet at upper right -->
    <circle cx="286" cy="140" r="62" class="ink-line" stroke-width="1.2" fill="#f2ecdd" />
    <path d="${spiralPath(286, 140, 3.4, 12, 50, 0.6)}" class="ink-line stroke-blue" stroke-width="1.1" />
    <circle cx="286" cy="140" r="14" class="ink-line" stroke-width="1" fill="#e9e1cd" />
    <!-- train wheels -->
    ${teeth(214, 262, 34, 18, 12)}
    ${teeth(160, 300, 24, 14, 6)}
    ${teeth(268, 286, 26, 16, 24)}
    ${teeth(236, 214, 23, 15, 4)}
    <!-- balance wheel upper left -->
    <g>
      <circle cx="122" cy="152" r="70" class="ink-line" stroke-width="1.6" fill="none" />
      <circle cx="122" cy="152" r="63" class="ink-line" stroke-width="0.8" fill="none" />
      <path d="M62 152h40M142 152h40M122 92v40M122 172v40" class="ink-line" stroke-width="1" />
      <path d="${spiralPath(122, 152, 4, 8, 42, 0.3)}" class="ink-line stroke-blue" stroke-width="0.9" />
      <circle cx="122" cy="152" r="5" class="ink-fill" />
    </g>
    <!-- pallet fork and balance bridge arcs -->
    <path class="ink-line" stroke-width="1.1" d="M170 190 L204 178 L214 196" />
    <path class="hair" d="M30 150 A 110 110 0 0 1 190 48" />
    <!-- jewels -->
    <circle cx="214" cy="262" r="3.4" class="red-fill" />
    <circle cx="160" cy="300" r="3" class="red-fill" />
    <circle cx="268" cy="286" r="3" class="red-fill" />
    <circle cx="122" cy="152" r="3.4" class="red-fill" />
    <circle cx="286" cy="140" r="3.4" class="red-fill" />
    <!-- annotations -->
    <g class="svg-annotations">
      <line x1="300" y1="96" x2="356" y2="58" class="ink-line" stroke-width="0.7" />
      <text class="svg-label" x="360" y="52" font-size="12">barrel</text>
      <text class="svg-label" x="360" y="67" font-size="12">and spring</text>
      <line x1="196" y1="290" x2="150" y2="356" class="ink-line" stroke-width="0.7" />
      <text class="svg-label" x="70" y="368" font-size="12">gear train</text>
      <line x1="62" y1="170" x2="20" y2="196" class="ink-line" stroke-width="0.7" />
      <text class="svg-label" x="14" y="212" font-size="12">balance</text>
    </g>
    <text class="svg-label" x="210" y="404" text-anchor="middle" font-size="13">movement seen from the back: schematic</text>
  </svg>`;
}

let watchRevealed = false;
function renderWatch(): void {
  watchFigure.innerHTML = watchRevealed ? movementDrawing() : dialDrawing();
  revealToggle.textContent = watchRevealed ? 'Close the watch' : 'Open the back';
  revealToggle.setAttribute('aria-pressed', String(watchRevealed));
  revealStatus.textContent = watchRevealed
    ? 'The movement is open. Nothing is moving yet.'
    : 'The case is closed.';
  watchCaption.textContent = watchRevealed
    ? 'Barrel at the upper right, balance wheel at the upper left, gear train between them. Simplified for teaching.'
    : 'The watch is stopped: 10:08, small seconds resting at 37.';
}
revealToggle.addEventListener('click', () => {
  watchRevealed = !watchRevealed;
  renderWatch();
});
renderWatch();

/* =========================================================================
   Scene 2 — winding the mainspring
   ========================================================================= */

const winding = new WindingModel();
const windCrown = el<HTMLDivElement>('#wind-crown');
const windButton = el<HTMLButtonElement>('#wind-button');
const windReset = el<HTMLButtonElement>('#wind-reset');
const barrelFigure = el<HTMLDivElement>('#barrel-figure');
const WIND_PER_BUTTON = 1 / 12;
const WIND_PER_DRAG_REV = 0.28;

let crownAngle = 0;

function barrelDrawing(): string {
  const b = winding.budget;
  const turns = 2.6 + b * 4.2;
  const rEnd = 102 - b * 30;
  const rStart = 20 + b * 4;
  const phase = 0.4 + crownAngle * 0.012;
  return `
  <svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg">
    <!-- drum -->
    <circle cx="230" cy="160" r="132" class="ink-line" stroke-width="1.8" fill="#e9e1cd" />
    <circle cx="230" cy="160" r="124" class="ink-line" stroke-width="0.8" fill="#f2ecdd" />
    <!-- drum teeth hint -->
    ${Array.from({ length: 88 }, (_, i) => {
      const a = (i / 88) * Math.PI * 2;
      const x1 = 230 + Math.cos(a) * 132;
      const y1 = 160 + Math.sin(a) * 132;
      const x2 = 230 + Math.cos(a) * 137;
      const y2 = 160 + Math.sin(a) * 137;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="ink-line" stroke-width="1.1" />`;
    }).join('')}
    <!-- mainspring -->
    <path d="${spiralPath(230, 160, turns, rStart, rEnd, phase, 220)}" class="ink-line stroke-blue" stroke-width="2.1" />
    <!-- arbor -->
    <circle cx="230" cy="160" r="17" class="ink-line" stroke-width="1.6" fill="#e9e1cd" />
    <circle cx="230" cy="160" r="5" class="ink-fill" />
    <!-- winding stem and crown -->
    <rect x="380" y="150" width="118" height="20" class="ink-line" stroke-width="1.3" fill="#e9e1cd" />
    <rect x="372" y="138" width="20" height="44" rx="3" class="ink-line" stroke-width="1.3" fill="#e9e1cd" />
    <circle cx="512" cy="160" r="24" class="ink-line" stroke-width="1.6" fill="#e9e1cd" />
    <g transform="${rotateAttr(crownAngle, 512, 160)}">
      ${Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return `<line x1="${(512 + Math.cos(a) * 25).toFixed(1)}" y1="${(160 + Math.sin(a) * 25).toFixed(1)}" x2="${(512 + Math.cos(a) * 30).toFixed(1)}" y2="${(160 + Math.sin(a) * 30).toFixed(1)}" class="ink-line" stroke-width="1.4" />`;
      }).join('')}
    </g>
    <!-- ratchet and click hint -->
    <circle cx="398" cy="120" r="24" class="ink-line" stroke-width="1" fill="#f2ecdd" />
    <path class="ink-line" stroke-width="1.2" d="M378 102 l16 8 l-8 8" />
    <!-- labels -->
    <text class="svg-label" x="230" y="20" text-anchor="middle" font-size="12">barrel drum</text>
    <text class="svg-label" x="352" y="250" font-size="12">winding stem</text>
    <text class="svg-label" x="460" y="214" font-size="12">crown</text>
    <text class="svg-label" x="406" y="90" font-size="12">ratchet + click</text>
    <text class="svg-mono" x="230" y="312" text-anchor="middle">coils tighten as the arbor turns</text>
  </svg>`;
}

function renderWinding(): void {
  barrelFigure.innerHTML = barrelDrawing();
  const b = winding.budget;
  setText(document, 'wind-energy', percent(b));
  windCrown.setAttribute('aria-valuenow', String(Math.round(b * 100)));
  windCrown
    .querySelector('.crown-drag__knob')
    ?.setAttribute('transform', `rotate(${crownAngle.toFixed(1)} 32 32)`);
  const status = el<HTMLParagraphElement>('#wind-status');
  if (b <= 0) {
    status.textContent = 'The spring is relaxed.';
  } else if (b < 0.25) {
    status.textContent = 'A few coils have taken the strain. Keep winding.';
  } else if (b < 0.99) {
    status.textContent = 'The spring is wound. Energy is waiting to be released.';
  } else {
    status.textContent =
      'Fully wound. A real mainspring here would run the watch for a day or two.';
  }
}

function windBy(amount: number): void {
  if (amount <= 0) return;
  winding.wind(amount);
  crownAngle += amount * 220;
  renderWinding();
}

attachRotaryDrag(windCrown, {
  onTurn: (revolutions) => windBy(revolutions * WIND_PER_DRAG_REV),
});
windCrown.addEventListener('keydown', (event) => {
  if (
    event.key === 'ArrowUp' ||
    event.key === 'ArrowRight' ||
    event.key === 'Enter' ||
    event.key === ' '
  ) {
    event.preventDefault();
    windBy(WIND_PER_BUTTON);
  }
});
windButton.addEventListener('click', () => windBy(WIND_PER_BUTTON));
windReset.addEventListener('click', () => {
  winding.reset();
  crownAngle = 0;
  renderWinding();
});
renderWinding();

/* =========================================================================
   Scene 3 — gear pair
   ========================================================================= */

const gearFigure = el<HTMLDivElement>('#gear-figure');
const gearSelect = el<HTMLSelectElement>('#gear-select');
const gearTurn = el<HTMLButtonElement>('#gear-turn');
const gearReset = el<HTMLButtonElement>('#gear-reset');
const DRIVER_TEETH = 20;

const gearState = {
  driverRevolutions: 0,
  drivenTeeth: Number(gearSelect.value),
};

function gearDrawing(): string {
  const driverTeeth = DRIVER_TEETH;
  const drivenTeeth = gearState.drivenTeeth;
  const driverRadius = 66;
  const drivenRadius = (drivenTeeth / driverTeeth) * driverRadius;
  const pitchFactor = 0.9;
  const driverCx = 120;
  const drivenCx = driverCx + pitchFactor * (driverRadius + drivenRadius);
  const cy = 160;
  const pair = gearPair(driverTeeth, drivenTeeth, gearState.driverRevolutions);
  const driverDeg = gearState.driverRevolutions * 360;
  const drivenDeg = pair.drivenRevolutions * 360;

  const gear = (
    cx: number,
    radius: number,
    teeth: number,
    deg: number,
    dotClass: string,
    label: string,
  ) => `
    <g transform="${rotateAttr(deg, cx, cy)}">
      <path d="${gearPath({ cx, cy, teeth, radius, toothDepth: radius * 0.14 })}" class="ink-line" stroke-width="1.6" fill="#e9e1cd" />
      <circle cx="${cx}" cy="${cy}" r="${(radius * 0.26).toFixed(1)}" class="ink-line" stroke-width="1" fill="#f2ecdd" />
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${(cy - radius * 0.7).toFixed(1)}" class="ink-line" stroke-width="0.8" />
      <circle cx="${cx}" cy="${(cy - radius * 0.7).toFixed(1)}" r="5" class="${dotClass}" />
      <circle cx="${cx}" cy="${cy}" r="3.4" class="ink-fill" />
      <text class="svg-label" x="${cx}" y="${cy + radius + 34}" text-anchor="middle" font-size="12" transform="rotate(${(-deg).toFixed(2)} ${cx} ${cy + radius + 34})">${label}</text>
    </g>`;

  return `
  <svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg">
    <!-- ground line -->
    <line x1="20" y1="160" x2="540" y2="160" class="hair" />
    <line x1="${driverCx}" y1="${cy}" x2="${drivenCx.toFixed(1)}" y2="${cy}" class="hair" />
    ${gear(driverCx, driverRadius, driverTeeth, driverDeg, 'red-fill', 'driver · 20 teeth')}
    ${gear(drivenCx, drivenRadius, drivenTeeth, drivenDeg, 'blue-fill', `driven · ${drivenTeeth} teeth`)}
    <text class="svg-mono" x="280" y="318" text-anchor="middle">one dot per gear · count the turns</text>
  </svg>`;
}

function renderGears(): void {
  gearFigure.innerHTML = gearDrawing();
  const pair = gearPair(DRIVER_TEETH, gearState.drivenTeeth, gearState.driverRevolutions);
  const driverTurns = gearState.driverRevolutions;
  const drivenTurns = pair.drivenRevolutions;
  setText(document, 'gear-driver-turns', driverTurns.toFixed(1));
  setText(document, 'gear-driven-turns', Math.abs(drivenTurns).toFixed(2));
  const drivenEl = document.querySelector<HTMLElement>('[data-testid="gear-driven-turns"]');
  drivenEl?.setAttribute('data-driven-turns', String(drivenTurns));
  setText(document, 'gear-direction', driverTurns === 0 ? 'Not moving' : 'Opposite to the driver');
  const status = el<HTMLParagraphElement>('#gear-status');
  if (driverTurns === 0) {
    status.textContent = 'Turn the driver to see the second gear move.';
  } else if (gearState.drivenTeeth === DRIVER_TEETH) {
    status.textContent = 'Same size: one turn becomes one turn, in the opposite direction.';
  } else if (gearState.drivenTeeth < DRIVER_TEETH) {
    status.textContent = `The driven gear is smaller, so it turns faster: ${driverTurns.toFixed(1)} turn of the driver gives ${Math.abs(drivenTurns).toFixed(2)} turns.`;
  } else {
    status.textContent = `The driven gear is bigger, so it turns slower: ${driverTurns.toFixed(1)} turn of the driver gives ${Math.abs(drivenTurns).toFixed(2)} turns.`;
  }
}

gearTurn.addEventListener('click', () => {
  gearState.driverRevolutions += 1;
  renderGears();
});
gearReset.addEventListener('click', () => {
  gearState.driverRevolutions = 0;
  renderGears();
});
gearSelect.addEventListener('change', () => {
  gearState.drivenTeeth = Number(gearSelect.value);
  renderGears();
});
renderGears();

/* =========================================================================
   Scene 4 — escapement and oscillator
   ========================================================================= */

const escapement = new EscapementModel(0.5);
const escToggle = el<HTMLButtonElement>('#esc-toggle');
const escStep = el<HTMLButtonElement>('#esc-step');
const escReset = el<HTMLButtonElement>('#esc-reset');
const escImpulse = el<HTMLInputElement>('#esc-impulse');
const escCatch = el<HTMLInputElement>('#esc-catch');
const escFigure = el<HTMLDivElement>('#escapement-figure');
const INITIAL_ESC_BUDGET = 0.5;
let escRunning = false;
let escWasRunningBeforeFree = false;

function escapementDrawing(): string {
  const snap = escapement.snapshot();
  const wheelAngle = snap.catchEngaged ? snap.beats * 12 : snap.freeSpinAngle;
  const wheelCx = 150;
  const wheelCy = 170;
  const wheelR = 62;
  const balanceCx = 388;
  const balanceCy = 170;
  const balanceR = 84;
  const leverCx = 262;
  const leverCy = 132;
  const balanceDeg = snap.amplitude * 34 * Math.sin(snap.phase);
  const leverDeg = snap.catchEngaged ? (snap.side === 'A' ? -9 : 9) : 0;

  return `
  <svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg">
    <!-- escape wheel -->
    <g transform="${rotateAttr(wheelAngle, wheelCx, wheelCy)}" data-testid="esc-wheel-group">
      <path d="${gearPath({ cx: wheelCx, cy: wheelCy, teeth: 15, radius: wheelR, toothDepth: 15, toothWidth: 0.18 })}" class="ink-line" stroke-width="1.5" fill="#e9e1cd" />
      <circle cx="${wheelCx}" cy="${wheelCy}" r="12" class="ink-line" stroke-width="1" fill="#f2ecdd" />
      <line x1="${wheelCx}" y1="${wheelCy}" x2="${wheelCx}" y2="${wheelCy - 42}" class="ink-line" stroke-width="0.8" />
      <circle cx="${wheelCx}" cy="${wheelCy}" r="3.2" class="ink-fill" />
    </g>
    <text class="svg-label" x="${wheelCx}" y="${wheelCy + 104}" text-anchor="middle" font-size="12">escape wheel · 15 teeth</text>

    <!-- pallet fork -->
    <g transform="${rotateAttr(leverDeg, leverCx, leverCy)}" opacity="${snap.catchEngaged ? 1 : 0.22}">
      <path class="ink-line" stroke-width="1.5" d="M${leverCx} ${leverCy} L204 128 L188 122 M${leverCx} ${leverCy} L204 146 L188 160" />
      <rect x="176" y="115" width="14" height="9" class="red-fill" transform="rotate(24 183 120)" />
      <rect x="176" y="158" width="14" height="9" class="red-fill" transform="rotate(-24 183 162)" />
      <path class="ink-line" stroke-width="1.5" d="M${leverCx} ${leverCy} L${leverCx + 52} ${leverCy + 6}" />
      <path class="ink-line" stroke-width="1.5" d="M${leverCx} ${leverCy} L${leverCx + 54} ${leverCy - 6}" />
      <circle cx="${leverCx}" cy="${leverCy}" r="6" class="ink-line" stroke-width="1.2" fill="#f2ecdd" />
      <circle cx="${leverCx}" cy="${leverCy}" r="2.2" class="ink-fill" />
    </g>
    <text class="svg-label" x="${leverCx + 4}" y="${leverCy - 34}" text-anchor="middle" font-size="12" opacity="${snap.catchEngaged ? 1 : 0.4}">pallet fork</text>

    <!-- balance wheel and hairspring -->
    <g transform="${rotateAttr(balanceDeg, balanceCx, balanceCy)}" data-testid="esc-balance-group">
      <circle cx="${balanceCx}" cy="${balanceCy}" r="${balanceR}" class="ink-line" stroke-width="2" fill="none" />
      <circle cx="${balanceCx}" cy="${balanceCy}" r="${balanceR - 9}" class="ink-line" stroke-width="0.9" fill="none" />
      <path class="ink-line" stroke-width="1.2" d="M${balanceCx - 52} ${balanceCy - 52} L${balanceCx + 52} ${balanceCy + 52} M${balanceCx + 52} ${balanceCy - 52} L${balanceCx - 52} ${balanceCy + 52}" />
      <path d="${spiralPath(balanceCx, balanceCy, 4.2, 9, 46, snap.phase * 0.05)}" class="ink-line stroke-blue" stroke-width="1" />
      <circle cx="${balanceCx}" cy="${balanceCy}" r="5" class="ink-fill" />
      <circle cx="${balanceCx}" cy="${balanceCy - 18}" r="4" class="red-fill" />
    </g>
    <text class="svg-label" x="${balanceCx}" y="${balanceCy + 108}" text-anchor="middle" font-size="12">balance wheel + hairspring</text>
    <line x1="${balanceCx - balanceR - 10}" y1="${balanceCy}" x2="${balanceCx + balanceR + 10}" y2="${balanceCy}" class="hair" />
    <text class="svg-mono" x="24" y="26">schematic · ticks in steps of 12°</text>
  </svg>`;
}

function escStateText(): string {
  const snap = escapement.snapshot();
  if (!snap.catchEngaged) {
    if (snap.budget <= 0) {
      return 'No catch, and no energy left. It spun itself out in about a second. That is what the escapement prevents.';
    }
    return 'No catch: the wheel spins freely and the stored energy is running out.';
  }
  if (!escRunning) {
    return snap.beats === 0
      ? 'Stopped. Press “Run the tick” to let the balance swing.'
      : `Paused after ${snap.beats} beat${snap.beats === 1 ? '' : 's'}. ${snap.beats * 12}° of escape wheel so far.`;
  }
  if (snap.budget <= 0) {
    return 'The spring is empty. Reset to fill it again.';
  }
  if (!snap.impulse && snap.amplitude < escapement.engagementThreshold) {
    return 'The swings have faded and nothing is pushing them. Without a push from the catch, the ticking stops.';
  }
  return `Ticking. The balance swings back and forth 2.5 times a second, which gives five beats every second. ${snap.beats} beats so far.`;
}

function renderEscapement(): void {
  escFigure.innerHTML = escapementDrawing();
  const snap = escapement.snapshot();
  setText(document, 'esc-ticks', String(snap.beats));
  setText(
    document,
    'esc-angle',
    `${Math.round(snap.catchEngaged ? snap.beats * 12 : snap.freeSpinAngle)}°`,
  );
  setText(document, 'esc-energy', percent(snap.budget));
  const state = el<HTMLParagraphElement>('#esc-state');
  state.textContent = escStateText();
  escToggle.textContent = escRunning ? 'Pause' : 'Run the tick';
}

function setEscRunning(next: boolean): void {
  escRunning = next;
  renderEscapement();
}

escToggle.addEventListener('click', () => {
  if (!escRunning) {
    if (escapement.amplitude < escapement.engagementThreshold) {
      escapement.nudge();
    }
    setEscRunning(true);
  } else {
    setEscRunning(false);
  }
});

escStep.addEventListener('click', () => {
  escRunning = false;
  escapement.stepOnce();
  renderEscapement();
});

escReset.addEventListener('click', () => {
  escRunning = false;
  escapement.reset(INITIAL_ESC_BUDGET);
  escImpulse.checked = true;
  escCatch.checked = true;
  renderEscapement();
});

escImpulse.addEventListener('change', () => {
  escapement.impulse = escImpulse.checked;
  renderEscapement();
});

escCatch.addEventListener('change', () => {
  escapement.catchEngaged = escCatch.checked;
  if (!escapement.catchEngaged) {
    escWasRunningBeforeFree = escRunning;
    escRunning = true;
  } else {
    escRunning = escWasRunningBeforeFree && escapement.budget > 0;
    if (escRunning && escapement.amplitude < escapement.engagementThreshold) {
      escapement.nudge();
    }
  }
  renderEscapement();
});

startLoop((dt) => {
  if (!escRunning) return;
  escapement.advance(dt);
  if (escapement.budget <= 0 && escapement.catchEngaged) {
    escRunning = false;
  }
  renderEscapement();
});
renderEscapement();
