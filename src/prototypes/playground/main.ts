import './playground.css';
import { EscapementModel, WindingModel, gearPair } from '../shared/model';
import { gearPath, spiralPath } from '../shared/svg';
import { attachRotaryDrag, percent, rotateAttr, setText, startLoop } from '../shared/ui';

function el<T extends HTMLElement>(selector: string): T {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Missing element: ${selector}`);
  return node;
}

/* =========================================================================
   Scene 01 — stopped watch
   ========================================================================= */

const watchFigure = el<HTMLDivElement>('#watch-figure');
const revealToggle = el<HTMLButtonElement>('#reveal-toggle');
const revealStatus = el<HTMLParagraphElement>('#reveal-status');

function watchDial(): string {
  const dots = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    const r = i % 3 === 0 ? 132 : 138;
    return `<circle cx="${(200 + Math.sin(a) * r).toFixed(1)}" cy="${(200 - Math.cos(a) * r).toFixed(1)}" r="${i % 3 === 0 ? 5 : 3}" class="${i % 3 === 0 ? 'p-fill-ink' : 'p-fill-blue'}" />`;
  }).join('');
  return `
  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <circle cx="204" cy="206" r="182" class="p-fill-ink" />
    <circle cx="200" cy="200" r="182" class="p-fill-yellow p-stroke" stroke-width="4" />
    <circle cx="200" cy="200" r="166" class="p-fill-cream p-stroke" stroke-width="3" />
    <rect x="374" y="186" width="20" height="28" rx="4" class="p-fill-red p-stroke" stroke-width="3" />
    <rect x="392" y="176" width="10" height="48" rx="3" class="p-fill-red p-stroke" stroke-width="3" />
    ${dots}
    <circle cx="200" cy="288" r="42" class="p-fill-yellow p-stroke" stroke-width="3" />
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      return `<line x1="${(200 + Math.sin(a) * 32).toFixed(1)}" y1="${(288 - Math.cos(a) * 32).toFixed(1)}" x2="${(200 + Math.sin(a) * 40).toFixed(1)}" y2="${(288 - Math.cos(a) * 40).toFixed(1)}" class="p-stroke" stroke-width="${i % 3 === 0 ? 3 : 1.6}" />`;
    }).join('')}
    <g transform="${rotateAttr(304, 200, 200)}">
      <line x1="200" y1="200" x2="200" y2="98" class="p-stroke" stroke-width="11" />
    </g>
    <g transform="${rotateAttr(48, 200, 200)}">
      <line x1="200" y1="200" x2="200" y2="64" class="p-stroke" stroke-width="5" />
    </g>
    <g transform="${rotateAttr(222, 200, 288)}">
      <line x1="200" y1="288" x2="200" y2="256" class="p-stroke" stroke-width="3.5" />
    </g>
    <circle cx="200" cy="200" r="8" class="p-fill-red p-stroke" stroke-width="3" />
    <circle cx="200" cy="288" r="4" class="p-fill-ink" />
  </svg>`;
}

function insideDrawing(): string {
  const gear = (
    cx: number,
    cy: number,
    r: number,
    count: number,
    fill: string,
    dotFill: string,
    phase: number,
  ) => `
    <g transform="${rotateAttr(phase, cx, cy)}">
      <path d="${gearPath({ cx, cy, teeth: count, radius: r, toothDepth: r * 0.16 })}" class="${fill} p-stroke" stroke-width="3" />
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.25).toFixed(1)}" class="p-fill-cream p-stroke" stroke-width="2.4" />
      <circle cx="${cx}" cy="${cy - r * 0.6}" r="5" class="${dotFill} p-dot" />
    </g>`;
  return `
  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <circle cx="200" cy="200" r="182" class="p-fill-ink" />
    <circle cx="200" cy="200" r="182" class="p-fill-cream p-stroke" stroke-width="4" />
    <!-- barrel -->
    <circle cx="272" cy="138" r="64" class="p-fill-yellow p-stroke" stroke-width="3" />
    <path d="${spiralPath(272, 138, 3.2, 12, 52, 0.4, 140)}" class="p-stroke" stroke-width="3" />
    <circle cx="272" cy="138" r="14" class="p-fill-red p-stroke" stroke-width="2.6" />
    <!-- train -->
    ${gear(210, 262, 38, 16, 'p-fill-teal', 'p-fill-cream', 12)}
    ${gear(294, 276, 28, 13, 'p-fill-blue', 'p-fill-cream', 22)}
    ${gear(162, 300, 24, 12, 'p-fill-red', 'p-fill-cream', 6)}
    <!-- balance -->
    <g>
      <circle cx="116" cy="156" r="68" class="p-fill-blue p-stroke" stroke-width="3" />
      <circle cx="116" cy="156" r="52" class="p-fill-cream p-stroke" stroke-width="2.4" />
      <path d="${spiralPath(116, 156, 3.4, 8, 40, 0.2, 140)}" class="p-stroke" stroke-width="2.6" />
      <circle cx="116" cy="156" r="9" class="p-fill-yellow p-stroke" stroke-width="2.6" />
    </g>
    <text class="p-label" x="116" y="246" text-anchor="middle">balance</text>
    <text class="p-label" x="272" y="70" text-anchor="middle">barrel + spring</text>
    <text class="p-label" x="318" y="322" text-anchor="middle">gears</text>
  </svg>`;
}

let showingInside = false;
function renderWatch(): void {
  watchFigure.innerHTML = showingInside ? insideDrawing() : watchDial();
  revealToggle.textContent = showingInside ? 'Okay, close it' : 'Show me inside';
  revealToggle.setAttribute('aria-pressed', String(showingInside));
  revealStatus.textContent = showingInside
    ? 'There it is. Spring in the barrel at the top right. Balance wheel on the left. Gears in between. Nothing is moving yet.'
    : 'The watch is closed for now.';
}
revealToggle.addEventListener('click', () => {
  showingInside = !showingInside;
  renderWatch();
});
renderWatch();

/* =========================================================================
   Scene 02 — winding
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
  const rEnd = 92 - b * 28;
  const rStart = 18 + b * 4;
  const phase = 0.4 + crownAngle * 0.014;
  return `
  <svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg">
    <circle cx="222" cy="170" r="132" class="p-fill-yellow p-stroke" stroke-width="4" />
    <circle cx="222" cy="170" r="120" class="p-fill-cream p-stroke" stroke-width="3" />
    ${Array.from({ length: 44 }, (_, i) => {
      const a = (i / 44) * Math.PI * 2;
      return `<line x1="${(222 + Math.cos(a) * 132).toFixed(1)}" y1="${(170 + Math.sin(a) * 132).toFixed(1)}" x2="${(222 + Math.cos(a) * 142).toFixed(1)}" y2="${(170 + Math.sin(a) * 142).toFixed(1)}" class="p-stroke" stroke-width="3.4" />`;
    }).join('')}
    <path d="${spiralPath(222, 170, turns, rStart, rEnd, phase, 200)}" class="p-stroke" stroke-width="4.4" stroke="#ef4c36" />
    <circle cx="222" cy="170" r="19" class="p-fill-blue p-stroke" stroke-width="3.4" />
    <circle cx="222" cy="170" r="6" class="p-fill-cream p-stroke" stroke-width="2.2" />
    <rect x="376" y="160" width="122" height="20" rx="6" class="p-fill-cream p-stroke" stroke-width="3.4" />
    <g transform="${rotateAttr(crownAngle, 514, 170)}">
      <circle cx="514" cy="170" r="27" class="p-fill-red p-stroke" stroke-width="3.4" />
      ${Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return `<line x1="${(514 + Math.cos(a) * 27).toFixed(1)}" y1="${(170 + Math.sin(a) * 27).toFixed(1)}" x2="${(514 + Math.cos(a) * 36).toFixed(1)}" y2="${(170 + Math.sin(a) * 36).toFixed(1)}" class="p-stroke" stroke-width="3.4" />`;
      }).join('')}
    </g>
    <circle cx="400" cy="124" r="27" class="p-fill-teal p-stroke" stroke-width="3.2" />
    <path class="p-stroke" stroke-width="3.2" d="M386 104 l14 14 l-12 6" />
    <text class="p-label" x="222" y="26" text-anchor="middle">barrel + spring</text>
    <text class="p-label" x="514" y="232" text-anchor="middle">crown</text>
    <text class="p-label" x="400" y="86" text-anchor="middle">click</text>
    <text class="p-label" x="280" y="310" text-anchor="middle">winding stem</text>
  </svg>`;
}

function renderWinding(): void {
  barrelFigure.innerHTML = barrelDrawing();
  const b = winding.budget;
  setText(document, 'wind-energy', percent(b));
  windCrown.setAttribute('aria-valuenow', String(Math.round(b * 100)));
  const knob = windCrown.querySelector<SVGGElement>('.crown__knob');
  knob?.setAttribute('transform', `rotate(${crownAngle.toFixed(1)} 32 32)`);
  el<HTMLDivElement>('#wind-meter').style.width = `${Math.round(b * 100)}%`;
  const status = el<HTMLParagraphElement>('#wind-status');
  if (b <= 0) {
    status.textContent = 'The spring is loose and floppy. Nothing stored yet.';
  } else if (b < 0.25) {
    status.textContent = 'It’s winding! The spring is curling up inside the barrel.';
  } else if (b < 0.99) {
    status.textContent = 'Nice. Energy is going in. The click stops it from slipping back out.';
  } else {
    status.textContent =
      'Fully wound! In a real watch, that spring would keep it ticking for a day or two.';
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
   Scene 03 — gears
   ========================================================================= */

const gearFigure = el<HTMLDivElement>('#gear-figure');
const gearTurn = el<HTMLButtonElement>('#gear-turn');
const gearReset = el<HTMLButtonElement>('#gear-reset');
const gearButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.chip'));
const DRIVER_TEETH = 20;
const gearState = { driverRevolutions: 0, drivenTeeth: 40 };

function gearDrawing(): string {
  const drivenTeeth = gearState.drivenTeeth;
  const driverRadius = 60;
  const drivenRadius = (drivenTeeth / DRIVER_TEETH) * driverRadius;
  const driverCx = 112;
  const drivenCx = driverCx + 0.9 * (driverRadius + drivenRadius);
  const cy = 158;
  const pair = gearPair(DRIVER_TEETH, drivenTeeth, gearState.driverRevolutions);
  const driverDeg = gearState.driverRevolutions * 360;
  const drivenDeg = pair.drivenRevolutions * 360;

  const gear = (
    cx: number,
    radius: number,
    teeth: number,
    deg: number,
    fill: string,
    phase: number,
  ) => `
    <g transform="${rotateAttr(deg, cx, cy)}">
      <path d="${gearPath({ cx, cy, teeth, radius, toothDepth: radius * 0.15, phase })}" class="${fill} p-stroke" stroke-width="3.4" />
      <circle cx="${cx}" cy="${cy}" r="${(radius * 0.26).toFixed(1)}" class="p-fill-cream p-stroke" stroke-width="2.6" />
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${(cy - radius * 0.7).toFixed(1)}" class="p-stroke" stroke-width="2.4" />
      <circle cx="${cx}" cy="${(cy - radius * 0.7).toFixed(1)}" r="7" class="p-fill-cream p-dot" />
    </g>
    <text class="p-label" x="${cx}" y="${cy + radius + 40}" text-anchor="middle">${teeth} teeth</text>`;

  return `
  <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="${cy}" x2="580" y2="${cy}" class="p-stroke" stroke-width="2" stroke-dasharray="4 8" />
    ${gear(driverCx, driverRadius, DRIVER_TEETH, driverDeg, 'p-fill-red', 0)}
    ${gear(drivenCx, drivenRadius, drivenTeeth, drivenDeg, 'p-fill-teal', 0.2)}
    <text class="p-label" x="${driverCx}" y="26" text-anchor="middle">driver</text>
    <text class="p-label" x="${drivenCx}" y="26" text-anchor="middle">driven</text>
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
  setText(document, 'gear-direction', driverTurns === 0 ? 'Not moving' : 'Opposite direction!');
  const status = el<HTMLParagraphElement>('#gear-status');
  if (driverTurns === 0) {
    status.textContent = 'Turn the driver and watch the second gear.';
  } else if (gearState.drivenTeeth === DRIVER_TEETH) {
    status.textContent =
      'Same number of teeth: one turn in, one turn out, but spinning the other way.';
  } else if (gearState.drivenTeeth < DRIVER_TEETH) {
    status.textContent = `Fewer teeth means more turns: ${driverTurns.toFixed(1)} turn in gives ${Math.abs(drivenTurns).toFixed(2)} turns out.`;
  } else {
    status.textContent = `More teeth means fewer turns: ${driverTurns.toFixed(1)} turn in gives ${Math.abs(drivenTurns).toFixed(2)} turns out.`;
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
   Scene 04 — catch and rhythm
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
  const wheelCx = 146;
  const wheelCy = 170;
  const wheelR = 62;
  const balanceCx = 372;
  const balanceCy = 170;
  const balanceR = 80;
  const leverCx = 250;
  const leverCy = 132;
  const balanceDeg = snap.amplitude * 34 * Math.sin(snap.phase);
  const leverDeg = snap.catchEngaged ? (snap.side === 'A' ? -10 : 10) : 0;

  return `
  <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg">
    <g transform="${rotateAttr(wheelAngle, wheelCx, wheelCy)}">
      <path d="${gearPath({ cx: wheelCx, cy: wheelCy, teeth: 15, radius: wheelR, toothDepth: 16, toothWidth: 0.18 })}" class="p-fill-yellow p-stroke" stroke-width="3.4" />
      <circle cx="${wheelCx}" cy="${wheelCy}" r="14" class="p-fill-cream p-stroke" stroke-width="2.6" />
      <circle cx="${wheelCx}" cy="${wheelCy}" r="4.5" class="p-fill-ink" />
      <circle cx="${wheelCx}" cy="${wheelCy - 40}" r="6" class="p-fill-red p-dot" />
    </g>
    <text class="p-label" x="${wheelCx}" y="${wheelCy + 104}" text-anchor="middle">escape wheel</text>

    <g transform="${rotateAttr(leverDeg, leverCx, leverCy)}" opacity="${snap.catchEngaged ? 1 : 0.15}">
      <path class="p-stroke" stroke-width="7" d="M${leverCx} ${leverCy} L198 124 L180 116 M${leverCx} ${leverCy} L198 146 L180 158" />
      <rect x="164" y="110" width="20" height="12" rx="3" class="p-fill-red p-stroke" stroke-width="2.4" transform="rotate(24 174 116)" />
      <rect x="164" y="154" width="20" height="12" rx="3" class="p-fill-red p-stroke" stroke-width="2.4" transform="rotate(-24 174 160)" />
      <path class="p-stroke" stroke-width="7" d="M${leverCx} ${leverCy} L${leverCx + 48} ${leverCy - 8} M${leverCx} ${leverCy} L${leverCx + 48} ${leverCy + 8}" />
      <circle cx="${leverCx}" cy="${leverCy}" r="7" class="p-fill-teal p-stroke" stroke-width="2.6" />
    </g>
    <text class="p-label" x="${leverCx + 2}" y="${leverCy - 38}" text-anchor="middle">the catch</text>

    <g transform="${rotateAttr(balanceDeg, balanceCx, balanceCy)}">
      <circle cx="${balanceCx}" cy="${balanceCy}" r="${balanceR}" class="p-fill-blue p-stroke" stroke-width="3.4" />
      <circle cx="${balanceCx}" cy="${balanceCy}" r="${balanceR - 16}" class="p-fill-cream p-stroke" stroke-width="2.6" />
      <line x1="${balanceCx - 46}" y1="${balanceCy - 46}" x2="${balanceCx + 46}" y2="${balanceCy + 46}" class="p-stroke" stroke-width="3" />
      <line x1="${balanceCx + 46}" y1="${balanceCy - 46}" x2="${balanceCx - 46}" y2="${balanceCy + 46}" class="p-stroke" stroke-width="3" />
      <path d="${spiralPath(balanceCx, balanceCy, 4, 9, 42, snap.phase * 0.05, 160)}" class="p-stroke" stroke-width="2.8" stroke="#ef4c36" />
      <circle cx="${balanceCx}" cy="${balanceCy}" r="8" class="p-fill-yellow p-stroke" stroke-width="2.6" />
      <circle cx="${balanceCx}" cy="${balanceCy - 20}" r="5" class="p-fill-red p-dot" />
    </g>
    <text class="p-label" x="${balanceCx}" y="${balanceCy + 110}" text-anchor="middle">balance wheel</text>
  </svg>`;
}

function escStateText(): string {
  const snap = escapement.snapshot();
  if (!snap.catchEngaged) {
    if (snap.budget <= 0) {
      return 'No catch and no energy. It spun itself out in about a second. That’s why the watch needs the catch.';
    }
    return 'Catch removed: the wheel is spinning freely and the energy is draining away.';
  }
  if (!escRunning) {
    return snap.beats === 0
      ? 'Stopped. Hit “Run the tick” and watch the balance swing.'
      : `Paused after ${snap.beats} beat${snap.beats === 1 ? '' : 's'}. The wheel has turned ${snap.beats * 12}°.`;
  }
  if (snap.budget <= 0) {
    return 'The spring is empty. Hit Reset to fill it up again.';
  }
  if (!snap.impulse && snap.amplitude < escapement.engagementThreshold) {
    return 'The balance stopped swinging because nothing is pushing it. So the ticking stopped too.';
  }
  return `Tick, tick, tick: 2.5 swings a second means five beats every second. ${snap.beats} beats so far.`;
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

escToggle.addEventListener('click', () => {
  if (!escRunning) {
    if (escapement.amplitude < escapement.engagementThreshold) escapement.nudge();
    escRunning = true;
  } else {
    escRunning = false;
  }
  renderEscapement();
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
