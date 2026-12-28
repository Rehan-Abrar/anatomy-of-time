import { gsap } from 'gsap';
import { WatchEngine } from '../simulation/engine';
import { MODEL } from '../simulation/engine';
import {
  BALANCE_CENTRE,
  CATCH_CENTRES,
  WATCH_LAYOUT,
  WINDING_CROWN_CENTRE,
  balanceSceneMarkup,
  catchSceneMarkup,
  experimentSceneMarkup,
  heroWatchMarkup,
  watchSceneMarkup,
  windingSceneMarkup,
} from '../illustrations/scenes';
import { spiralPath } from '../illustrations/geometry/gearGeometry';
import { initSpatial } from './spatial';
import { sound, type Whirr } from './audio';
import { compareLabMarkup } from './compareScene';
import {
  GEAR_DRIVER_CENTRE,
  compoundSceneMarkup,
  gearPlaygroundMarkup,
  shaftSideViewMarkup,
  trainSceneMarkup,
} from '../illustrations/scenes/gears';
import {
  FINALE_LAYOUT,
  WORKSHOP_LAYOUT,
  WORKSHOP_WEIGHT_RADIUS,
  finaleSceneMarkup,
  workshopSceneMarkup,
} from '../illustrations/scenes/w07';
import {
  SCENARIO_ORDER,
  WIND_DEGREES_FULL,
  WIND_TURN_FRACTION,
  WORKSHOP_INERTIA,
  WorkshopSession,
  balanceMoving,
  describeDrift,
  relativeFrequencyError,
  RHYTHM_TOLERANCE,
  type ScenarioId,
} from '../simulation/workshop';
import {
  referenceBalanceMarkup,
  springPairMarkup,
} from '../illustrations/scenes/w06';

function q<T extends Element>(selector: string): T {
  const el = document.querySelector(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el as T;
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ------------------------------------------------------------------ state

const engine = new WatchEngine();
let sandbox = new WatchEngine();
let watchActive = false;
let speed = 1;
let catchSteps = 0;

let sandboxRunning = false;

let crownDragAngle = 0;
let crownDragging = false;

let balanceDragging = false;
let balanceDragAngle = 0;
let balanceDragLast = 0;

let lastBeatSerial = 0;

// ------------------------------------------------------------------ hero interaction state
let heroOpen = false;
let heroTiltX = 0;
let heroTiltY = 0;

// ------------------------------------------------------------------ catch step-through state
let catchSequenceTimers: number[] = [];

// Inject illustrations before selecting their inner elements.
q('#hero-art').innerHTML = heroWatchMarkup();
q('#winding-art').innerHTML = windingSceneMarkup();
q('#lab-art').innerHTML = compareLabMarkup();
q('#catch-art').innerHTML = catchSceneMarkup();
q('#balance-art').innerHTML = balanceSceneMarkup();
q('#watch-art').innerHTML = watchSceneMarkup();
q('#exp-art').innerHTML = experimentSceneMarkup();
q('#gear-art').innerHTML = gearPlaygroundMarkup(10, 0);
q('#gear-compound-art').innerHTML = compoundSceneMarkup();
q('#compound-shaft-art').innerHTML = shaftSideViewMarkup();
q('#train-art').innerHTML = trainSceneMarkup();
q('#workshop-art').innerHTML = workshopSceneMarkup();
q('#finale-art').innerHTML = finaleSceneMarkup();
q('#rhythm-ref-art').innerHTML = referenceBalanceMarkup();
q('#springpair-art').innerHTML = springPairMarkup();

// ------------------------------------------------------------------ audio

const soundToggle = q<HTMLButtonElement>('#sound-toggle');

function paintSoundToggle(): void {
  soundToggle.setAttribute('aria-pressed', String(sound.enabled));
  const label = soundToggle.querySelector('.sound-toggle__label');
  if (label) label.textContent = sound.enabled ? 'Sound on' : 'Sound off';
}

soundToggle.addEventListener('click', async () => {
  sound.setEnabled(!sound.enabled);
  paintSoundToggle();
});
paintSoundToggle();

// Browser autoplay rules: audio can only start after a real gesture.
const unlockAudio = (): void => {
  if (sound.enabled) void sound.unlock();
};
window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
window.addEventListener('keydown', unlockAudio, { capture: true });

// ------------------------------------------------------------------ elements

const hero = {
  wrap: q<HTMLDivElement>('#hero-watch-wrap'),
  svg: q<SVGSVGElement>('#hero-watch'),
  open: q<HTMLButtonElement>('#hero-open'),
  wind: q<HTMLButtonElement>('#hero-wind'),
  energy: q<HTMLSpanElement>('#hero-energy'),
  caption: q<HTMLParagraphElement>('#hero-caption'),
  hint: q<HTMLParagraphElement>('#hero-hint'),
  arc: q<SVGPathElement>('#hero-energy-arc'),
  spring: q<SVGPathElement>('#hero-spring'),
  crown: q<SVGGElement>('#hero-crown'),
  hour: q<SVGGElement>('#hero-hour'),
  minute: q<SVGGElement>('#hero-minute'),
  seconds: q<SVGGElement>('#hero-seconds'),
  hairspring: q<SVGPathElement>('#hero-hairspring'),
};

const winding = {
  spring: q<SVGPathElement>('#winding-spring'),
  ratchet: q<SVGGElement>('#winding-ratchet'),
  click: q<SVGGElement>('#winding-click'),
  crown: q<SVGGElement>('#winding-crown'),
  orbit: q<SVGGElement>('#crown-orbit'),
  percent: q<HTMLSpanElement>('#winding-percent'),
  fill: q<HTMLSpanElement>('#winding-fill'),
  gauge: q<HTMLDivElement>('#winding-gauge'),
  status: q<HTMLParagraphElement>('#winding-status'),
  turn: q<HTMLButtonElement>('#wind-turn'),
  empty: q<HTMLButtonElement>('#wind-empty'),
};

const catchUI = {
  wheel: q<SVGGElement>('#catch-wheel'),
  fork: q<SVGGElement>('#catch-fork'),
  lever: q<SVGGElement>('#catch-lever'),
  steps: q<HTMLParagraphElement>('#catch-steps'),
  status: q<HTMLParagraphElement>('#catch-status'),
  lift: q<HTMLButtonElement>('#catch-lift'),
  wind: q<HTMLButtonElement>('#catch-wind'),
  svg: q<SVGSVGElement>('.hw--catch'),
  entry: q<SVGGElement>('#pallet-entry'),
  exit: q<SVGGElement>('#pallet-exit'),
  prev: q<HTMLButtonElement>('#esc-prev'),
  next: q<HTMLButtonElement>('#esc-next'),
  play: q<HTMLButtonElement>('#esc-play'),
};

const wild = {
  lab: q<HTMLDivElement>('#wild-lab'),
  wheel: q<SVGGElement>('#lab-wild-wheel'),
  spring: q<SVGPathElement>('#lab-wild-spring'),
  ring: q<SVGCircleElement>('#lab-wild-ring'),
  percent: q<HTMLSpanElement>('#wild-percent'),
  fill: q<HTMLSpanElement>('#wild-fill'),
  gauge: q<HTMLDivElement>('#wild-gauge'),
  status: q<HTMLParagraphElement>('#wild-status'),
  conclusion: q<HTMLParagraphElement>('#wild-result'),
  release: q<HTMLButtonElement>('#lab-release'),
  reset: q<HTMLButtonElement>('#lab-reset'),
  skip: q<HTMLButtonElement>('#lab-skip'),
};

const compareUI = {
  regulatedPercent: q<HTMLSpanElement>('#cmp-regulated-percent'),
  regulatedFill: q<HTMLSpanElement>('#cmp-regulated-fill'),
  regulatedGauge: q<HTMLDivElement>('#cmp-regulated-gauge'),
  regulatedNote: q<HTMLParagraphElement>('#cmp-regulated-note'),
  ring: q<SVGCircleElement>('#lab-reg-ring'),
  escape: q<SVGGElement>('#lab-reg-escape'),
  balance: q<SVGGElement>('#lab-reg-balance'),
  hairspring: q<SVGPathElement>('#lab-hairspring'),
  status: q<HTMLParagraphElement>('#cmp-status'),
};

const rhythmRef = {
  rotor: q<SVGGElement>('#ref-balance'),
  spring: q<SVGPathElement>('#ref-spring'),
  note: q<HTMLParagraphElement>('#rhythm-ref-note'),
  weightA: q<SVGGElement>('#balance-weight-a'),
  weightB: q<SVGGElement>('#balance-weight-b'),
};

const springPair = {
  mainspring: q<SVGPathElement>('#pair-mainspring'),
  balance: q<SVGGElement>('#pair-balance'),
  hairspring: q<SVGPathElement>('#pair-hairspring'),
};

const expTrace = {
  line: q<SVGPolylineElement>('#exp-trace-line'),
  key: q<HTMLParagraphElement>('#exp-trace-key'),
  push: q<SVGGElement>('#exp-push'),
};

const beatChain = {
  pips: Array.from(document.querySelectorAll<HTMLElement>('#chain-pips i')),
  secondsFill: q<HTMLSpanElement>('#chain-seconds-fill'),
  minutesFill: q<HTMLSpanElement>('#chain-minutes-fill'),
};

const gearPredict = {
  block: q<HTMLDivElement>('#gear-predict'),
  same: q<HTMLButtonElement>('#predict-same'),
  opposite: q<HTMLButtonElement>('#predict-opposite'),
  note: q<HTMLParagraphElement>('#gear-predict-note'),
  fullTurn: q<HTMLButtonElement>('#gear-full-turn'),
  shaftWheelDot: q<SVGCircleElement>('#shaft-wheel-dot'),
  shaftPinionDot: q<SVGCircleElement>('#shaft-pinion-dot'),
};

const watchStep = {
  one: q<HTMLButtonElement>('#watch-step'),
  five: q<HTMLButtonElement>('#watch-step5'),
};

const rhythm = {
  rotor: q<SVGGElement>('#balance-rotor'),
  escape: q<SVGGElement>('#balance-escape'),
  hit: q<SVGCircleElement>('#balance-hit'),
  beats: q<HTMLParagraphElement>('#balance-beats'),
  rate: q<HTMLParagraphElement>('#balance-rate'),
  status: q<HTMLParagraphElement>('#balance-status'),
  start: q<HTMLButtonElement>('#balance-start'),
  pause: q<HTMLButtonElement>('#balance-pause'),
  wind: q<HTMLButtonElement>('#balance-wind'),
};

const watchUI = {
  svg: q<SVGSVGElement>('.hw--watch'),
  stage: q<HTMLDivElement>('#watch-stage'),
  note: q<HTMLParagraphElement>('#watch-view-note'),
  bridges: q<HTMLButtonElement>('#toggle-bridges'),
  bridgeLayer: q<SVGGElement>('#watch-bridges'),
  fork: q<SVGGElement>('#m-fork'),
  hairspring: q<SVGPathElement>('#watch-hairspring'),
  hour: q<SVGGElement>('#hand-hour'),
  minute: q<SVGGElement>('#hand-minute'),
  seconds: q<SVGGElement>('#hand-seconds'),
  barrel: q<SVGGElement>('#m-barrel'),
  centre: q<SVGGElement>('#m-centre'),
  third: q<SVGGElement>('#m-third'),
  fourth: q<SVGGElement>('#m-fourth'),
  escape: q<SVGGElement>('#m-escape'),
  balance: q<SVGGElement>('#m-balance'),
  spring: q<SVGPathElement>('#watch-spring'),
  beats: q<HTMLParagraphElement>('#watch-beats'),
  time: q<HTMLParagraphElement>('#watch-time'),
  energy: q<HTMLParagraphElement>('#watch-energy'),
  start: q<HTMLButtonElement>('#watch-start'),
  pause: q<HTMLButtonElement>('#watch-pause'),
  reset: q<HTMLButtonElement>('#watch-reset'),
  wind: q<HTMLButtonElement>('#watch-wind'),
  speedNormal: q<HTMLButtonElement>('#speed-normal'),
  speedSlow: q<HTMLButtonElement>('#speed-slow'),
  status: q<HTMLParagraphElement>('#watch-status'),
  reference: q<HTMLParagraphElement>('#watch-reference'),
};

const experiment = {
  rotor: q<SVGGElement>('#exp-balance'),
  stiffness: q<HTMLInputElement>('#exp-stiffness'),
  stiffnessOut: q<HTMLOutputElement>('#exp-stiffness-out'),
  inertia: q<HTMLInputElement>('#exp-inertia'),
  inertiaOut: q<HTMLOutputElement>('#exp-inertia-out'),
  impulse: q<HTMLButtonElement>('#exp-impulse'),
  start: q<HTMLButtonElement>('#exp-start'),
  restore: q<HTMLButtonElement>('#exp-restore'),
  wind: q<HTMLButtonElement>('#exp-wind'),
  frequency: q<HTMLParagraphElement>('#exp-frequency'),
  drift: q<HTMLParagraphElement>('#exp-drift'),
  amplitude: q<HTMLParagraphElement>('#exp-amplitude'),
  status: q<HTMLParagraphElement>('#exp-status'),
};

// Initial hairspring paths; runtime breathing is applied from oscillator displacement.
const balanceSpring = q<SVGPathElement>('#balance-spring');
const expSpring = q<SVGPathElement>('#exp-spring');
balanceSpring.setAttribute('d', spiralPath(0, 0, 7.2, 18, 132, 30));
expSpring.setAttribute('d', spiralPath(0, 0, 6.8, 16, 120, 30));
watchUI.hairspring.setAttribute('d', spiralPath(0, 0, 5.5, 12, 50, 20));
hero.hairspring.setAttribute('d', spiralPath(0, 0, 4.2, 8, 30, 20));


// ------------------------------------------------------------------ presentation helpers

/** Frame-rate independent exponential approach: fast, never snaps, stable at any dt. */
function chase(current: number, target: number, rate: number, dt: number = frameDt): number {
  const t = 1 - Math.exp(-dt * rate);
  const next = current + (target - current) * t;
  return Math.abs(target - next) < 0.001 ? target : next;
}

let frameDt = 1 / 60;

// ------------------------------------------------------------------ helpers

let lastSpringBudget = -1;
function updateSpringPath(
  path: SVGPathElement,
  budget: number,
  baseR: number,
  maxR: number,
  innerR: number,
): void {
  const turns = 4.2 + 2.4 * budget;
  const outer = baseR + maxR * budget;
  path.setAttribute('d', spiralPath(0, 0, turns, innerR, outer, 0, -budget * 0.9));
}

function setHeroOpen(open: boolean): void {
  if (open !== heroOpen) {
    if (open) sound.openCase();
    else sound.closeCase();
  }
  heroOpen = open;
  hero.wrap.classList.toggle('is-open', open);
  document.getElementById('hero-poke')?.classList.toggle('is-hidden', open);
  hero.open.setAttribute('aria-pressed', String(open));
  hero.open.textContent = open ? 'Close the case' : 'Open the watch';
  hero.caption.textContent = open
    ? 'Case open. The barrel at the top left stores the energy; the balance at the lower right keeps the beat.'
    : "Closed watch. The dial shows the time; the small dial at six o'clock counts seconds.";
  hero.hint.textContent = open
    ? 'Wind with the crown. The hands only move when the watch runs.'
    : 'Open the case to look inside, or turn the crown to wind the spring.';
}

hero.open.addEventListener('click', () => setHeroOpen(!heroOpen));
hero.wrap.addEventListener('click', () => setHeroOpen(!heroOpen));
hero.wrap.addEventListener('keydown', (evt) => {
  if (evt.key === 'Enter' || evt.key === ' ') {
    evt.preventDefault();
    setHeroOpen(!heroOpen);
  }
});
hero.wind.addEventListener('click', () => {
  if (engine.budget >= 1) return;
  engine.wind(0.12);
  sound.wind();
});

if (!reducedMotion) {
  hero.wrap.addEventListener('pointermove', (evt) => {
    if (evt.pointerType === 'touch') return;
    const rect = hero.wrap.getBoundingClientRect();
    const px = (evt.clientX - rect.left) / rect.width - 0.5;
    const py = (evt.clientY - rect.top) / rect.height - 0.5;
    heroTiltY = px * 9;
    heroTiltX = -py * 7;
  });
  hero.wrap.addEventListener('pointerleave', () => {
    heroTiltX = 0;
    heroTiltY = 0;
  });
}

function setTransform(el: Element, transform: string): void {
  if (el.getAttribute('transform') !== transform) {
    el.setAttribute('transform', transform);
  }
}

function setText(el: Element, text: string): void {
  if (el.textContent !== text) el.textContent = text;
}

function percentStr(value: number): string {
  return String(Math.round(value * 100));
}

function formatClock(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds));
  const h = Math.floor(total / 3600) % 24;
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}

