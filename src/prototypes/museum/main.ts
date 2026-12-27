import './museum.css';
import { EscapementModel, WindingModel, gearPair } from '../shared/model';
import { gearPath, spiralPath } from '../shared/svg';
import { attachRotaryDrag, percent, rotateAttr, setText, startLoop } from '../shared/ui';

function el<T extends HTMLElement>(selector: string): T {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Missing element: ${selector}`);
  return node;
}

/* =========================================================================
   Hero and Room 01 — a watch with no battery
   ========================================================================= */

const watchFigure = el<HTMLDivElement>('#watch-figure');
const movementFigure = el<HTMLDivElement>('#movement-figure');
const revealToggle = el<HTMLButtonElement>('#reveal-toggle');
const revealStatus = el<HTMLParagraphElement>('#reveal-status');
const watchCaption = el<HTMLSpanElement>('#watch-caption');

function museumDial(): string {
  const markers = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    const r1 = i % 3 === 0 ? 146 : 152;
    const r2 = 168;
    return `<line class="${i % 3 === 0 ? 'm-ink' : 'm-soft'}" stroke-width="${i % 3 === 0 ? 2.6 : 1.4}" x1="${(200 + Math.sin(a) * r1).toFixed(1)}" y1="${(200 - Math.cos(a) * r1).toFixed(1)}" x2="${(200 + Math.sin(a) * r2).toFixed(1)}" y2="${(200 - Math.cos(a) * r2).toFixed(1)}" />`;
  }).join('');
  return `
  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <circle cx="200" cy="200" r="186" class="m-fill-tint" />
    <circle cx="200" cy="200" r="186" class="m-ink" stroke-width="2" />
    <circle cx="200" cy="200" r="172" class="m-fill-stage" />
    <circle cx="200" cy="200" r="172" class="m-ink" stroke-width="1" />
    <rect x="378" y="188" width="14" height="24" class="m-ink" stroke-width="1.8" />
    <rect x="392" y="180" width="7" height="40" class="m-fill-tint m-ink" stroke-width="1.8" />
    ${markers}
    <circle cx="200" cy="284" r="40" class="m-fill-stage m-ink" stroke-width="1.2" />
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      return `<line class="m-soft" stroke-width="1" x1="${(200 + Math.sin(a) * 34).toFixed(1)}" y1="${(284 - Math.cos(a) * 34).toFixed(1)}" x2="${(200 + Math.sin(a) * 40).toFixed(1)}" y2="${(284 - Math.cos(a) * 40).toFixed(1)}" />`;
    }).join('')}
    <g transform="${rotateAttr(304, 200, 200)}">
      <line x1="200" y1="200" x2="200" y2="96" class="m-ink" stroke-width="9" />
    </g>
    <g transform="${rotateAttr(48, 200, 200)}">
      <line x1="200" y1="200" x2="200" y2="66" class="m-ink" stroke-width="4.2" />
    </g>
    <g transform="${rotateAttr(222, 200, 284)}">
      <line x1="200" y1="284" x2="200" y2="252" class="m-impulse" stroke-width="2" />
    </g>
    <circle cx="200" cy="200" r="6" class="m-fill-ink" />
    <circle cx="200" cy="284" r="3" class="m-fill-ink" />
    <line x1="14" y1="200" x2="36" y2="200" class="m-soft" />
    <line x1="364" y1="200" x2="386" y2="200" class="m-soft" />
  </svg>`;
}

function closedCase(): string {
  return `
  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <circle cx="200" cy="200" r="186" class="m-fill-tint" />
    <circle cx="200" cy="200" r="186" class="m-ink" stroke-width="2" />
    <circle cx="200" cy="200" r="164" class="m-ink" stroke-width="1" />
    <circle cx="200" cy="200" r="150" class="m-dash" stroke-width="1" />
    ${Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const x = 200 + Math.cos(a) * 174;
      const y = 200 + Math.sin(a) * 174;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" class="m-fill" />`;
    }).join('')}
    <text class="m-label" x="200" y="188" text-anchor="middle">CASE BACK</text>
    <text class="m-value" x="200" y="212" text-anchor="middle" style="font-size:17px">Use the button to open it</text>
    <text class="m-label" x="200" y="240" text-anchor="middle" style="font-size:10px;letter-spacing:.12em">17 JEWELS · 2.5 HZ</text>
  </svg>`;
}

function museumMovement(): string {
  const wheel = (cx: number, cy: number, r: number, count: number, cls: string, phase: number) =>
    `<g transform="${rotateAttr(phase, cx, cy)}">
      <path d="${gearPath({ cx, cy, teeth: count, radius: r, toothDepth: r * 0.13 })}" class="m-ink" stroke-width="1.6" fill="var(--gallery)" />
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.24).toFixed(1)}" class="m-fill-tint m-ink" stroke-width="1" />
      <circle cx="${cx}" cy="${cy}" r="4" class="${cls} ${cls}-fill" />
    </g>`;

  return `
  <svg viewBox="0 0 440 440" xmlns="http://www.w3.org/2000/svg">
    <circle cx="220" cy="220" r="198" class="m-fill-tint" />
    <circle cx="220" cy="220" r="198" class="m-ink" stroke-width="2" />
    <circle cx="220" cy="220" r="188" class="m-dash" />
    <!-- structure arcs: bridges -->
    <path class="m-structure" stroke-width="7" stroke-linecap="round" d="M84 250 A 170 170 0 0 1 216 62" />
    <path class="m-structure" stroke-width="7" stroke-linecap="round" d="M350 210 A 172 172 0 0 1 290 354" />
    <!-- barrel, warm energy -->
    <circle cx="304" cy="142" r="60" class="m-ink" stroke-width="1.8" fill="var(--gallery)" />
    <path d="${spiralPath(304, 142, 3.2, 12, 50, 0.4)}" class="m-energy" stroke-width="2.2" />
    <circle cx="304" cy="142" r="14" class="m-fill-tint m-ink" stroke-width="1.2" />
    <circle cx="304" cy="142" r="4.5" class="m-energy-fill" />
    <!-- train, neutral -->
    ${wheel(226, 268, 36, 18, 'm-structure', 10)}
    ${wheel(172, 310, 25, 14, 'm-structure', 4)}
    ${wheel(282, 286, 27, 16, 'm-structure', 20)}
    <!-- escape wheel, impulse -->
    ${wheel(232, 212, 24, 15, 'm-impulse', 6)}
    <!-- balance wheel, oscillator -->
    <g>
      <circle cx="120" cy="164" r="72" class="m-osc" stroke-width="4" />
      <circle cx="120" cy="164" r="62" class="m-osc" stroke-width="1.2" />
      <line x1="60" y1="164" x2="180" y2="164" class="m-osc" stroke-width="1.4" />
      <line x1="120" y1="104" x2="120" y2="224" class="m-osc" stroke-width="1.4" />
      <path d="${spiralPath(120, 164, 4, 8, 42, 0.2)}" class="m-osc" stroke-width="1.3" />
      <circle cx="120" cy="164" r="5" class="m-fill-ink" />
    </g>
    <circle cx="120" cy="164" r="3.6" class="m-osc-fill" />
    <!-- labels -->
    <text class="m-label" x="330" y="84" text-anchor="middle">Barrel + spring</text>
    <text class="m-label" x="36" y="268">Balance</text>
    <line x1="70" y1="262" x2="94" y2="232" class="m-soft" stroke-width="1" />
    <text class="m-label" x="336" y="372" text-anchor="end">Gear train</text>
    <line x1="300" y1="360" x2="272" y2="322" class="m-soft" stroke-width="1" />
    <text class="m-label" x="262" y="176">Escapement</text>
    <line x1="252" y1="186" x2="238" y2="200" class="m-soft" stroke-width="1" />
  </svg>`;
}

let caseOpen = false;
function renderReveal(): void {
  movementFigure.innerHTML = caseOpen ? museumMovement() : closedCase();
  revealToggle.textContent = caseOpen ? 'Close the case' : 'Open the case';
  revealToggle.setAttribute('aria-pressed', String(caseOpen));
  revealStatus.textContent = caseOpen
    ? 'The movement is open. The parts are labelled in the colour key below.'
    : 'The case is closed. Open it to see the movement.';
  watchCaption.textContent = caseOpen
    ? 'Barrel top right, balance wheel top left, escapement and gear train between them.'
    : 'Stopped at 10:08. No battery inside.';
}

watchFigure.innerHTML = museumDial();
movementFigure.innerHTML = closedCase();
revealToggle.addEventListener('click', () => {
  caseOpen = !caseOpen;
  renderReveal();
});
renderReveal();

/* =========================================================================
   Room 02 — winding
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
  const phase = 0.3 + crownAngle * 0.014;
  return `
  <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg">
    <circle cx="250" cy="170" r="140" class="m-fill-tint m-ink" stroke-width="2" />
    <circle cx="250" cy="170" r="132" class="m-fill-stage m-ink" stroke-width="1" />
    ${Array.from({ length: 88 }, (_, i) => {
      const a = (i / 88) * Math.PI * 2;
      const x1 = 250 + Math.cos(a) * 140;
      const y1 = 170 + Math.sin(a) * 140;
      const x2 = 250 + Math.cos(a) * 146;
      const y2 = 170 + Math.sin(a) * 146;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="m-ink" stroke-width="1.4" />`;
    }).join('')}
    <path d="${spiralPath(250, 170, turns, rStart, rEnd, phase, 220)}" class="m-energy" stroke-width="3.2" />
    <circle cx="250" cy="170" r="18" class="m-fill-tint m-ink" stroke-width="1.6" />
    <circle cx="250" cy="170" r="5" class="m-fill-ink" />
    <rect x="410" y="160" width="122" height="20" class="m-fill-tint m-ink" stroke-width="1.6" />
    <rect x="398" y="148" width="22" height="44" class="m-fill-tint m-ink" stroke-width="1.6" />
    <g transform="${rotateAttr(crownAngle, 552, 170)}">
      <circle cx="552" cy="170" r="27" class="m-fill-tint m-ink" stroke-width="2" />
      ${Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return `<line x1="${(552 + Math.cos(a) * 26).toFixed(1)}" y1="${(170 + Math.sin(a) * 26).toFixed(1)}" x2="${(552 + Math.cos(a) * 32).toFixed(1)}" y2="${(170 + Math.sin(a) * 32).toFixed(1)}" class="m-ink" stroke-width="1.8" />`;
      }).join('')}
    </g>
    <circle cx="430" cy="126" r="25" class="m-fill-stage m-ink" stroke-width="1.4" />
    <path class="m-impulse" stroke-width="2" d="M410 106 l20 10 l-10 10" />
    <text class="m-label" x="250" y="22" text-anchor="middle">Barrel drum</text>
    <text class="m-label" x="438" y="252">Winding stem</text>
    <text class="m-label" x="552" y="228" text-anchor="middle">Crown</text>
    <text class="m-label" x="430" y="92" text-anchor="middle">Click</text>
    <text class="m-value" x="250" y="326" text-anchor="middle">Spring tightens around the arbor as the crown turns</text>
  </svg>`;
}

function renderWinding(): void {
  barrelFigure.innerHTML = barrelDrawing();
  const b = winding.budget;
  setText(document, 'wind-energy', percent(b));
  windCrown.setAttribute('aria-valuenow', String(Math.round(b * 100)));
  const knob = windCrown.querySelector<SVGGElement>('.crown__body');
  knob?.setAttribute('transform', `rotate(${crownAngle.toFixed(1)} 32 32)`);
  el<HTMLDivElement>('#wind-meter').style.width = `${Math.round(b * 100)}%`;
  const status = el<HTMLParagraphElement>('#wind-status');
  if (b <= 0) {
    status.textContent = 'The spring is relaxed.';
  } else if (b < 0.25) {
    status.textContent = 'The spring has started to wind.';
  } else if (b < 0.99) {
    status.textContent = 'Stored energy is building. The click stops it slipping back.';
  } else {
    status.textContent =
      'Fully wound. In a real watch, this much stored energy runs for a day or two.';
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
   Room 03 — gears
   ========================================================================= */

const gearFigure = el<HTMLDivElement>('#gear-figure');
const gearTurn = el<HTMLButtonElement>('#gear-turn');
const gearReset = el<HTMLButtonElement>('#gear-reset');
const gearButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.segmented__btn'));
const DRIVER_TEETH = 20;
const gearState = { driverRevolutions: 0, drivenTeeth: 20 };

function gearDrawing(): string {
  const drivenTeeth = gearState.drivenTeeth;
  const driverRadius = 62;
  const drivenRadius = (drivenTeeth / DRIVER_TEETH) * driverRadius;
  const driverCx = 116;
  const drivenCx = driverCx + 0.9 * (driverRadius + drivenRadius);
  const cy = 160;
  const pair = gearPair(DRIVER_TEETH, drivenTeeth, gearState.driverRevolutions);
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
      <path d="${gearPath({ cx, cy, teeth, radius, toothDepth: radius * 0.14 })}" class="m-ink" stroke-width="2.2" fill="var(--gallery)" />
      <circle cx="${cx}" cy="${cy}" r="${(radius * 0.26).toFixed(1)}" class="m-fill-tint m-ink" stroke-width="1.4" />
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${(cy - radius * 0.72).toFixed(1)}" class="m-ink" stroke-width="1" />
      <circle cx="${cx}" cy="${(cy - radius * 0.72).toFixed(1)}" r="6" class="${dotClass}" />
    </g>
    <text class="m-label" x="${cx}" y="${cy + radius + 44}" text-anchor="middle">${label}</text>`;

  return `
  <svg viewBox="0 0 580 340" xmlns="http://www.w3.org/2000/svg">
    <line x1="24" y1="160" x2="556" y2="160" class="m-dash" />
    <line x1="${driverCx}" y1="${cy}" x2="${drivenCx.toFixed(1)}" y2="${cy}" class="m-dash" />
    ${gear(driverCx, driverRadius, DRIVER_TEETH, driverDeg, 'm-energy-fill', 'Driver · 20 teeth')}
    ${gear(drivenCx, drivenRadius, drivenTeeth, drivenDeg, 'm-osc-fill', `Driven · ${drivenTeeth} teeth`)}
  </svg>`;
}

function renderGears(): void {
  gearFigure.innerHTML = gearDrawing();
  const pair = gearPair(DRIVER_TEETH, gearState.drivenTeeth, gearState.driverRevolutions);
  const driverTurns = gearState.driverRevolutions;
  const drivenTurns = pair.drivenRevolutions;
  setText(document, 'gear-driver-turns', driverTurns.toFixed(1));
  setText(document, 'gear-driven-turns', Math.abs(drivenTurns).toFixed(2));
  document
    .querySelector<HTMLElement>('[data-testid="gear-driven-turns"]')
    ?.setAttribute('data-driven-turns', String(drivenTurns));
  setText(document, 'gear-direction', driverTurns === 0 ? 'Not moving' : 'Opposite to the driver');
  const status = el<HTMLParagraphElement>('#gear-status');
  if (driverTurns === 0) {
    status.textContent = 'Turn the driver to see the second gear move.';
  } else if (gearState.drivenTeeth === DRIVER_TEETH) {
    status.textContent = 'Match the teeth and the gears turn one to one, in opposite directions.';
  } else if (gearState.drivenTeeth < DRIVER_TEETH) {
    status.textContent = `Half the teeth, twice the turns: ${driverTurns.toFixed(1)} turn of the driver gives ${Math.abs(drivenTurns).toFixed(2)} turns of the driven gear.`;
  } else {
    status.textContent = `Twice the teeth, half the turns: ${driverTurns.toFixed(1)} turn of the driver gives ${Math.abs(drivenTurns).toFixed(2)} turns of the driven gear.`;
  }
  for (const button of gearButtons) {
    const active = Number(button.dataset.teeth) === gearState.drivenTeeth;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }
}

for (const button of gearButtons) {
  button.addEventListener('click', () => {
    gearState.drivenTeeth = Number(button.dataset.teeth);
    renderGears();
  });
}
gearTurn.addEventListener('click', () => {
  gearState.driverRevolutions += 1;
  renderGears();
});
gearReset.addEventListener('click', () => {
  gearState.driverRevolutions = 0;
  renderGears();
});
renderGears();

/* =========================================================================
   Room 04 — escapement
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
  const wheelCx = 152;
  const wheelCy = 178;
  const wheelR = 66;
  const balanceCx = 394;
  const balanceCy = 178;
  const balanceR = 88;
  const leverCx = 266;
  const leverCy = 138;
  const balanceDeg = snap.amplitude * 34 * Math.sin(snap.phase);
  const leverDeg = snap.catchEngaged ? (snap.side === 'A' ? -9 : 9) : 0;

  return `
  <svg viewBox="0 0 580 360" xmlns="http://www.w3.org/2000/svg">
    <g transform="${rotateAttr(wheelAngle, wheelCx, wheelCy)}">
      <path d="${gearPath({ cx: wheelCx, cy: wheelCy, teeth: 15, radius: wheelR, toothDepth: 17, toothWidth: 0.18 })}" class="m-ink" stroke-width="2.2" fill="var(--gallery)" />
      <circle cx="${wheelCx}" cy="${wheelCy}" r="14" class="m-fill-tint m-ink" stroke-width="1.2" />
      <line x1="${wheelCx}" y1="${wheelCy}" x2="${wheelCx}" y2="${wheelCy - 44}" class="m-impulse" stroke-width="2.4" />
      <circle cx="${wheelCx}" cy="${wheelCy}" r="4" class="m-impulse-fill" />
    </g>
    <g transform="${rotateAttr(leverDeg, leverCx, leverCy)}" opacity="${snap.catchEngaged ? 1 : 0.18}">
      <path class="m-ink" stroke-width="2.4" fill="none" d="M${leverCx} ${leverCy} L206 132 L188 124 M${leverCx} ${leverCy} L206 154 L188 168" />
      <rect x="174" y="118" width="16" height="10" class="m-impulse-fill" transform="rotate(24 182 123)" />
      <rect x="174" y="164" width="16" height="10" class="m-impulse-fill" transform="rotate(-24 182 169)" />
      <path class="m-ink" stroke-width="2.4" fill="none" d="M${leverCx} ${leverCy} L${leverCx + 50} ${leverCy - 7} M${leverCx} ${leverCy} L${leverCx + 52} ${leverCy + 7}" />
      <circle cx="${leverCx}" cy="${leverCy}" r="6" class="m-fill-ink" />
    </g>
    <g transform="${rotateAttr(balanceDeg, balanceCx, balanceCy)}">
      <circle cx="${balanceCx}" cy="${balanceCy}" r="${balanceR}" class="m-osc" stroke-width="4" />
      <circle cx="${balanceCx}" cy="${balanceCy}" r="${balanceR - 10}" class="m-osc" stroke-width="1.3" />
      <line x1="${balanceCx - 54}" y1="${balanceCy - 54}" x2="${balanceCx + 54}" y2="${balanceCy + 54}" class="m-osc" stroke-width="1.6" />
      <line x1="${balanceCx + 54}" y1="${balanceCy - 54}" x2="${balanceCx - 54}" y2="${balanceCy + 54}" class="m-osc" stroke-width="1.6" />
      <path d="${spiralPath(balanceCx, balanceCy, 4.2, 9, 48, snap.phase * 0.05)}" class="m-osc" stroke-width="1.4" />
      <circle cx="${balanceCx}" cy="${balanceCy}" r="6" class="m-fill-ink" />
      <circle cx="${balanceCx}" cy="${balanceCy - 20}" r="5" class="m-impulse-fill" />
    </g>
    <text class="m-label" x="${wheelCx}" y="${wheelCy + 112}" text-anchor="middle">Escape wheel · 15 teeth</text>
    <text class="m-label" x="${leverCx + 2}" y="${leverCy - 42}" text-anchor="middle">Pallet fork</text>
    <text class="m-label" x="${balanceCx}" y="${balanceCy + 118}" text-anchor="middle">Balance wheel + hairspring</text>
  </svg>`;
}

function escStateText(): string {
  const snap = escapement.snapshot();
  if (!snap.catchEngaged) {
    if (snap.budget <= 0) {
      return 'No catch and no energy left. It spun itself out in about a second, which is what the escapement prevents.';
    }
    return 'No catch fitted: the wheel spins freely and the stored energy is running out.';
  }
  if (!escRunning) {
    return snap.beats === 0
      ? 'Stopped. Press “Run the tick” to let the balance swing.'
      : `Paused after ${snap.beats} beat${snap.beats === 1 ? '' : 's'} · ${snap.beats * 12}° of escape wheel.`;
  }
  if (snap.budget <= 0) {
    return 'The spring is empty. Reset to fill it again.';
  }
  if (!snap.impulse && snap.amplitude < escapement.engagementThreshold) {
    return 'The swings have faded with nothing pushing them. When the balance stops, the ticking stops with it.';
  }
  return `Ticking: 2.5 swings a second, five beats every second. ${snap.beats} beats so far.`;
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
  el<HTMLParagraphElement>('#esc-state').textContent = escStateText();
  escToggle.textContent = escRunning ? 'Pause' : 'Run the tick';
}

function setEscRunning(next: boolean): void {
  escRunning = next;
  renderEscapement();
}

escToggle.addEventListener('click', () => {
  if (!escRunning) {
    if (escapement.amplitude < escapement.engagementThreshold) escapement.nudge();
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
    if (escRunning && escapement.amplitude < escapement.engagementThreshold) escapement.nudge();
  }
  renderEscapement();
});

startLoop((dt) => {
  if (!escRunning) return;
  escapement.advance(dt);
  if (escapement.budget <= 0 && escapement.catchEngaged) escRunning = false;
  renderEscapement();
});
renderEscapement();