function refreshEmptyHints(budget: number): void {
  const empty = budget < 0.01;
  catchUI.wind.classList.toggle('is-hidden', !empty);
  rhythm.wind.classList.toggle('is-hidden', !empty);
  experiment.wind.classList.toggle('is-hidden', !empty);
}

// ------------------------------------------------------------------ beat 1: winding

// Presentation state for the winding train: the mechanism follows the engine
// budget through a short, frame-rate independent settle, so a button turn
// sweeps the crown and ratchet instead of teleporting.
let windShown = 0;
let pawlKick = 0;
let lastRatchetTooth = 0;
let windWasFull = false;

function windBy(delta: number): void {
  if (delta <= 0 || engine.budget >= 1) return;
  engine.wind(delta);
  sound.wind();
}

function stepWindVisual(dt: number): void {
  const target = engine.budget;
  if (crownDragging) {
    windShown = target;
  } else {
    windShown = chase(windShown, target, 7.5, dt);
  }
  pawlKick = chase(pawlKick, 0, 16, dt);

  // A ratchet tooth passing the click: kick the pawl and sound one snap.
  const tooth = Math.floor((windShown * 720) / 12);
  if (tooth !== lastRatchetTooth) {
    if (tooth > lastRatchetTooth) {
      pawlKick = 1;
      sound.ratchet();
    }
    lastRatchetTooth = tooth;
  }
  const full = engine.budget >= 0.999;
  if (full && !windWasFull) sound.clunk();
  windWasFull = full;
}

const crownSvg = q<SVGSVGElement>('.hw--winding');
function svgPoint(evt: PointerEvent): { x: number; y: number } {
  const pt = crownSvg.createSVGPoint();
  pt.x = evt.clientX;
  pt.y = evt.clientY;
  const ctm = crownSvg.getScreenCTM();
  if (!ctm) return { x: 0, y: 0 };
  const p = pt.matrixTransform(ctm.inverse());
  return { x: p.x, y: p.y };
}

winding.orbit.addEventListener('pointerdown', (evt) => {
  crownDragging = true;
  winding.orbit.setPointerCapture(evt.pointerId);
  const p = svgPoint(evt);
  crownDragAngle = Math.atan2(p.y - WINDING_CROWN_CENTRE.y, p.x - WINDING_CROWN_CENTRE.x);
});

winding.orbit.addEventListener('pointermove', (evt) => {
  if (!crownDragging) return;
  const p = svgPoint(evt);
  const next = Math.atan2(p.y - WINDING_CROWN_CENTRE.y, p.x - WINDING_CROWN_CENTRE.x);
  let delta = next - crownDragAngle;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  crownDragAngle = next;
  // Two full turns of the crown fill the spring.
  const budgetDelta = delta / (Math.PI * 4);
  if (budgetDelta > 0) windBy(Math.min(budgetDelta, 0.12));
});

const endCrownDrag = (evt: PointerEvent): void => {
  crownDragging = false;
  try {
    winding.orbit.releasePointerCapture(evt.pointerId);
  } catch {
    /* pointer may already be released */
  }
};
winding.orbit.addEventListener('pointerup', endCrownDrag);
winding.orbit.addEventListener('pointercancel', endCrownDrag);

winding.orbit.addEventListener('keydown', (evt) => {
  if (evt.key === 'ArrowUp' || evt.key === 'ArrowRight' || evt.key === 'Enter' || evt.key === ' ') {
    evt.preventDefault();
    windBy(0.06);
  }
});

winding.turn.addEventListener('click', () => windBy(0.125));
winding.empty.addEventListener('click', () => {
  engine.emptySpring();
  watchActive = false;
  resetLab();
  updateWatchStatusFromState();
});

// ------------------------------------------------------------------ beat 2: release lab

/** Isolated teaching state for the side-by-side comparison. */
const compareEngine = new WatchEngine();
let compareRunning = false;
/** Both mechanisms start from this same charge. */
const LAB_CHARGE = 0.45;
let labReleased = false;
let labFinished = false;
let labElapsed = 0;
let labStartedAtSim = 0;
let labWhirr: Whirr | null = null;
let labSpinShown = 0;
let labRegEscapeShown = 0;
let labBalanceShown = 0;

function stopLabWhirr(): void {
  if (labWhirr) {
    labWhirr.stop();
    labWhirr = null;
  }
}

function resetLab(): void {
  stopLabWhirr();
  sandbox = new WatchEngine();
  sandbox.wind(LAB_CHARGE);
  sandbox.setCatchEngaged(true);
  sandboxRunning = false;
  labReleased = false;
  labFinished = false;
  labElapsed = 0;
  labSpinShown = 0;
  compareEngine.reset();
  compareEngine.wind(LAB_CHARGE);
  compareEngine.start();
  compareEngine.resume();
  compareRunning = false;
  wild.lab.classList.remove('is-spinning', 'is-spent');
  wild.conclusion.hidden = true;
  wild.conclusion.textContent = '';
  wild.status.textContent = 'Held back. Ready to release.';
  compareUI.regulatedNote.textContent = 'Held back. Ready to release.';
  compareUI.status.textContent = 'Both springs hold the same charge. Press Release both.';
  wild.release.disabled = false;
  wild.skip.disabled = true;
  renderLab();
}

function releaseLab(): void {
  if (labReleased) return;
  labReleased = true;
  sandbox.setCatchEngaged(false);
  sandboxRunning = true;
  compareRunning = true;
  labElapsed = 0;
  labStartedAtSim = sandbox.simTime;
  wild.release.disabled = true;
  wild.lab.classList.add('is-spinning');
  wild.status.textContent = 'Free. Everything is leaving at once.';
  compareUI.regulatedNote.textContent = 'Ticking at five beats a second.';
  compareUI.status.textContent = 'Released together. Watch both rings.';
  sound.clunk();
  labWhirr = sound.startWhirr();
  if (labWhirr) labWhirr.set(0.5);
}

function renderLab(): void {
  const wildSnap = sandbox.snapshot();
  const regSnap = compareEngine.snapshot();
  const wBudget = wildSnap.budget;
  const wpct = percentStr(wBudget);
  setText(wild.percent, wpct);
  wild.fill.style.width = `${wpct}%`;
  wild.gauge.setAttribute('aria-valuenow', wpct);
  wild.ring.setAttribute('stroke-dasharray', `${wpct} 100`);

  labSpinShown = chase(labSpinShown, wildSnap.freeSpinAngleDeg, 26);
  setTransform(wild.wheel, `rotate(${labSpinShown.toFixed(2)})`);
  wild.spring.setAttribute(
    'd',
    spiralPath(0, 0, 3.2 + 2.6 * wBudget, 16, 30 + 52 * wBudget, 24, -wBudget * 0.5),
  );

  const rpct = percentStr(regSnap.budget);
  setText(compareUI.regulatedPercent, rpct);
  compareUI.regulatedFill.style.width = `${rpct}%`;
  compareUI.regulatedGauge.setAttribute('aria-valuenow', rpct);
  compareUI.ring.setAttribute('stroke-dasharray', `${rpct} 100`);
  labRegEscapeShown = chase(labRegEscapeShown, regSnap.gears.escapeDeg, 30);
  setTransform(compareUI.escape, `translate(-70 0) rotate(${labRegEscapeShown.toFixed(2)})`);
  labBalanceShown = chase(labBalanceShown, regSnap.oscillator.displacement * 40, 30);
  setTransform(compareUI.balance, `translate(76 0) rotate(${labBalanceShown.toFixed(2)})`);
  compareUI.hairspring.setAttribute(
    'd',
    spiralPath(0, 0, 5, 12, 60, 22, regSnap.oscillator.displacement * 1.1),
  );

  if (labReleased && !labFinished) {
    labElapsed = sandbox.simTime - labStartedAtSim;
    if (labWhirr) labWhirr.set(Math.pow(Math.max(0, wBudget), 0.55));
    if (regSnap.tickCount > 0) {
      compareUI.regulatedNote.textContent = `Ticking. Beats counted: ${regSnap.tickCount}`;
    }
    if (wBudget <= 0) {
      labFinished = true;
      sandboxRunning = false;
      stopLabWhirr();
      sound.clunk();
      wild.lab.classList.remove('is-spinning');
      wild.status.textContent = `Empty after ${labElapsed.toFixed(1)} seconds.`;
      wild.conclusion.hidden = false;
      wild.conclusion.textContent = `Same charge. The bare spring was empty in ${labElapsed.toFixed(1)} seconds. The regulated watch is still ticking with ${percentStr(regSnap.budget)}% left.`;
      compareUI.status.textContent = 'That is the whole difference. Press Reset and try it again.';
    }
  }
}

wild.release.addEventListener('click', releaseLab);
wild.reset.addEventListener('click', resetLab);
wild.skip.addEventListener('click', () => {
  if (wild.skip.disabled) return;
  compareEngine.advance(60);
  const snap = compareEngine.snapshot();
  compareUI.status.textContent = `A simulated minute later: ${snap.tickCount} beats counted and ${percentStr(snap.budget)}% still stored.`;
  wild.skip.disabled = true;
  sound.tick();
  renderLab();
});

// ------------------------------------------------------------------ beat 3: catch

function liftCatch(): void {
  if (engine.budget <= 0) {
    catchUI.status.textContent = 'The spring is empty. Give it a turn first.';
    refreshEmptyHints(engine.budget);
    return;
  }
  const ok = engine.manualAdvanceBeat();
  if (ok) {
    stopEscPlay();
    escStage = 1;
    renderEscStage();
    catchSteps += 1;
    setText(catchUI.steps, String(catchSteps));
    catchUI.status.textContent =
      catchSteps === 1
        ? 'One step forward, half the distance from one tooth to the next, then the fork caught the next tooth.'
        : 'Another step. The fork locks the wheel again between lifts.';
    sound.tick();
    playCatchSequence();
  }
}

// ---------------------------------------------------------------- escapement stage stepper

const ESC_STAGE_TEXT = [
  'Locked. One stone rests against a tooth and the wheel cannot turn.',
  'Unlocking. The fork rocks out of the way and lets the tooth go.',
  'Impulse. The wheel steps forward 12° and pushes the fork as it goes.',
  'Drop. The other stone drops into the next tooth and stops the wheel.',
  'Locked on the other side. The same thing is about to happen again, mirrored.',
];

let escStage = 1;
let escTimer: number | null = null;

function renderEscStage(): void {
  setCatchStage(escStage);
  catchUI.svg.dataset.stage = String(escStage);
  const side = engine.snapshot().side;
  const locked = escStage === 1 || escStage === 5;
  catchUI.entry.classList.toggle('is-engaged', locked && side === 'A');
  catchUI.exit.classList.toggle('is-engaged', locked && side === 'B');
  catchUI.svg.classList.toggle('is-impulse', escStage === 3);
  catchUI.svg.classList.toggle('is-unlocking', escStage === 2);
  catchUI.status.textContent = ESC_STAGE_TEXT[escStage - 1] ?? '';
}

function stopEscPlay(): void {
  if (escTimer !== null) {
    window.clearInterval(escTimer);
    escTimer = null;
  }
  catchUI.play.textContent = 'Play';
}

function stepEsc(direction: 1 | -1): void {
  let next = escStage + direction;
  if (next > 5) next = 1;
  if (next < 1) next = 5;
  if (direction === 1 && escStage < 3 && next >= 3) {
    if (engine.budget <= 0) {
      renderEscStage();
      catchUI.status.textContent = 'The spring is empty. Give it a turn first.';
      refreshEmptyHints(engine.budget);
      stopEscPlay();
      return;
    }
    // The wheel only moves at the impulse stage; one committed beat, 12 degrees.
    if (engine.manualAdvanceBeat()) {
      catchSteps += 1;
      setText(catchUI.steps, String(catchSteps));
      sound.tick();
    }
  }
  escStage = next;
  renderEscStage();
}

catchUI.next.addEventListener('click', () => {
  stopEscPlay();
  stepEsc(1);
});
catchUI.prev.addEventListener('click', () => {
  stopEscPlay();
  stepEsc(-1);
});
catchUI.play.addEventListener('click', () => {
  if (escTimer !== null) {
    stopEscPlay();
    return;
  }
  catchUI.play.textContent = 'Pause';
  escTimer = window.setInterval(() => stepEsc(1), 900);
});

const catchSequence = q<HTMLOListElement>('#catch-sequence');
const catchStepsList = Array.from(catchSequence.querySelectorAll<HTMLLIElement>('li'));
function setCatchStage(stage: number): void {
  for (const li of catchStepsList) {
    const s = Number(li.dataset.step);
    li.classList.toggle('is-current', s === stage);
    li.classList.toggle('is-past', s < stage);
  }
}
function playCatchSequence(): void {
  for (const t of catchSequenceTimers) window.clearTimeout(t);
  catchSequenceTimers = [];
  setCatchStage(2);
  catchSequenceTimers.push(window.setTimeout(() => setCatchStage(3), 140));
  catchSequenceTimers.push(window.setTimeout(() => setCatchStage(4), 300));
  catchSequenceTimers.push(window.setTimeout(() => setCatchStage(5), 470));
  catchSequenceTimers.push(window.setTimeout(() => setCatchStage(1), 1300));
}

catchUI.lift.addEventListener('click', liftCatch);
catchUI.wind.addEventListener('click', () => {
  engine.wind(0.2);
  catchUI.status.textContent = 'That is some energy stored. Now lift the catch.';
});

let catchDragStartY: number | null = null;
catchUI.lever.addEventListener('pointerdown', (evt) => {
  catchDragStartY = evt.clientY;
  catchUI.lever.setPointerCapture(evt.pointerId);
  catchUI.lever.style.cursor = 'grabbing';
});
catchUI.lever.addEventListener('pointermove', (evt) => {
  if (catchDragStartY === null) return;
  const dy = Math.min(0, Math.max(-46, evt.clientY - catchDragStartY));
  setTransform(catchUI.lever, `translate(0 ${dy})`);
  if (dy <= -30) {
    catchDragStartY = null;
    liftCatch();
    setTransform(catchUI.lever, 'translate(0 0)');
  }
});
const endCatchDrag = (): void => {
  catchDragStartY = null;
  catchUI.lever.style.cursor = '';
  setTransform(catchUI.lever, 'translate(0 0)');
};
catchUI.lever.addEventListener('pointerup', endCatchDrag);
catchUI.lever.addEventListener('pointercancel', endCatchDrag);
catchUI.lever.addEventListener('keydown', (evt) => {
  if (evt.key === 'ArrowUp' || evt.key === 'Enter' || evt.key === ' ') {
    evt.preventDefault();
    liftCatch();
  }
});

let catchWheelShown = 0;
function renderCatch(snap: ReturnType<WatchEngine['snapshot']>): void {
  // The escapement locks and impulses discretely; the wheel steps through each
  // committed beat with a quick settle so the motion reads without blurring
  // the locking moment.
  catchWheelShown = chase(catchWheelShown, snap.gears.escapeDeg, 36);
  setTransform(
    catchUI.wheel,
    `translate(${CATCH_CENTRES.wheel.x} ${CATCH_CENTRES.wheel.y}) rotate(${catchWheelShown.toFixed(2)})`,
  );
  const forkDeg = escStage === 2 ? 0 : snap.side === 'A' ? -5 : 5;
  setTransform(
    catchUI.fork,
    `translate(${CATCH_CENTRES.fork.x} ${CATCH_CENTRES.fork.y}) rotate(${forkDeg})`,
  );
}

// ------------------------------------------------------------------ beat 4: balance

function startBalance(): void {
  if (engine.budget <= 0) {
    rhythm.status.textContent = 'The spring is empty. Give it a turn first.';
    refreshEmptyHints(engine.budget);
    return;
  }
  engine.start();
  engine.resume();
  watchActive = true;
  sound.clunk();
  rhythm.pause.textContent = 'Pause';
  rhythm.status.textContent =
    'Let go. The hairspring pushes back, and the balance keeps its own rhythm.';
}

rhythm.start.addEventListener('click', startBalance);
rhythm.pause.addEventListener('click', () => {
  if (!watchActive) {
    startBalance();
    return;
  }
  if (engine.paused) {
    engine.resume();
    rhythm.pause.textContent = 'Pause';
    rhythm.status.textContent = 'The oscillation continues where it left off.';
  } else {
    engine.pause();
    rhythm.pause.textContent = 'Resume';
    rhythm.status.textContent = 'Paused. The wheel and the balance are frozen.';
  }
});
rhythm.wind.addEventListener('click', () => {
  engine.wind(0.2);
  rhythm.status.textContent = 'That is some energy stored. Start the balance.';
});

function balanceCentre(svg: SVGSVGElement): { x: number; y: number } {
  const rect = svg.getBoundingClientRect();
  // Balance wheel centre in the 600x480 viewBox is exported by the scene.
  return {
    x: rect.left + (BALANCE_CENTRE.x / 600) * rect.width,
    y: rect.top + (BALANCE_CENTRE.y / 480) * rect.height,
  };
}

const balanceSvg = q<SVGSVGElement>('.hw--balance');
rhythm.hit.addEventListener('pointerdown', (evt) => {
  balanceDragging = true;
  rhythm.hit.setPointerCapture(evt.pointerId);
  const c = balanceCentre(balanceSvg);
  balanceDragLast = Math.atan2(evt.clientY - c.y, evt.clientX - c.x);
  balanceDragAngle = 0;
});
rhythm.hit.addEventListener('pointermove', (evt) => {
  if (!balanceDragging) return;
  const c = balanceCentre(balanceSvg);
  const now = Math.atan2(evt.clientY - c.y, evt.clientX - c.x);
  let delta = now - balanceDragLast;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  balanceDragLast = now;
  balanceDragAngle = Math.max(-1.6, Math.min(1.6, balanceDragAngle + delta));
  setTransform(rhythm.rotor, `rotate(${((balanceDragAngle * 180) / Math.PI).toFixed(1)})`);
});
const endBalanceDrag = (evt: PointerEvent): void => {
  if (!balanceDragging) return;
  balanceDragging = false;
  try {
    rhythm.hit.releasePointerCapture(evt.pointerId);
  } catch {
    /* ignore */
  }
  if (Math.abs(balanceDragAngle) > 0.22) {
    startBalance();
  } else {
    rhythm.status.textContent = 'Twist the wheel a little further, then let go.';
  }
};
rhythm.hit.addEventListener('pointerup', endBalanceDrag);
rhythm.hit.addEventListener('pointercancel', endBalanceDrag);
rhythm.hit.addEventListener('keydown', (evt) => {
  if (evt.key === 'Enter' || evt.key === ' ') {
    evt.preventDefault();
    startBalance();
  }
});

// ------------------------------------------------------------------ beat 5: connected watch

function updateWatchStatusFromState(): void {
  if (engine.budget <= 0) {
    watchUI.status.textContent = 'The spring is empty. Give it a turn, then start it.';
    return;
  }
  if (engine.paused) {
    watchUI.status.textContent = 'Paused. The hands will continue from here.';
    return;
  }
  if (watchActive) {
    watchUI.status.textContent =
      'Running. Every beat moves the wheel, the small seconds and the hands.';
  } else {
    watchUI.status.textContent = 'Wound and ready. Press start to let the beats run.';
  }
}

watchUI.start.addEventListener('click', () => {
  if (engine.budget <= 0) {
    watchUI.status.textContent = 'The spring is empty. Give it a turn first.';
    return;
  }
  engine.start();
  engine.resume();
  watchActive = true;
  sound.clunk();
  updateWatchStatusFromState();
});
watchUI.pause.addEventListener('click', () => {
  if (!watchActive) return;
  if (engine.paused) engine.resume();
  else engine.pause();
  watchUI.pause.textContent = engine.paused ? 'Resume' : 'Pause';
  updateWatchStatusFromState();
});
watchUI.reset.addEventListener('click', () => {
  resetEverything();
});
watchUI.wind.addEventListener('click', () => {
  engine.wind(0.12);
  updateWatchStatusFromState();
});
watchUI.speedNormal.addEventListener('click', () => setSpeed(1));
watchUI.speedSlow.addEventListener('click', () => setSpeed(0.25));

function stepWatchBeats(count: number): void {
  if (engine.budget <= 0) {
    watchUI.status.textContent = 'The spring is empty. Give it a turn first.';
    return;
  }
  let moved = 0;
  for (let i = 0; i < count; i += 1) {
    if (engine.manualAdvanceBeat()) moved += 1;
  }
  if (moved === 0) return;
  sound.tick();
  watchUI.status.textContent =
    count === 1
      ? 'One beat. The escape wheel steps 12° and the small seconds hand moves a fifth of a second.'
      : `${moved} beat${moved === 1 ? '' : 's'}, one fifth of a second each on the small dial. The reference clock only counts while the watch runs.`;
}

watchStep.one.addEventListener('click', () => stepWatchBeats(1));
watchStep.five.addEventListener('click', () => stepWatchBeats(5));

function setSpeed(next: number): void {
  speed = next;
  watchUI.speedNormal.classList.toggle('is-active', next === 1);
  watchUI.speedSlow.classList.toggle('is-active', next !== 1);
  watchUI.speedNormal.setAttribute('aria-pressed', String(next === 1));
  watchUI.speedSlow.setAttribute('aria-pressed', String(next !== 1));
}

function resetEverything(): void {
  engine.reset();
  watchActive = false;
  speed = 1;
  setSpeed(1);
  catchSteps = 0;
  stopEscPlay();
  escStage = 1;
  renderEscStage();
  traceSamples.length = 0;
  setText(catchUI.steps, '0');
  watchUI.pause.textContent = 'Pause';
  rhythm.pause.textContent = 'Pause';
  resetExperimentControls();
  resetLab();
  catchUI.status.textContent = 'The fork holds the wheel. Nothing moves until you lift.';
  rhythm.status.textContent = 'Drag the wheel around and let go, or press the button.';
  setCatchStage(1);
  for (const t of catchSequenceTimers) window.clearTimeout(t);
  catchSequenceTimers = [];
  updateWatchStatusFromState();
}

const WATCH_VIEWS: Record<string, { viewBox: string; note: string }> = {
  overview: {
    viewBox: '0 0 1080 600',
    note: 'The dial sits over the movement. Pick a view to look closer.',
  },
  dial: {
    viewBox: '30 50 492 512',
    note: 'The dial shows the time produced by beats, not by your computer clock.',
  },
  movement: {
    viewBox: '560 70 450 480',
    note: 'Wheels and their small pinions sit on the same shaft, stacked at different heights.',
  },
  energy: {
    viewBox: '560 70 450 480',
    note: 'Energy leaves the barrel and travels through four wheel-and-pinion pairs to the escapement.',
  },
  escapement: {
    viewBox: '790 155 310 300',
    note: 'The escape wheel steps 12° on average per beat and pushes the pallet fork, which gives the balance a small push.',
  },
  balance: {
    viewBox: '810 245 240 240',
    note: 'The hairspring tightens and relaxes twice per oscillation. Each full oscillation gives two beats.',
  },
};

function setWatchView(mode: string): void {
  clearPartHighlight();
  const view = mode === 'reset' ? 'overview' : mode;
  const cfg = WATCH_VIEWS[view] ?? WATCH_VIEWS.overview!;
  watchUI.stage.dataset.view = view;
  watchUI.svg.setAttribute('viewBox', cfg.viewBox);
  watchUI.note.textContent = cfg.note;
  for (const btn of Array.from(
    document.querySelectorAll<HTMLButtonElement>('.watch-inspect button'),
  )) {
    const active = btn.dataset.view === view;
    btn.classList.toggle('is-active', active);
    if (btn.dataset.view !== 'reset') btn.setAttribute('aria-pressed', String(active));
  }
}

for (const btn of Array.from(
  document.querySelectorAll<HTMLButtonElement>('.watch-inspect button'),
)) {
  btn.addEventListener('click', () => setWatchView(btn.dataset.view ?? 'overview'));
}

watchUI.bridges.addEventListener('click', () => {
  const on = watchUI.bridges.getAttribute('aria-pressed') !== 'true';
  watchUI.bridges.setAttribute('aria-pressed', String(on));
  watchUI.bridges.textContent = on ? 'Bridges on' : 'Bridges off';
  watchUI.stage.classList.toggle('is-bridges-hidden', !on);
});

function renderHero(snap: ReturnType<WatchEngine['snapshot']>): void {
  const pct = percentStr(snap.budget);
  setText(hero.energy, pct);
  hero.arc.setAttribute('stroke-dasharray', `${pct} 100`);
  setTransform(hero.crown, `translate(404 220) rotate(${(windShown * 720).toFixed(1)})`);
  hero.spring.setAttribute(
    'd',
    spiralPath(0, 0, 4 + windShown * 1.6, 8, 34 + 22 * windShown, 0, -windShown * 0.8),
  );
  // The opening watch is set to the classic 10:10 display; beats advance it from there.
  setTransform(hero.hour, `rotate(${(305 + snap.hands.hoursDialDeg).toFixed(2)})`);
  setTransform(hero.minute, `rotate(${(54 + snap.hands.minutesDialDeg).toFixed(2)})`);
  setTransform(hero.seconds, `rotate(${snap.hands.secondsDialDeg.toFixed(2)})`);
  if (!reducedMotion) {
    hero.wrap.style.transform = `perspective(1100px) rotateX(${heroTiltX.toFixed(2)}deg) rotateY(${heroTiltY.toFixed(2)}deg)`;
  }
}

function renderWatch(snap: ReturnType<WatchEngine['snapshot']>): void {
  setTransform(watchUI.hour, `rotate(${snap.hands.hoursDialDeg})`);
  setTransform(watchUI.minute, `rotate(${snap.hands.minutesDialDeg})`);
  setTransform(watchUI.seconds, `rotate(${snap.hands.secondsDialDeg})`);
  const L = WATCH_LAYOUT;
  setTransform(
    watchUI.barrel,
    `translate(${L.barrel.x} ${L.barrel.y}) rotate(${snap.gears.barrelDeg})`,
  );
  setTransform(
    watchUI.centre,
    `translate(${L.centre.x} ${L.centre.y}) rotate(${snap.gears.centreDeg})`,
  );
  setTransform(
    watchUI.third,
    `translate(${L.third.x} ${L.third.y}) rotate(${snap.gears.thirdDeg})`,
  );
  setTransform(
    watchUI.fourth,
    `translate(${L.fourth.x} ${L.fourth.y}) rotate(${snap.gears.fourthDeg})`,
  );
  setTransform(
    watchUI.escape,
    `translate(${L.escape.x} ${L.escape.y}) rotate(${snap.gears.escapeDeg})`,
  );
  setTransform(
    watchUI.balance,
    `translate(${L.balance.x} ${L.balance.y}) rotate(${(snap.oscillator.displacement * 42).toFixed(2)})`,
  );
  setTransform(
    watchUI.fork,
    `translate(${L.fork.x} ${L.fork.y}) rotate(${(snap.oscillator.displacement * 7).toFixed(2)})`,
  );
  updateSpringPath(watchUI.spring, snap.budget, 42, 18, 10);
  watchUI.hairspring.setAttribute(
    'd',
    spiralPath(0, 0, 5.4, 12, 50, 20, snap.oscillator.displacement * 0.9),
  );
  watchUI.hairspring.setAttribute('transform', `translate(${L.balance.x} ${L.balance.y})`);
  setText(watchUI.beats, String(snap.tickCount));
  setText(watchUI.time, formatClock(snap.hands.indicatedSeconds));
  setText(watchUI.energy, `${percentStr(snap.budget)}%`);

  // Counting chain: beats into seconds, seconds into minutes, minutes into hours.
  const rest = snap.tickCount % 5;
  const beatsInSecond = rest === 0 && snap.tickCount > 0 ? 5 : rest;
  beatChain.pips.forEach((pip, i) => pip.classList.toggle('is-on', i < beatsInSecond));
  const secondsInMinute = Math.floor(snap.hands.indicatedSeconds) % 60;
  const minutesInHour = Math.floor(snap.hands.indicatedSeconds / 60) % 60;
  beatChain.secondsFill.style.width = `${(secondsInMinute / 60) * 100}%`;
  beatChain.minutesFill.style.width = `${(minutesInHour / 60) * 100}%`;
  setText(watchUI.start, watchActive && !engine.paused ? 'Running' : 'Start the watch');
  const watchStatus =
    snap.budget <= 0
      ? 'The spring is empty. Give it a turn, then start it.'
      : engine.paused
        ? 'Paused. The hands will continue from here.'
        : watchActive
          ? 'Running. Every beat moves the wheel, the small seconds and the hands.'
          : 'Wound and ready. Press start to let the beats run.';
  setText(watchUI.status, watchStatus);
}

// ------------------------------------------------------------------ beat 6: experiment

function readExperimentInputs(): void {
  const stiffness = Number(experiment.stiffness.value);
  const inertia = Number(experiment.inertia.value);
  engine.setOscillatorFactors(stiffness, inertia);
  experiment.stiffnessOut.textContent = stiffness.toFixed(2);
  experiment.inertiaOut.textContent = inertia.toFixed(2);
  for (const weight of [rhythmRef.weightA, rhythmRef.weightB]) {
    weight.setAttribute('aria-valuenow', String(Math.round(((inertia - 0.9) / 0.2) * 100)));
  }
  experiment.status.textContent =
    stiffness > 1.001 || inertia > 1.001
      ? 'The rhythm changes with the spring and the rim. Watch the balance swing.'
      : stiffness < 0.999 || inertia < 0.999
        ? 'The rhythm changes with the spring and the rim. Watch the balance swing.'
        : 'Back at the reference rhythm: 2.5 oscillations a second, or 5 beats a second.';
}

// ------------------------------------------------------------ movable rim weights

function applyInertia(value: number): void {
  const clamped = Math.max(0.9, Math.min(1.1, value));
  experiment.inertia.value = clamped.toFixed(2);
  readExperimentInputs();
}

function weightPointerRadius(evt: PointerEvent): number {
  const c = balanceCentre(balanceSvg);
  const rect = balanceSvg.getBoundingClientRect();
  const scale = 600 / rect.width;
  return Math.hypot(evt.clientX - c.x, evt.clientY - c.y) * scale;
}

for (const weight of [rhythmRef.weightA, rhythmRef.weightB]) {
  let drag: { pointerId: number; startRadius: number; startInertia: number } | null = null;
  weight.addEventListener('pointerdown', (evt) => {
    evt.preventDefault();
    evt.stopPropagation();
    weight.setPointerCapture(evt.pointerId);
    drag = {
      pointerId: evt.pointerId,
      startRadius: weightPointerRadius(evt),
      startInertia: Number(experiment.inertia.value),
    };
    rhythm.status.textContent =
      'Slide the weight in or out. Further out makes the balance harder to turn around.';
  });
  weight.addEventListener('pointermove', (evt) => {
    if (!drag || evt.pointerId !== drag.pointerId) return;
    const radius = weightPointerRadius(evt);
    // 56 svg units of travel cover the whole 0.9-1.1 range.
    const delta = ((radius - drag.startRadius) / 56) * 0.2;
    applyInertia(drag.startInertia + delta);
  });
  const endWeightDrag = (evt: PointerEvent): void => {
    if (!drag || evt.pointerId !== drag.pointerId) return;
    drag = null;
    try {
      weight.releasePointerCapture(evt.pointerId);
    } catch {
      /* pointer may already be released */
    }
  };
  weight.addEventListener('pointerup', endWeightDrag);
  weight.addEventListener('pointercancel', endWeightDrag);
  weight.addEventListener('keydown', (evt) => {
    const out = evt.key === 'ArrowUp' || evt.key === 'ArrowRight' ? 0.02 : 0;
    const inward = evt.key === 'ArrowDown' || evt.key === 'ArrowLeft' ? -0.02 : 0;
    if (out === 0 && inward === 0) return;
    evt.preventDefault();
    applyInertia(Number(experiment.inertia.value) + (out || inward));
  });
}

function setImpulse(on: boolean): void {
  experiment.impulse.setAttribute('aria-checked', String(on));
  experiment.impulse.classList.toggle('is-on', on);
  engine.setFault('missingImpulse', !on);
  if (on) {
    if (engine.budget > 0) {
      if (engine.snapshot().oscillator.amplitude < MODEL.engagementThreshold) engine.start();
      engine.resume();
      watchActive = true;
      experiment.status.textContent =
        'Pushes are back. The oscillation recovers and the beats resume.';
    } else {
      experiment.status.textContent =
        'The spring is empty. Add energy, then restart the oscillation.';
    }
  } else {
    experiment.status.textContent = 'No more pushes. Friction is draining the oscillation.';
  }
}

function resetExperimentControls(): void {
  experiment.stiffness.value = '1';
  experiment.inertia.value = '1';
  experiment.stiffnessOut.textContent = '1.00';
  experiment.inertiaOut.textContent = '1.00';
  engine.setOscillatorFactors(1, 1);
  experiment.impulse.setAttribute('aria-checked', 'true');
  experiment.impulse.classList.add('is-on');
  engine.setFault('missingImpulse', false);
  const snap = engine.snapshot();
  experiment.status.textContent =
    snap.budget <= 0
      ? 'The spring is empty. Wind the watch, then restart the oscillation.'
      : snap.oscillator.amplitude > 0.01
        ? 'The oscillation is steady at the normal rhythm.'
        : 'The balance is stopped. Press restart to set it going.';
}

experiment.stiffness.addEventListener('input', readExperimentInputs);
experiment.inertia.addEventListener('input', readExperimentInputs);
experiment.impulse.addEventListener('click', () => {
  const on = experiment.impulse.getAttribute('aria-checked') !== 'true';
  setImpulse(on);
});
experiment.start.addEventListener('click', () => {
  if (engine.budget <= 0) {
    experiment.status.textContent = 'The spring is empty. Give it a turn first.';
    refreshEmptyHints(engine.budget);
    return;
  }
  engine.start();
  engine.resume();
  watchActive = true;
  experiment.status.textContent = 'A fresh oscillation. Watch the rhythm settle.';
});
function restoreReferenceRhythm(): void {
  resetExperimentControls();
  if (engine.budget > 0) {
    engine.start();
    engine.resume();
    watchActive = true;
  }
  experiment.status.textContent =
    engine.budget > 0
      ? 'Back to the reference rhythm: 2.5 oscillations a second, or 5 beats a second.'
      : 'Back to the reference settings. The spring is still empty, so wind it to see the rhythm.';
}

experiment.restore.addEventListener('click', restoreReferenceRhythm);
q<HTMLButtonElement>('#balance-reset').addEventListener('click', restoreReferenceRhythm);
experiment.wind.addEventListener('click', () => {
  engine.wind(0.25);
  engine.start();
  engine.resume();
  watchActive = true;
  experiment.status.textContent = 'Energy stored and a fresh oscillation started.';
});

const traceSamples: number[] = [];
let lastTraceSample = 0;
let expPushFlash = 0;
let lastExpBeatSerial = 0;

function renderExperiment(snap: ReturnType<WatchEngine['snapshot']>): void {
  if (!balanceDragging) {
    setTransform(experiment.rotor, `rotate(${snap.oscillator.displacement * 50})`);
  }

  if (snap.beatSerial !== lastExpBeatSerial) {
    if (snap.beatSerial > lastExpBeatSerial && !snap.faults.missingImpulse) expPushFlash = 1;
    lastExpBeatSerial = snap.beatSerial;
  }
  expPushFlash = Math.max(0, expPushFlash - 0.09);
  expTrace.push.style.opacity = expPushFlash.toFixed(2);

  const now = performance.now();
  if (now - lastTraceSample > 70) {
    lastTraceSample = now;
    traceSamples.push(snap.oscillator.amplitude);
    if (traceSamples.length > 130) traceSamples.shift();
    const n = traceSamples.length;
    const points = traceSamples
      .map(
        (v, i) =>
          `${(240 - (n - 1 - i) * 1.6).toFixed(1)},${(64 - Math.min(1, v) * 54).toFixed(1)}`,
      )
      .join(' ');
    expTrace.line.setAttribute('points', points);
  }
  setText(
    expTrace.key,
    snap.faults.missingImpulse
      ? 'No pushes are coming in, so the line only falls.'
      : 'Each small step up is a push from the escape wheel.',
  );
  expSpring.setAttribute(
    'd',
    spiralPath(0, 0, 6.8, 16, 120, 30, snap.oscillator.displacement * 1.0),
  );
  const f = snap.oscillator.frequencyHz;
  setText(experiment.frequency, `${f.toFixed(2)} osc/s`);
  const drift = snap.dailyDriftSeconds;
  const absDrift = Math.abs(drift);
  const counted = (value: number, unit: string): string =>
    `${value} ${unit}${value === 1 ? '' : 's'}`;
  const magnitude =
    absDrift >= 3600
      ? `${(absDrift / 3600).toFixed(1)} ${absDrift / 3600 < 1.05 ? 'hour' : 'hours'}`
      : absDrift >= 90
        ? counted(Math.round(absDrift / 60), 'minute')
        : counted(Math.max(1, Math.round(absDrift)), 'second');
  // `dailyDriftSeconds` is a projection from the modelled frequency, not a measurement of a
  // real watch, so the copy states the rate rather than claiming an absence of drift.
  const driftText =
    Math.abs(drift) < 0.05
      ? 'keeps the reference rate'
      : drift > 0
        ? `gains about ${magnitude} a day`
        : `loses about ${magnitude} a day`;
  setText(experiment.drift, driftText);
  setText(
    rhythmRef.note,
    Math.abs(drift) < 0.05
      ? 'Both wheels swing in step. The rhythm matches the reference.'
      : `Your wheel is out of step with the reference. A watch running at this rhythm would ${drift > 0 ? 'gain' : 'lose'} about ${magnitude} a day.`,
  );
  setText(experiment.amplitude, `${percentStr(snap.oscillator.amplitude)}%`);
  const impulseOn = !snap.faults.missingImpulse;
  if (!impulseOn) {
    setText(
      experiment.status,
      snap.oscillator.amplitude < MODEL.engagementThreshold
        ? 'The balance has stopped. Turn the pushes back on to restart it.'
        : 'The oscillation is fading, no push is replacing the friction.',
    );
  }
}

// ------------------------------------------------------------------ chapter 3: gears

const gearEls = {
  art: q<HTMLDivElement>('#gear-art'),
  note: q<HTMLParagraphElement>('#gear-note'),
  ratioNote: q<HTMLParagraphElement>('#gear-ratio-note'),
  driverTurns: q<HTMLParagraphElement>('#gear-driver-turns'),
  drivenTurns: q<HTMLParagraphElement>('#gear-driven-turns'),
  ratio: q<HTMLParagraphElement>('#gear-ratio'),
  turn: q<HTMLButtonElement>('#gear-turn'),
  reset: q<HTMLButtonElement>('#gear-reset'),
  slow: q<HTMLButtonElement>('#gear-slow'),
  slowBadge: q<HTMLParagraphElement>('#gear-slow-badge'),
  direction: q<HTMLParagraphElement>('#gear-direction'),
  sizeButtons: Array.from(document.querySelectorAll<HTMLButtonElement>('.gear-size button')),
  compoundInput: () => q<SVGGElement>('#compound-input'),
  compoundIdler: () => q<SVGGElement>('#compound-idler'),
  compoundOutput: () => q<SVGGElement>('#compound-output'),
  compoundTurn: q<HTMLButtonElement>('#compound-turn'),
  compoundReset: q<HTMLButtonElement>('#compound-reset'),
  compoundReadout: q<HTMLParagraphElement>('#compound-readout'),
  trainNext: q<HTMLButtonElement>('#train-next'),
  trainReset: q<HTMLButtonElement>('#train-reset'),
  trainStatus: q<HTMLParagraphElement>('#train-status'),
};

let gearDrivenTeeth = 10;
let gearDriverAngle = 0;
let compoundAngle = 0;
let trainStep = 0;
let gearDragging = false;
let gearDragAngle = 0;

interface GearTween {
  active: boolean;
  from: number;
  to: number;
  start: number;
  duration: number;
  slow: boolean;
}

const gearTween: GearTween = {
  active: false,
  from: 0,
  to: 0,
  start: 0,
  duration: 0,
  slow: false,
};
const compoundTween: GearTween = {
  active: false,
  from: 0,
  to: 0,
  start: 0,
  duration: 0,
  slow: false,
};
let lastGearSound = 0;

const TRAIN_RATIOS = [88 / 12, (88 / 12) * (80 / 10), (88 / 12) * (80 / 10) * (60 / 8), 4400];
const TRAIN_NAMES = ['barrel to centre', 'centre to third', 'third to fourth', 'fourth to escape'];

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function startGearTween(deltaDeg: number, durationMs: number, slow = false): void {
  gearTween.from = gearDriverAngle;
  gearTween.to = gearDriverAngle + deltaDeg;
  gearTween.start = performance.now();
  gearTween.duration = durationMs;
  gearTween.slow = slow;
  gearTween.active = true;
  gearTurnedOnce = true;
  settlePrediction();
  sound.clunk();
  if (gearEls.slowBadge) gearEls.slowBadge.hidden = !slow;
}

/** Advance the presentation tweens. Called once per frame from the main loop. */
function stepGearVisual(now: number): void {
  if (gearTween.active) {
    const t = Math.min(1, (now - gearTween.start) / gearTween.duration);
    gearDriverAngle = gearTween.from + (gearTween.to - gearTween.from) * easeInOut(t);
    if (t >= 1) {
      gearDriverAngle = gearTween.to;
      gearTween.active = false;
      if (gearEls.slowBadge) gearEls.slowBadge.hidden = true;
      sound.ratchet();
    }
  }
  if (compoundTween.active) {
    const t = Math.min(1, (now - compoundTween.start) / compoundTween.duration);
    compoundAngle = compoundTween.from + (compoundTween.to - compoundTween.from) * easeInOut(t);
    if (t >= 1) {
      compoundAngle = compoundTween.to;
      compoundTween.active = false;
      sound.ratchet();
    }
  }
}

function gearSvg(): SVGSVGElement {
  return q<SVGSVGElement>('#gear-art svg');
}

function svgLocalPoint(svg: SVGSVGElement, evt: PointerEvent): { x: number; y: number } {
  const pt = svg.createSVGPoint();
  pt.x = evt.clientX;
  pt.y = evt.clientY;
  const ctm = svg.getScreenCTM();
  if (!ctm) return { x: 0, y: 0 };
  const p = pt.matrixTransform(ctm.inverse());
  return { x: p.x, y: p.y };
}

let gearPrevAngle = 0;
let gearDirectionSign = 1;

function renderGears(): void {
  const driver = q<SVGGElement>('#gear-driver');
  const ratio = gearDrivenTeeth / 40;
  setTransform(
    driver,
    `translate(${GEAR_DRIVER_CENTRE.x} ${GEAR_DRIVER_CENTRE.y}) rotate(${gearDriverAngle.toFixed(2)})`,
  );
  const drivenSvg = gearSvg().querySelector<SVGGElement>('#gear-driven');
  if (drivenSvg) {
    const matrix = drivenSvg.getAttribute('transform') ?? '';
    const match = matrix.match(/translate\(([-\d.]+) ([-\d.]+)\)/);
    const tx = match?.[1] ?? '0';
    const ty = match?.[2] ?? '0';
    // Exact ratio at every frame: the driven wheel is always -driver / ratio.
    setTransform(
      drivenSvg,
      `translate(${tx} ${ty}) rotate(${(-gearDriverAngle / ratio).toFixed(2)})`,
    );
  }

  // Direction arrows flip when the wheels reverse.
  const delta = gearDriverAngle - gearPrevAngle;
  if (Math.abs(delta) > 0.02) gearDirectionSign = Math.sign(delta);
  gearPrevAngle = gearDriverAngle;
  const backward = gearDirectionSign < 0;
  const arrows = gearSvg().querySelectorAll<SVGPathElement>('.gear-arrow');
  arrows.forEach((arrow) => arrow.classList.toggle('is-reverse', backward));

  const turns = gearDriverAngle / 360;
  const drivenTurns = -turns / ratio;
  setText(gearEls.driverTurns, turns.toFixed(2));
  setText(gearEls.drivenTurns, drivenTurns.toFixed(2));
  setText(gearEls.ratio, `${(40 / gearDrivenTeeth).toFixed(0)} : 1`);
  const factor = 40 / gearDrivenTeeth;
  // The note is a polite live region: write it only when the wording really changes,
  // otherwise assistive technology re-announces it on every animation frame.
  setText(
    gearEls.note,
    factor === 1
      ? 'The driven wheel is the same size, so it turns once for every turn of the driver, still in the opposite direction.'
      : `The driven wheel turns ${factor} times for every one turn of the driver, in the opposite direction.`,
  );
  setText(
    gearEls.ratioNote,
    `Tooth count decides the ratio: 40 ÷ ${gearDrivenTeeth} = ${factor}. The gap between teeth stays unchanged, so the wheels turn smoothly together.`,
  );

  // Keep each wheel's own centre: the rotate() is applied on top of its translate().
  setTransform(gearEls.compoundInput(), `translate(56 116) rotate(${compoundAngle.toFixed(2)})`);
  setTransform(
    gearEls.compoundIdler(),
    `translate(133 116) rotate(${(-compoundAngle * 4).toFixed(2)})`,
  );
  setTransform(
    gearEls.compoundOutput(),
    `translate(176 116) rotate(${(compoundAngle * 12).toFixed(2)})`,
  );
  // Side view: the wheel and pinion marks travel together because one shaft carries both.
  const shaftRad = (-compoundAngle * 4 * Math.PI) / 180;
  gearPredict.shaftWheelDot.setAttribute('cy', (66 - 40 * Math.cos(shaftRad)).toFixed(2));
  gearPredict.shaftPinionDot.setAttribute('cy', (66 - 13 * Math.cos(shaftRad)).toFixed(2));
  if (gearEls.direction) {
    setText(
      gearEls.direction,
      backward
        ? 'Driver turning anticlockwise · driven turns clockwise.'
        : 'Driver turning clockwise · driven turns anticlockwise.',
    );
  }
}

function setGearTeeth(teeth: number): void {
  gearDrivenTeeth = teeth;
  gearTween.active = false;
  gearPrevAngle = 0;
  for (const btn of gearEls.sizeButtons) {
    const active = Number(btn.dataset.teeth) === teeth;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
  gearDriverAngle = 0;
  gearEls.art.innerHTML = gearPlaygroundMarkup(teeth, 0);
  sound.ratchet();
  renderGears();
}

for (const btn of gearEls.sizeButtons) {
  btn.addEventListener('click', () => setGearTeeth(Number(btn.dataset.teeth)));
}

let gearPrediction: 'same' | 'opposite' | null = null;
let gearTurnedOnce = false;

function settlePrediction(): void {
  if (!gearTurnedOnce) return;
  if (!gearPrediction) {
    gearPredict.note.textContent = 'They turn opposite ways. Two wheels that touch always do.';
  } else if (gearPrediction === 'opposite') {
    gearPredict.note.textContent =
      'Opposite it is. Turn the driver back the other way and both wheels reverse.';
  } else {
    gearPredict.note.textContent =
      'Have a look at the counters: the driven wheel turns the other way.';
  }
}

for (const [btn, value] of [
  [gearPredict.same, 'same'],
  [gearPredict.opposite, 'opposite'],
] as const) {
  btn.addEventListener('click', () => {
    gearPrediction = value;
    for (const other of [gearPredict.same, gearPredict.opposite]) {
      const active = other === btn;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    }
    gearPredict.note.textContent = gearTurnedOnce
      ? 'Turn it again and check.'
      : 'Now turn the driver and see what the driven wheel does.';
  });
}

gearEls.turn.addEventListener('click', () => startGearTween(90, 1100));
gearPredict.fullTurn.addEventListener('click', () => startGearTween(360, 2600));
gearEls.slow?.addEventListener('click', () => startGearTween(360, 8200, true));
gearEls.reset.addEventListener('click', () => {
  gearTween.active = false;
  gearDriverAngle = 0;
  gearPrevAngle = 0;
  gearEls.art.innerHTML = gearPlaygroundMarkup(gearDrivenTeeth, 0);
  sound.clunk();
  renderGears();
});
gearEls.compoundTurn.addEventListener('click', () => {
  compoundTween.from = compoundAngle;
  compoundTween.to = compoundAngle + 90;
  compoundTween.start = performance.now();
  compoundTween.duration = 2200;
  compoundTween.active = true;
  sound.clunk();
  gearEls.compoundReadout.textContent =
    'Each pair of touching wheels reverses direction, so the output follows the input twelve times faster.';
});
gearEls.compoundReset.addEventListener('click', () => {
  compoundTween.active = false;
  compoundAngle = 0;
  sound.clunk();
  renderGears();
  gearEls.compoundReadout.textContent = 'One shaft carries the wheel and its pinion, so both turn together.';
});

gearEls.art.addEventListener('pointerdown', (evt) => {
  const svg = gearSvg();
  const p = svgLocalPoint(svg, evt);
  gearDragging = true;
  gearTween.active = false;
  if (gearEls.slowBadge) gearEls.slowBadge.hidden = true;
  gearEls.art.setPointerCapture(evt.pointerId);
  gearDragAngle = Math.atan2(p.y - GEAR_DRIVER_CENTRE.y, p.x - GEAR_DRIVER_CENTRE.x);
});
gearEls.art.addEventListener('pointermove', (evt) => {
  if (!gearDragging) return;
  const svg = gearSvg();
  const p = svgLocalPoint(svg, evt);
  const next = Math.atan2(p.y - GEAR_DRIVER_CENTRE.y, p.x - GEAR_DRIVER_CENTRE.x);
  let delta = next - gearDragAngle;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  gearDragAngle = next;
  gearDriverAngle += (delta * 180) / Math.PI;
  const now = performance.now();
  if (now - lastGearSound > 95) {
    lastGearSound = now;
    sound.ratchet();
  }
  if (!gearTurnedOnce && Math.abs(gearDriverAngle) > 12) {
    gearTurnedOnce = true;
    settlePrediction();
  }
  renderGears();
});
const endGearDrag = (evt: PointerEvent): void => {
  gearDragging = false;
  try {
    gearEls.art.releasePointerCapture(evt.pointerId);
  } catch {
    /* ignore */
  }
};
gearEls.art.addEventListener('pointerup', endGearDrag);
gearEls.art.addEventListener('pointercancel', endGearDrag);
gearEls.art.addEventListener('keydown', (evt) => {
  if (evt.key !== 'ArrowLeft' && evt.key !== 'ArrowRight') return;
  evt.preventDefault();
  gearTween.active = false;
  gearDriverAngle += evt.key === 'ArrowRight' ? 15 : -15;
  sound.ratchet();
  if (!gearTurnedOnce) {
    gearTurnedOnce = true;
    settlePrediction();
  }
  renderGears();
});

function renderTrain(): void {
  const stages = Array.from(document.querySelectorAll<SVGGElement>('.train-stage'));
  for (const stage of stages) {
    const index = Number(stage.dataset.stage);
    stage.classList.toggle('is-visible', index <= trainStep + 1);
    stage.classList.toggle('is-current', index === trainStep + 1);
  }
  const arrows = Array.from(document.querySelectorAll<SVGPathElement>('.train-arrow'));
  for (const arrow of arrows) {
    const index = Number(arrow.dataset.arrow);
    arrow.classList.toggle('is-visible', index <= trainStep);
  }
  if (trainStep === 0) {
    gearEls.trainStatus.textContent =
      'Nothing revealed yet. The barrel turns once every few hours.';
    gearEls.trainNext.textContent = 'Reveal the first pair';
  } else {
    const ratio = TRAIN_RATIOS[trainStep - 1] ?? 1;
    const ratioLabel = ratio.toLocaleString('en-US', { maximumFractionDigits: 2 });
    gearEls.trainStatus.textContent = `The ${TRAIN_NAMES[trainStep - 1]} pair is shown. Turned together, the train is now ${ratioLabel} times faster at this point.`;
    gearEls.trainNext.textContent =
      trainStep >= 4 ? 'All four pairs revealed' : 'Reveal the next pair';
  }
}

gearEls.trainNext.addEventListener('click', () => {
  if (trainStep < 4) trainStep += 1;
  renderTrain();
});
gearEls.trainReset.addEventListener('click', () => {
  trainStep = 0;
  renderTrain();
});

// ------------------------------------------------------------------ chapter 8: the workshop

interface ScenarioCopy {
  label: string;
  title: string;
  /** Heading shown once the fault is fixed, so a running watch is not still labelled as dead. */
  solvedTitle: string;
  brief: string;
  hints: [string, string, string];
  successTitle: string;
  successCopy: string;
}

const SCENARIO_COPY: Record<ScenarioId, ScenarioCopy> = {
  energy: {
    label: 'Case 01 · Out of energy',
    title: 'Stopped dead',
    solvedTitle: 'Wound and running',
    brief:
      'The watch is silent. Before you touch anything, look at the part that normally powers it.',
    hints: [
      'Start with the part that stores the energy. Is there any left?',
      'Look inside the barrel: the mainspring is relaxed, with nothing packed in.',
      'Turn the crown, drag it in a circle, or press “Wind a turn”, then start the balance.',
    ],
    successTitle: 'It runs.',
    successCopy:
      'The spring was empty. Wound, it drives the train, and the balance only needed a start. From then on every swing gets a small push from the escapement, so the swing keeps going on its own.',
  },
  transmission: {
    label: 'Case 02 · Broken link',
    title: 'The drive stops short',
    solvedTitle: 'The drive gets through',
    brief:
      'There is plenty of energy in the spring, but nothing is passing it on. Follow the turn from the barrel and find where it stops.',
    hints: [
      'The spring is wound. Trace the wheels from the barrel and see how far the movement gets.',
      'The small coupling between the fourth wheel and the escape wheel is pulled out of contact.',
      'Slide the coupling back until its teeth touch, then start the balance.',
    ],
    successTitle: 'The turn gets through.',
    successCopy:
      'Energy was there all along. It just could not reach the escapement. With the coupling seated, the wheels pass the turn along and the balance takes up the beat.',
  },
  impulse: {
    label: 'Case 03 · Missing push',
    title: 'It swings, then dies',
    solvedTitle: 'The swing holds',
    brief:
      'The spring is wound and the train is connected. Start the balance and watch what happens to the swing.',
    hints: [
      'The balance can swing on its own, but only for a moment. What is supposed to keep it going?',
      'Friction takes a little out of every swing. In a working watch, the escapement gives the balance a small push to replace it.',
      'The pallet fork is lifted off the escape wheel. Seat it, then start the balance again.',
    ],
    successTitle: 'The swing holds.',
    successCopy:
      'The balance was losing a little to friction on every swing. With the pallet fork seated, the escapement pushes the balance on every beat, so the swing no longer fades.',
  },
  rhythm: {
    label: 'Case 04 · Racing the clock',
    title: 'It runs, but it will not keep time',
    solvedTitle: 'In step with the reference',
    brief:
      'Nothing is broken here: the watch is running. Compare it with the reference, and look at what it would do over a day.',
    hints: [
      'Look at the rhythm readout, then at the small reference balance above the escape wheel.',
      'The balance is turning more slowly than the reference. The rim weights are sitting too far out.',
      'Move both weights inward, drag them, or use the buttons, until the rhythm reads 2.50. It snaps into place.',
    ],
    successTitle: 'In step.',
    successCopy:
      'The watch was running at the wrong rhythm. The weights decide how hard the balance is to turn. Set right, the balance beats five times a second and the hands keep pace with the reference.',
  },
};

const workshopUI = {
  root: q<HTMLDivElement>('#workshop'),
  svg: q<SVGSVGElement>('#ws-svg'),
  crownOrbit: q<SVGGElement>('#ws-crown-orbit'),
  crown: q<SVGGElement>('#ws-crown'),
  barrel: q<SVGGElement>('#ws-barrel'),
  spring: q<SVGPathElement>('#ws-spring'),
  centre: q<SVGGElement>('#ws-centre'),
  third: q<SVGGElement>('#ws-third'),
  fourth: q<SVGGElement>('#ws-fourth'),
  coupling: q<SVGGElement>('#ws-coupling'),
  escape: q<SVGGElement>('#ws-escape'),
  lever: q<SVGGElement>('#ws-impulse-lever'),
  balance: q<SVGGElement>('#ws-balance'),
  hairspring: q<SVGPathElement>('#ws-hairspring'),
  weightA: q<SVGGElement>('#ws-weight-a'),
  weightB: q<SVGGElement>('#ws-weight-b'),
  referenceRotor: q<SVGGElement>('#ws-reference-rotor'),
  referenceSpring: q<SVGPathElement>('#ws-reference-spring'),
  handHour: q<SVGGElement>('#ws-hand-hour'),
  handMinute: q<SVGGElement>('#ws-hand-minute'),
  energy: q<HTMLParagraphElement>('#ws-energy'),
  amplitude: q<HTMLParagraphElement>('#ws-amplitude'),
  beats: q<HTMLParagraphElement>('#ws-beats'),
  rhythm: q<HTMLParagraphElement>('#ws-rhythm'),
  caseLabel: q<HTMLParagraphElement>('#ws-case-label'),
  caseTitle: q<HTMLHeadingElement>('#ws-case-title'),
  caseBrief: q<HTMLParagraphElement>('#ws-case-brief'),
  drift: q<HTMLParagraphElement>('#ws-drift'),
  status: q<HTMLParagraphElement>('#ws-status'),
  hintNote: q<HTMLParagraphElement>('#ws-hint-note'),
  hintBtn: q<HTMLButtonElement>('#ws-hint'),
  hintList: q<HTMLOListElement>('#ws-hint-list'),
  success: q<HTMLDivElement>('#ws-success'),
  successTitle: q<HTMLParagraphElement>('#ws-success-title'),
  successCopy: q<HTMLParagraphElement>('#ws-success-copy'),
  windTurn: q<HTMLButtonElement>('#ws-wind-turn'),
  start: q<HTMLButtonElement>('#ws-start'),
  connect: q<HTMLButtonElement>('#ws-connect'),
  restoreImpulse: q<HTMLButtonElement>('#ws-restore-impulse'),
  weightIn: q<HTMLButtonElement>('#ws-weight-in'),
  weightOut: q<HTMLButtonElement>('#ws-weight-out'),
  reset: q<HTMLButtonElement>('#ws-reset'),
  next: q<HTMLButtonElement>('#ws-next'),
  again: q<HTMLButtonElement>('#ws-again'),
  tabs: Array.from(document.querySelectorAll<HTMLButtonElement>('.ws-tab')),
  symptoms: {
    energy: q<HTMLLIElement>('#ws-sym-energy'),
    transmission: q<HTMLLIElement>('#ws-sym-transmission'),
    balance: q<HTMLLIElement>('#ws-sym-balance'),
    escapement: q<HTMLLIElement>('#ws-sym-escapement'),
    rhythm: q<HTMLLIElement>('#ws-sym-rhythm'),
  },
};

const workshopSessions: Record<ScenarioId, WorkshopSession> = {
  energy: new WorkshopSession('energy'),
  transmission: new WorkshopSession('transmission'),
  impulse: new WorkshopSession('impulse'),
  rhythm: new WorkshopSession('rhythm'),
};
let activeScenario: ScenarioId = 'energy';
let workshopSession = workshopSessions[activeScenario];
let workshopHintLevel = 0;
let workshopInView = false;
let lastWorkshopBeatSerial = 0;
let lastWorkshopStatus = '';

function setSymptom(li: HTMLLIElement, ok: boolean, text: string): void {
  li.dataset.ok = String(ok);
  setText(li.querySelector('.ws-sym-text') ?? li, text);
}

function workshopStatusText(snap: ReturnType<WatchEngine['snapshot']>): string {
  const ticks = snap.tickCount;
  const moving = balanceMoving(snap);
  switch (activeScenario) {
    case 'energy':
      if (snap.budget <= 0.005) {
        return 'The spring is empty. Wind it a turn to give the watch something to work with.';
      }
      if (!moving && ticks === 0) {
        return 'Energy is stored. Start the balance and see whether the swing keeps itself going.';
      }
      return 'The balance is swinging. Each beat is feeding it a small push.';
    case 'transmission':
      if (snap.faults.disconnectedTrain) {
        return 'The drive stops at the coupling. Something is not touching.';
      }
      if (!moving && ticks === 0) {
        return 'The coupling is touching now. The balance still needs a start.';
      }
      return 'The train is turning and the beats are counting.';
    case 'impulse':
      if (snap.faults.missingImpulse) {
        if (snap.oscillator.amplitude <= 0.01) {
          return 'Start the balance and watch how long the swing lasts.';
        }
        return 'The swing is fading. Nothing is pushing it back.';
      }
      if (ticks === 0) {
        return 'The lever is seated. The balance needs a nudge to get going again.';
      }
      return 'Each beat is pushing the balance now. The swing is holding.';
    case 'rhythm': {
      const error = relativeFrequencyError(snap.oscillator.frequencyHz);
      if (Math.abs(error) <= RHYTHM_TOLERANCE) {
        return 'In step with the reference. The hands now count the same seconds.';
      }
      return error > 0
        ? 'Running too fast. The balance is turning more often than the reference.'
        : 'Running too slow. The balance is turning less often than the reference.';
    }
  }
}

function renderWorkshop(): void {
  if (workshopSession.solved) {
    // The success card and the repaired state carry the message.
    return;
  }
  const snap = workshopSession.snapshot();
  const status = workshopStatusText(snap);
  if (status !== lastWorkshopStatus) {
    lastWorkshopStatus = status;
    workshopUI.status.textContent = status;
  }
  void snap;
}

/** Update every workshop element from the active session's snapshot. */
function renderWorkshopFrame(): void {
  const snap = workshopSession.snapshot();
  const L = WORKSHOP_LAYOUT;
  const pct = percentStr(snap.budget);

  setText(workshopUI.energy, `${pct}%`);
  setText(workshopUI.amplitude, `${percentStr(snap.oscillator.amplitude)}%`);
  setText(workshopUI.beats, String(snap.tickCount));
  const freq = snap.oscillator.frequencyHz;
  const freqError = relativeFrequencyError(freq);
  setText(workshopUI.rhythm, snap.oscillator.amplitude > 0 ? `${freq.toFixed(2)} /s` : '—');

  // Winding: the crown follows the stored energy, the spring tightens in the barrel.
  setTransform(
    workshopUI.crown,
    `translate(${L.crown.x} ${L.crown.y}) rotate(${(snap.budget * 720).toFixed(1)})`,
  );
  updateSpringPath(workshopUI.spring, snap.budget, 50, 14, 9);

  // The going train only turns when the simulation commits beats.
  setTransform(workshopUI.barrel, `rotate(${snap.gears.barrelDeg.toFixed(2)})`);
  setTransform(workshopUI.centre, `rotate(${snap.gears.centreDeg.toFixed(2)})`);
  setTransform(workshopUI.third, `rotate(${snap.gears.thirdDeg.toFixed(2)})`);
  setTransform(workshopUI.fourth, `rotate(${snap.gears.fourthDeg.toFixed(2)})`);
  setTransform(workshopUI.escape, `rotate(${snap.gears.escapeDeg.toFixed(2)})`);

  // Coupling: follows the pointer while dragged, otherwise reports the fault state.
  const connected = !snap.faults.disconnectedTrain;
  const offset = connected ? 0 : 1;
  const coupSlide = couplingDragging ? 1 - couplingProgress : offset;
  setTransform(
    workshopUI.coupling,
    `translate(${(L.coupling.x + L.coupling.slide.x * coupSlide).toFixed(2)} ${(L.coupling.y + L.coupling.slide.y * coupSlide).toFixed(2)})`,
  );

  // Balance, hairspring and the two rim weights.
  setTransform(workshopUI.balance, `rotate(${(snap.oscillator.displacement * 42).toFixed(2)})`);
  workshopUI.hairspring.setAttribute(
    'd',
    spiralPath(0, 0, 5.2, 9, 46, 20, snap.oscillator.displacement * 1.1),
  );
  const inertia = snap.oscillator.inertiaFactor;
  const weightRadius = workshopWeightRadius(inertia);
  setTransform(workshopUI.weightA, `translate(0 ${(-weightRadius).toFixed(1)})`);
  setTransform(workshopUI.weightB, `translate(0 ${weightRadius.toFixed(1)})`);
  const weightValue = Math.round(
    ((inertia - WORKSHOP_INERTIA.min) / (WORKSHOP_INERTIA.max - WORKSHOP_INERTIA.min)) * 100,
  );
  for (const weight of [workshopUI.weightA, workshopUI.weightB]) {
    weight.setAttribute('aria-valuenow', String(weightValue));
    weight.setAttribute(
      'aria-valuetext',
      inertia === 1 ? 'Nominal position' : inertia > 1 ? 'Too far out: slow' : 'Too far in: fast',
    );
  }

  // Impulse lever: lifted when the push is missing, seated when restored.
  const impulseOn = !snap.faults.missingImpulse;
  const leverProgress = impulseOn ? 1 : leverDragging ? leverDragProgress : 0;
  setTransform(workshopUI.lever, `rotate(${(-19 * (1 - leverProgress)).toFixed(2)})`);

  // The reference oscillator is fixed at the nominal rhythm from simulation time.
  const refSwing = Math.sin(Math.PI * 2 * 2.5 * snap.simTime) * 0.86;
  setTransform(workshopUI.referenceRotor, `rotate(${(refSwing * 44).toFixed(2)})`);
  workshopUI.referenceSpring.setAttribute('d', spiralPath(0, 0, 4.6, 6, 18, 20, refSwing));

  // The dial counts the beats that actually happened.
  setTransform(workshopUI.handHour, `rotate(${snap.hands.hoursDialDeg.toFixed(2)})`);
  setTransform(workshopUI.handMinute, `rotate(${snap.hands.minutesDialDeg.toFixed(2)})`);

  // Symptoms: wording first, indicator second, never colour alone.
  const hasEnergy = snap.budget > 0.005;
  setSymptom(
    workshopUI.symptoms.energy,
    hasEnergy,
    hasEnergy ? `Spring: ${pct}% stored` : 'Spring: empty',
  );
  setSymptom(
    workshopUI.symptoms.transmission,
    connected && snap.tickCount > 0,
    !connected
      ? 'Drive: stops at the coupling'
      : snap.tickCount > 0
        ? 'Drive: reaching the escapement'
        : 'Drive: connected, wheels still',
  );
  setSymptom(
    workshopUI.symptoms.balance,
    balanceMoving(snap),
    balanceMoving(snap) ? 'Balance: swinging' : 'Balance: still',
  );
  setSymptom(
    workshopUI.symptoms.escapement,
    snap.tickCount > 0,
    snap.tickCount > 0
      ? `Escape wheel: stepping (${snap.tickCount})`
      : 'Escape wheel: not stepping',
  );
  const rhythmOk = snap.status === 'running' && Math.abs(freqError) <= RHYTHM_TOLERANCE;
  const rhythmText =
    snap.oscillator.amplitude <= 0
      ? 'Rhythm: nothing to measure'
      : snap.status !== 'running'
        ? 'Rhythm: not ticking'
        : rhythmOk
          ? `Rhythm: ${freq.toFixed(2)} /s, on the reference`
          : `Rhythm: ${freq.toFixed(2)} /s, ${freqError > 0 ? 'too fast' : 'too slow'}`;
  setSymptom(workshopUI.symptoms.rhythm, rhythmOk, rhythmText);

  if (activeScenario === 'rhythm' && snap.oscillator.amplitude > 0) {
    workshopUI.drift.hidden = false;
    workshopUI.drift.textContent = describeDrift(freq).text;
  } else {
    workshopUI.drift.hidden = true;
  }

  renderWorkshop();
}

function workshopWeightRadius(inertia: number): number {
  const t = (inertia - WORKSHOP_INERTIA.min) / (WORKSHOP_INERTIA.max - WORKSHOP_INERTIA.min);
  const { min, max } = WORKSHOP_WEIGHT_RADIUS;
  return min + Math.min(1, Math.max(0, t)) * (max - min);
}

function resetWorkshopHint(): void {
  workshopHintLevel = 0;
  workshopUI.hintList.innerHTML = '';
  workshopUI.hintBtn.disabled = false;
  workshopUI.hintBtn.setAttribute('aria-expanded', 'false');
  workshopUI.hintBtn.textContent = 'Give me a hint';
  workshopUI.hintNote.hidden = false;
}

/**
 * The whole plate stays in view at every width. On narrow screens the labels
 * are scaled up in viewBox units so they still render at about 11 px on screen
 * without cropping the mechanism into a confusing close-up.
 */
const WORKSHOP_FULL_VIEW = '0 0 760 470';

function updateWorkshopViewport(): void {
  const view = WORKSHOP_FULL_VIEW;
  workshopUI.svg.setAttribute('viewBox', view);
  const viewWidth = 760;
  const shownWidth = workshopUI.svg.clientWidth || 358;
  const size = Math.min(24, Math.max(6, (10.5 * viewWidth) / shownWidth));
  workshopUI.svg.style.setProperty('--ws-label-size', `${size.toFixed(1)}px`);
}
window.addEventListener('resize', updateWorkshopViewport);

function applyScenarioChrome(): void {
  const copy = SCENARIO_COPY[activeScenario];
  workshopUI.root.dataset.scenario = activeScenario;
  updateWorkshopViewport();
  const solved = workshopSession.solved;
  workshopUI.caseLabel.textContent = solved ? `${copy.label} · repaired` : copy.label;
  workshopUI.caseTitle.textContent = solved ? copy.solvedTitle : copy.title;
  workshopUI.caseBrief.textContent = copy.brief;

  for (const tab of workshopUI.tabs) {
    const active = tab.dataset.scenario === activeScenario;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-pressed', String(active));
    const done = workshopSessions[tab.dataset.scenario as ScenarioId].solved;
    tab.classList.toggle('is-solved', done);
  }

  const show = (el: HTMLButtonElement, visible: boolean): void => {
    el.hidden = !visible;
  };
  show(workshopUI.windTurn, activeScenario === 'energy');
  show(workshopUI.start, activeScenario !== 'rhythm');
  show(workshopUI.connect, activeScenario === 'transmission');
  show(workshopUI.restoreImpulse, activeScenario === 'impulse');
  show(workshopUI.weightIn, activeScenario === 'rhythm');
  show(workshopUI.weightOut, activeScenario === 'rhythm');

  // Rim weights are only interactive in the timing case.
  const weightsActive = activeScenario === 'rhythm';
  for (const weight of [workshopUI.weightA, workshopUI.weightB]) {
    weight.setAttribute('tabindex', weightsActive ? '0' : '-1');
    weight.setAttribute('aria-hidden', String(!weightsActive));
  }

  workshopUI.root.classList.toggle('is-solved', workshopSession.solved);
  workshopUI.success.hidden = !workshopSession.solved;
  if (workshopSession.solved) {
    const copy = SCENARIO_COPY[activeScenario];
    workshopUI.successTitle.textContent = copy.successTitle;
    workshopUI.successCopy.textContent = copy.successCopy;
    workshopUI.next.textContent =
      activeScenario === 'rhythm' ? 'Go to the finished watch' : 'Next case';
    workshopUI.status.textContent = 'Repaired. The movement is running on its own.';
  sound.success();
    lastWorkshopStatus = '';
  }
}

function selectScenario(id: ScenarioId): void {
  activeScenario = id;
  workshopSession = workshopSessions[id];
  lastWorkshopBeatSerial = workshopSession.snapshot().beatSerial;
  lastWorkshopStatus = '';
  resetWorkshopHint();
  applyScenarioChrome();
  renderWorkshopFrame();
}

function resetActiveScenario(): void {
  workshopSession.reset();
  lastWorkshopBeatSerial = workshopSession.snapshot().beatSerial;
  lastWorkshopStatus = '';
  resetWorkshopHint();
  applyScenarioChrome();
  renderWorkshopFrame();
}

function solveScenario(): void {
  const copy = SCENARIO_COPY[activeScenario];
  applyScenarioChrome();
  workshopUI.successTitle.textContent = copy.successTitle;
  workshopUI.successCopy.textContent = copy.successCopy;
  workshopUI.status.textContent = 'Repaired. The movement is running on its own.';
  sound.success();
  for (const tab of workshopUI.tabs) {
    if (tab.dataset.scenario === activeScenario) tab.classList.add('is-solved');
  }
}

for (const tab of workshopUI.tabs) {
  tab.addEventListener('click', () => selectScenario(tab.dataset.scenario as ScenarioId));
}

workshopUI.windTurn.addEventListener('click', () => {
  workshopSession.wind(WIND_TURN_FRACTION);
  sound.wind();
});
workshopUI.start.addEventListener('click', () => {
  workshopSession.nudgeBalance();
  sound.clunk();
});
workshopUI.connect.addEventListener('click', () => {
  workshopSession.setConnected(true);
  sound.latch();
});
workshopUI.restoreImpulse.addEventListener('click', () => {
  workshopSession.setImpulse(true);
  sound.latch();
});
workshopUI.weightIn.addEventListener('click', () => {
  workshopSession.adjustInertia(-0.02);
  sound.ratchet();
});
workshopUI.weightOut.addEventListener('click', () => {
  workshopSession.adjustInertia(0.02);
  sound.ratchet();
});
workshopUI.reset.addEventListener('click', resetActiveScenario);
workshopUI.again.addEventListener('click', resetActiveScenario);
workshopUI.next.addEventListener('click', () => {
  if (activeScenario === 'rhythm') {
    q<HTMLElement>('#finale').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    return;
  }
  const index = SCENARIO_ORDER.indexOf(activeScenario);
  const next = SCENARIO_ORDER[index + 1];
  if (next) selectScenario(next);
});

workshopUI.hintBtn.addEventListener('click', () => {
  const hints = SCENARIO_COPY[activeScenario].hints;
  if (workshopHintLevel >= hints.length) return;
  const hint = hints[workshopHintLevel];
  if (!hint) return;
  const li = document.createElement('li');
  li.textContent = hint;
  workshopUI.hintList.append(li);
  workshopHintLevel += 1;
  workshopUI.hintBtn.setAttribute('aria-expanded', 'true');
  workshopUI.hintNote.hidden = true;
  if (workshopHintLevel >= hints.length) {
    workshopUI.hintBtn.disabled = true;
    workshopUI.hintBtn.textContent = 'Those are all the hints';
  } else {
    workshopUI.hintBtn.textContent = `Another hint (${workshopHintLevel} of ${hints.length} used)`;
  }
});

// ------------------------------------------------------------ workshop: direct manipulation

function workshopSvgPoint(evt: PointerEvent): { x: number; y: number } {
  const pt = workshopUI.svg.createSVGPoint();
  pt.x = evt.clientX;
  pt.y = evt.clientY;
  const ctm = workshopUI.svg.getScreenCTM();
  if (!ctm) return { x: 0, y: 0 };
  const p = pt.matrixTransform(ctm.inverse());
  return { x: p.x, y: p.y };
}

// Crown: drag around it to wind (all cases, winding is always part of the watch).
let wsCrownDragging = false;
let wsCrownAngle = 0;

workshopUI.crownOrbit.addEventListener('pointerdown', (evt) => {
  wsCrownDragging = true;
  workshopUI.crownOrbit.setPointerCapture(evt.pointerId);
  const p = workshopSvgPoint(evt);
  wsCrownAngle = Math.atan2(p.y - WORKSHOP_LAYOUT.crown.y, p.x - WORKSHOP_LAYOUT.crown.x);
});
workshopUI.crownOrbit.addEventListener('pointermove', (evt) => {
  if (!wsCrownDragging) return;
  const p = workshopSvgPoint(evt);
  const next = Math.atan2(p.y - WORKSHOP_LAYOUT.crown.y, p.x - WORKSHOP_LAYOUT.crown.x);
  let delta = next - wsCrownAngle;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  wsCrownAngle = next;
  // Two full turns of the crown fill the spring.
  const budgetDelta = delta / (Math.PI * (WIND_DEGREES_FULL / 360));
  if (budgetDelta > 0) {
    workshopSession.wind(Math.min(budgetDelta, 0.12));
    sound.wind();
  }
});
const endWorkshopCrownDrag = (evt: PointerEvent): void => {
  wsCrownDragging = false;
  try {
    workshopUI.crownOrbit.releasePointerCapture(evt.pointerId);
  } catch {
    /* pointer may already be released */
  }
};
workshopUI.crownOrbit.addEventListener('pointerup', endWorkshopCrownDrag);
workshopUI.crownOrbit.addEventListener('pointercancel', endWorkshopCrownDrag);
workshopUI.crownOrbit.addEventListener('keydown', (evt) => {
  if (evt.key === 'ArrowUp' || evt.key === 'ArrowRight' || evt.key === 'Enter' || evt.key === ' ') {
    evt.preventDefault();
    workshopSession.wind(0.06);
    sound.wind();
  }
});

// Coupling: drag it into mesh; an interrupted drag falls back out.
let couplingDragging = false;
let couplingProgress = 0;
let couplingStart: { pointerId: number; x: number; y: number } | null = null;

function couplingProgressFrom(evt: PointerEvent): number {
  if (!couplingStart) return couplingProgress;
  const dx = evt.clientX - couplingStart.x;
  const dy = evt.clientY - couplingStart.y;
  // The engaged position is up and to the right of the slipped-out one.
  return Math.min(1, Math.max(0, (dx * 0.78 - dy * 0.62) / 38));
}

workshopUI.coupling.addEventListener('pointerdown', (evt) => {
  if (!workshopSession.snapshot().faults.disconnectedTrain) return;
  couplingDragging = true;
  couplingProgress = 0;
  couplingStart = { pointerId: evt.pointerId, x: evt.clientX, y: evt.clientY };
  workshopUI.coupling.setPointerCapture(evt.pointerId);
});
workshopUI.coupling.addEventListener('pointermove', (evt) => {
  if (!couplingDragging) return;
  couplingProgress = couplingProgressFrom(evt);
});
const endCouplingDrag = (evt: PointerEvent): void => {
  if (!couplingDragging) return;
  couplingDragging = false;
  if (couplingProgress > 0.5) workshopSession.setConnected(true);
  couplingProgress = 0;
  couplingStart = null;
  try {
    workshopUI.coupling.releasePointerCapture(evt.pointerId);
  } catch {
    /* pointer may already be released */
  }
};
workshopUI.coupling.addEventListener('pointerup', endCouplingDrag);
workshopUI.coupling.addEventListener('pointercancel', endCouplingDrag);
workshopUI.coupling.addEventListener('keydown', (evt) => {
  if (evt.key === 'ArrowRight' || evt.key === 'ArrowUp' || evt.key === 'Enter' || evt.key === ' ') {
    evt.preventDefault();
    workshopSession.setConnected(true);
  }
});

// Impulse lever: drag down to seat it; releasing early lets it spring back.
let leverDragging = false;
let leverDragProgress = 0;
let leverStartY = 0;

workshopUI.lever.addEventListener('pointerdown', (evt) => {
  if (!workshopSession.snapshot().faults.missingImpulse) return;
  leverDragging = true;
  leverDragProgress = 0;
  leverStartY = evt.clientY;
  workshopUI.lever.setPointerCapture(evt.pointerId);
});
workshopUI.lever.addEventListener('pointermove', (evt) => {
  if (!leverDragging) return;
  leverDragProgress = Math.min(1, Math.max(0, (evt.clientY - leverStartY) / 30));
});
const endLeverDrag = (evt: PointerEvent): void => {
  if (!leverDragging) return;
  leverDragging = false;
  if (leverDragProgress > 0.5) workshopSession.setImpulse(true);
  leverDragProgress = 0;
  try {
    workshopUI.lever.releasePointerCapture(evt.pointerId);
  } catch {
    /* pointer may already be released */
  }
};
workshopUI.lever.addEventListener('pointerup', endLeverDrag);
workshopUI.lever.addEventListener('pointercancel', endLeverDrag);
workshopUI.lever.addEventListener('keydown', (evt) => {
  if (evt.key === 'ArrowDown' || evt.key === 'Enter' || evt.key === ' ') {
    evt.preventDefault();
    workshopSession.setImpulse(true);
  }
});

// Rim weights: drag radially; keyboard steps in 0.02. Only live in the timing case.
for (const weight of [workshopUI.weightA, workshopUI.weightB]) {
  let dragging = false;
  const onMove = (evt: PointerEvent): void => {
    if (!dragging) return;
    const p = workshopSvgPoint(evt);
    const r = Math.hypot(p.x - WORKSHOP_LAYOUT.balance.x, p.y - WORKSHOP_LAYOUT.balance.y);
    const t =
      (r - WORKSHOP_WEIGHT_RADIUS.min) / (WORKSHOP_WEIGHT_RADIUS.max - WORKSHOP_WEIGHT_RADIUS.min);
    workshopSession.setInertia(
      WORKSHOP_INERTIA.min + t * (WORKSHOP_INERTIA.max - WORKSHOP_INERTIA.min),
    );
  };
  const onEnd = (evt: PointerEvent): void => {
    if (!dragging) return;
    dragging = false;
    try {
      weight.releasePointerCapture(evt.pointerId);
    } catch {
      /* pointer may already be released */
    }
  };
  weight.addEventListener('pointerdown', (evt) => {
    if (activeScenario !== 'rhythm') return;
    dragging = true;
    weight.setPointerCapture(evt.pointerId);
    evt.preventDefault();
  });
  weight.addEventListener('pointermove', onMove);
  weight.addEventListener('pointerup', onEnd);
  weight.addEventListener('pointercancel', onEnd);
  weight.addEventListener('keydown', (evt) => {
    if (activeScenario !== 'rhythm') return;
    if (evt.key === 'ArrowUp' || evt.key === 'ArrowRight') {
      evt.preventDefault();
      workshopSession.adjustInertia(0.02);
    } else if (evt.key === 'ArrowDown' || evt.key === 'ArrowLeft') {
      evt.preventDefault();
      workshopSession.adjustInertia(-0.02);
    }
  });
}

// ------------------------------------------------------------ the finale

const finaleUI = {
  root: q<HTMLDivElement>('#finale'),
  svg: q<SVGSVGElement>('#finale-svg'),
  barrel: q<SVGGElement>('#fin-barrel'),
  spring: q<SVGPathElement>('#fin-spring'),
  centre: q<SVGGElement>('#fin-centre'),
  third: q<SVGGElement>('#fin-third'),
  fourth: q<SVGGElement>('#fin-fourth'),
  escape: q<SVGGElement>('#fin-escape'),
  fork: q<SVGGElement>('#fin-fork'),
  balance: q<SVGGElement>('#fin-balance'),
  hairspring: q<SVGPathElement>('#fin-hairspring'),
  hour: q<SVGGElement>('#fin-hour'),
  minute: q<SVGGElement>('#fin-minute'),
  seconds: q<SVGGElement>('#fin-seconds'),
  path: q<SVGPathElement>('#finale-path'),
  note: q<HTMLParagraphElement>('#finale-note'),
  prompt: q<HTMLParagraphElement>('#finale-prompt'),
  pause: q<HTMLButtonElement>('#finale-pause'),
  pathBtn: q<HTMLButtonElement>('#finale-path-btn'),
  crown: q<HTMLButtonElement>('#finale-crown'),
  setBack: q<HTMLButtonElement>('#finale-set-back'),
  setFwd: q<HTMLButtonElement>('#finale-set-fwd'),
  setNote: q<HTMLParagraphElement>('#finale-set-note'),
  parts: Array.from(document.querySelectorAll<HTMLButtonElement>('.finale__part')),
};

const FINALE_NOTES: Record<string, string> = {
  spring:
    'The mainspring is a coiled ribbon of steel inside the barrel. Winding packs energy into it, and it pushes back for about two days.',
  gears:
    'The wheels and pinions pass the turn along and change its speed at every pair. The barrel turns once in about seven hours, while the escape wheel turns once every six seconds.',
  escapement:
    'The escape wheel has 15 teeth. On each beat the escapement lets the wheel move forward 12°, half the distance from one tooth to the next, and then locks it again.',
  balance:
    'The balance swings back and forth 2.5 times a second, which makes five beats a second. The hairspring pulls it back toward the middle each time.',
  hands:
    'The hands are driven by the slow end of the same train. Five beats make one second, and the hands count those seconds into minutes and hours.',
};

const finaleEngine = new WatchEngine();
let finalePaused = false;
let finaleInView = false;
let lastFinaleBeatSerial = 0;
let finaleCrownOut = false;

const FINALE_CROWN_IN_NOTE =
  'With the crown out you can move the hands. The balance, the train and the small seconds keep running, this movement does not stop the watch while you set it.';
const FINALE_CROWN_OUT_NOTE =
  'The crown is out. Move the hour and minute hands and watch the small seconds: it keeps stepping, because setting the time on this movement does not stop the watch.';

/** Crown pushed in: winding mode. Crown out: setting mode, hands only. */
function setFinaleCrown(out: boolean): void {
  finaleCrownOut = out;
  finaleEngine.setCrownMode(out ? 'set' : 'wind');
  finaleUI.crown.setAttribute('aria-pressed', String(out));
  finaleUI.crown.textContent = out ? 'Push the crown back in' : 'Pull the crown out';
  finaleUI.setBack.hidden = !out;
  finaleUI.setFwd.hidden = !out;
  finaleUI.setNote.textContent = out ? FINALE_CROWN_OUT_NOTE : FINALE_CROWN_IN_NOTE;
}

function resetFinale(): void {
  finaleEngine.reset();
  finaleEngine.wind(0.92);
  finaleEngine.start();
  finalePaused = false;
  lastFinaleBeatSerial = 0;
  finaleUI.pause.setAttribute('aria-pressed', 'false');
  finaleUI.pause.textContent = 'Pause';
  setFinaleCrown(false);
}

function selectFinalePart(part: string): void {
  finaleUI.root.dataset.part = part;
  for (const btn of finaleUI.parts) {
    const active = btn.dataset.part === part;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
  finaleUI.note.textContent = FINALE_NOTES[part] ?? '';
}

for (const btn of finaleUI.parts) {
  btn.addEventListener('click', () => selectFinalePart(btn.dataset.part ?? 'hands'));
}

finaleUI.pause.addEventListener('click', () => {
  finalePaused = !finalePaused;
  if (finalePaused) finaleEngine.pause();
  else finaleEngine.resume();
  finaleUI.pause.setAttribute('aria-pressed', String(finalePaused));
  finaleUI.pause.textContent = finalePaused ? 'Resume' : 'Pause';
  finaleUI.prompt.textContent = finalePaused
    ? 'Paused. Every part is exactly where the last beat left it.'
    : 'Pick a part to see its job.';
});

function playEnergyPath(): void {
  const path = finaleUI.path;
  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length}`;
  gsap.killTweensOf(path);
  if (reducedMotion) {
    path.style.strokeDashoffset = '0';
    path.style.opacity = '0.9';
    return;
  }
  gsap.fromTo(
    path,
    { strokeDashoffset: length, opacity: 1 },
    {
      strokeDashoffset: 0,
      opacity: 1,
      duration: 2.2,
      ease: 'power1.inOut',
      onComplete: () => {
        gsap.to(path, { opacity: 0.3, duration: 1.1, delay: 0.5 });
      },
    },
  );
}

finaleUI.pathBtn.addEventListener('click', playEnergyPath);
finaleUI.crown.addEventListener('click', () => setFinaleCrown(!finaleCrownOut));
finaleUI.setBack.addEventListener('click', () => finaleEngine.setHands(-3600));
finaleUI.setFwd.addEventListener('click', () => finaleEngine.setHands(3600));

function renderFinale(): void {
  const snap = finaleEngine.snapshot();
  const L = FINALE_LAYOUT;
  setTransform(
    finaleUI.barrel,
    `translate(${L.barrel.x} ${L.barrel.y}) rotate(${snap.gears.barrelDeg.toFixed(2)})`,
  );
  updateSpringPath(finaleUI.spring, snap.budget, 42, 18, 10);
  setTransform(
    finaleUI.centre,
    `translate(${L.centre.x} ${L.centre.y}) rotate(${snap.gears.centreDeg.toFixed(2)})`,
  );
  setTransform(
    finaleUI.third,
    `translate(${L.third.x} ${L.third.y}) rotate(${snap.gears.thirdDeg.toFixed(2)})`,
  );
  setTransform(
    finaleUI.fourth,
    `translate(${L.fourth.x} ${L.fourth.y}) rotate(${snap.gears.fourthDeg.toFixed(2)})`,
  );
  setTransform(
    finaleUI.escape,
    `translate(${L.escape.x} ${L.escape.y}) rotate(${snap.gears.escapeDeg.toFixed(2)})`,
  );
  setTransform(
    finaleUI.fork,
    `translate(${L.fork.x} ${L.fork.y}) rotate(${(snap.oscillator.displacement * 7).toFixed(2)})`,
  );
  setTransform(
    finaleUI.balance,
    `translate(${L.balance.x} ${L.balance.y}) rotate(${(snap.oscillator.displacement * 42).toFixed(2)})`,
  );
  finaleUI.hairspring.setAttribute(
    'd',
    spiralPath(0, 0, 5.4, 12, 50, 20, snap.oscillator.displacement * 0.9),
  );
  finaleUI.hairspring.setAttribute('transform', `translate(${L.balance.x} ${L.balance.y})`);
  setTransform(finaleUI.hour, `rotate(${snap.hands.hoursDialDeg.toFixed(2)})`);
  setTransform(finaleUI.minute, `rotate(${snap.hands.minutesDialDeg.toFixed(2)})`);
  setTransform(finaleUI.seconds, `rotate(${snap.hands.secondsDialDeg.toFixed(2)})`);
}

// ------------------------------------------------------------------ watch part inspection

const PART_VIEWS: Record<string, { viewBox: string; note: string }> = {
  barrel: {
    viewBox: '600 140 300 220',
    note: 'The barrel holds the mainspring. Its teeth push the centre wheel, so this is where the stored energy enters the train.',
  },
  centre: {
    viewBox: '700 190 260 240',
    note: 'The centre wheel turns slowly and carries the minute hand through a small set of gears under the dial.',
  },
  escape: {
    viewBox: '780 160 300 300',
    note: 'The escape wheel has 15 teeth. It steps 12° on average per beat and locks again between beats.',
  },
  balance: {
    viewBox: '820 250 240 240',
    note: 'The balance and hairspring set the rhythm. Each full oscillation gives two beats, or two escape-wheel steps.',
  },
};

const watchPartMap: Record<string, string> = {
  barrel: '#m-barrel',
  centre: '#m-centre',
  escape: '#m-escape',
  balance: '#m-balance',
};

function clearPartHighlight(): void {
  for (const sel of Object.values(watchPartMap)) {
    document.querySelector(sel)?.classList.remove('is-inspected');
  }
  for (const chip of document.querySelectorAll<HTMLButtonElement>('.part-chip')) {
    chip.setAttribute('aria-pressed', 'false');
    chip.classList.remove('is-active');
  }
}

function inspectPart(part: string): void {
  const cfg = PART_VIEWS[part];
  if (!cfg) return;
  clearPartHighlight();
  watchUI.stage.dataset.view = part;
  watchUI.svg.setAttribute('viewBox', cfg.viewBox);
  watchUI.note.textContent = cfg.note;
  document.querySelector(watchPartMap[part] ?? '')?.classList.add('is-inspected');
  for (const chip of document.querySelectorAll<HTMLButtonElement>('.part-chip')) {
    const active = chip.dataset.part === part;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
  }
  for (const btn of document.querySelectorAll<HTMLButtonElement>('.watch-inspect button')) {
    btn.classList.remove('is-active');
    if (btn.dataset.view !== 'reset') btn.setAttribute('aria-pressed', 'false');
  }
}

for (const chip of document.querySelectorAll<HTMLButtonElement>('.part-chip')) {
  chip.addEventListener('click', () => inspectPart(chip.dataset.part ?? 'barrel'));
}
for (const [part, sel] of Object.entries(watchPartMap)) {
  document.querySelector(sel)?.addEventListener('click', () => inspectPart(part));
}

// ------------------------------------------------------------------ main render

function render(): void {
  const snap = engine.snapshot();

  // Opening watch
  renderHero(snap);

  // Beat 1
  const budget = snap.budget;
  const pct = percentStr(budget);
  setText(winding.percent, pct);
  winding.fill.style.width = `${pct}%`;
  winding.gauge.setAttribute('aria-valuenow', pct);
  winding.orbit.setAttribute('aria-valuenow', pct);
  const shownDeg = windShown * 720;
  setTransform(
    winding.crown,
    `translate(${WINDING_CROWN_CENTRE.x} ${WINDING_CROWN_CENTRE.y}) rotate(${shownDeg.toFixed(2)})`,
  );
  setTransform(winding.ratchet, `translate(474 138) rotate(${shownDeg.toFixed(2)})`);
  setTransform(winding.click, `rotate(${(-17 * pawlKick).toFixed(2)} 552 88)`);
  if (Math.abs(windShown - lastSpringBudget) > 0.0006) {
    lastSpringBudget = windShown;
    updateSpringPath(winding.spring, windShown, 86, 32, 24);
  }
  const energyStatus =
    budget >= 0.999
      ? 'Fully wound. This is as tight as it goes.'
      : budget <= 0.001
        ? 'The spring is relaxed. Nothing is stored yet.'
        : budget > 0.65
          ? 'Nearly full. The coils are packed tight around the centre shaft.'
          : 'Energy is stored. Nothing is moving yet.';
  setText(winding.status, energyStatus);

  // Beat 2
  renderLab();

  // Beat 3
  renderCatch(snap);

  // Beat 4
  if (!balanceDragging) {
    setTransform(rhythm.rotor, `rotate(${(snap.oscillator.displacement * 56).toFixed(2)})`);
  }
  setTransform(rhythm.escape, `rotate(${snap.gears.escapeDeg})`);
  setText(rhythm.beats, String(snap.tickCount));
  const f = snap.oscillator.frequencyHz;
  setText(rhythm.rate, `${f.toFixed(2)} oscillations per second`);
  const stiffness = snap.oscillator.stiffnessFactor;
  balanceSpring.setAttribute(
    'd',
    spiralPath(
      0,
      0,
      Math.max(4, 7.2 * (0.55 + 0.45 * stiffness)),
      18,
      Math.min(140, 132 * Math.sqrt(stiffness)),
      30,
      snap.oscillator.displacement * 1.1,
    ),
  );
  // Movable rim weights: the further out they sit, the slower the rhythm.
  const weightR = 112 + ((snap.oscillator.inertiaFactor - 0.9) / 0.2) * 52;
  setTransform(rhythmRef.weightA, `translate(0 ${(-weightR).toFixed(1)})`);
  setTransform(rhythmRef.weightB, `translate(0 ${weightR.toFixed(1)})`);

  // Reference oscillator: fixed at the nominal rhythm so the two can be compared.
  const refSwing = Math.sin(Math.PI * 2 * 2.5 * snap.simTime) * 0.86;
  setTransform(rhythmRef.rotor, `rotate(${(refSwing * 48).toFixed(2)})`);
  rhythmRef.spring.setAttribute('d', spiralPath(0, 0, 4.8, 10, 46, 20, refSwing));

  // Two springs, two jobs: the mainspring follows stored energy, the hairspring follows the beat.
  updateSpringPath(springPair.mainspring, snap.budget, 52, 18, 10);
  setTransform(springPair.balance, `rotate(${(snap.oscillator.displacement * 34).toFixed(2)})`);
  springPair.hairspring.setAttribute(
    'd',
    spiralPath(0, 0, 4.8, 12, 48, 20, snap.oscillator.displacement * 1.1),
  );

  // Beat 5
  renderWatch(snap);

  // Beat 6
  renderExperiment(snap);
  renderGears();
  // The workshop and the finale are independent engines; only draw them while
  // their section is near the viewport.
  if (workshopInView) renderWorkshopFrame();
  if (finaleInView) renderFinale();
  setText(watchUI.reference, formatClock(snap.referenceTime));

  refreshEmptyHints(budget);

  // Audio is driven by committed simulation events only.
  if (snap.beatSerial > lastBeatSerial) {
    const diff = snap.beatSerial - lastBeatSerial;
    if (sound.enabled && snap.catchEngaged && diff <= 2) sound.tick();
  }
  lastBeatSerial = snap.beatSerial;

  // Workshop and finale ticks follow committed beats only, and only while in view.
  if (finaleInView) {
    const finaleSnap = finaleEngine.snapshot();
    if (finaleSnap.beatSerial > lastFinaleBeatSerial) {
      const diff = finaleSnap.beatSerial - lastFinaleBeatSerial;
      if (sound.enabled && !finalePaused && diff <= 3) sound.tick();
    }
    lastFinaleBeatSerial = finaleSnap.beatSerial;
  } else if (workshopInView) {
    const wsSnap = workshopSession.snapshot();
    if (wsSnap.beatSerial > lastWorkshopBeatSerial) {
      const diff = wsSnap.beatSerial - lastWorkshopBeatSerial;
      if (sound.enabled && diff <= 3) sound.tick();
    }
    lastWorkshopBeatSerial = wsSnap.beatSerial;
  }
}

// ------------------------------------------------------------------ simulation loop

let lastFrame = performance.now();

function frame(now: number): void {
  const dt = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;

  if (!document.hidden) {
    frameDt = dt;
    stepWindVisual(dt);
    stepGearVisual(performance.now());
    if (sandboxRunning) {
      sandbox.advance(dt);
    }
    if (compareRunning) {
      compareEngine.advance(dt);
    }
    if (watchActive && !engine.paused) {
      engine.advance(dt * speed);
    }
    if (workshopInView) {
      workshopSession.advance(dt);
      if (workshopSession.solved && !workshopUI.root.classList.contains('is-solved')) {
        solveScenario();
      }
    }
    if (finaleInView && !finalePaused) {
      finaleEngine.advance(dt);
    }
  }
  render();
  requestAnimationFrame(frame);
}

document.addEventListener('visibilitychange', () => {
  lastFrame = performance.now();
});

// ------------------------------------------------------------------ navigation + reveal

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.beats-nav a'));
const chapterSections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
const sections = Array.from(
  document.querySelectorAll<HTMLElement>('.beat[data-beat], .beat--gears, .beat--repair, .hero'),
);
const progressFill = q<HTMLSpanElement>('#read-progress-fill');
const revealed = new WeakSet<Element>();

const navObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const chapter = (entry.target as HTMLElement).dataset.chapter;
      for (const link of navLinks) {
        const active = link.dataset.chapterNav === chapter;
        if (active) {
          link.setAttribute('aria-current', 'step');
          revealNavLink(link);
        } else {
          link.removeAttribute('aria-current');
        }
      }
    }
  },
  { rootMargin: '-35% 0px -55% 0px' },
);
chapterSections.forEach((section) => navObserver.observe(section));

/** Keep the active chapter chip visible when the nav strip scrolls horizontally. */
function revealNavLink(link: HTMLAnchorElement): void {
  const nav = link.closest<HTMLElement>('.beats-nav');
  if (!nav || nav.scrollWidth <= nav.clientWidth + 2) return;
  const navRect = nav.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  const centred =
    nav.scrollLeft + (linkRect.left - navRect.left) - (nav.clientWidth - linkRect.width) / 2;
  const target = Math.max(0, Math.min(nav.scrollWidth - nav.clientWidth, centred));
  if (Math.abs(target - nav.scrollLeft) > 4) {
    nav.scrollTo({ left: target, behavior: reducedMotion ? 'auto' : 'smooth' });
  }
}

// Only advance the workshop and the finale while they are on (or near) screen.
let finaleSeen = false;
const viewObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.target.id === 'repair') workshopInView = entry.isIntersecting;
      if (entry.target.id === 'finale') {
        finaleInView = entry.isIntersecting;
        if (entry.isIntersecting && !finaleSeen) {
          finaleSeen = true;
          playEnergyPath();
        }
      }
    }
  },
  { rootMargin: '160px 0px' },
);
viewObserver.observe(q('#repair'));
viewObserver.observe(q('#finale'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const section = entry.target;
      revealObserver.unobserve(section);
      if (reducedMotion || revealed.has(section)) continue;
      revealed.add(section);
      const bits = section.querySelectorAll('.beat__num, .beat__head h2, .beat__intro');
      // Text stays fully opaque: only a subtle vertical settle is animated.
      gsap.from(bits, {
        y: 12,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }
  },
  { threshold: 0.18 },
);
sections.forEach((section) => revealObserver.observe(section));

window.addEventListener(
  'scroll',
  () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressFill.style.width = `${pct}%`;
  },
  { passive: true },
);

// ------------------------------------------------------------------ init

initSpatial();
resetLab();
resetFinale();
selectFinalePart('hands');
selectScenario('energy');
renderGears();
renderTrain();
renderEscStage();
renderWorkshopFrame();
renderFinale();
render();
requestAnimationFrame(frame);

// The illustrations are injected after the first paint, so a deep link can
// land short if the browser scrolled before the page reached its full height.
// Re-align once the layout has settled.
if (window.location.hash) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const target = document.querySelector(window.location.hash);
      target?.scrollIntoView({ block: 'start' });
    });
  });
}
