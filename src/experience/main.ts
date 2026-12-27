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
  unregulatedSceneMarkup,
  watchSceneMarkup,
  windingSceneMarkup,
} from '../illustrations/scenes';
import { spiralPath } from '../illustrations/geometry/gearGeometry';
import {
  GEAR_DRIVER_CENTRE,
  compoundSceneMarkup,
  gearPlaygroundMarkup,
  repairSceneMarkup,
  shaftSideViewMarkup,
  trainSceneMarkup,
} from '../illustrations/scenes/gears';
import {
  referenceBalanceMarkup,
  regulatedMiniMarkup,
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
let sandboxStartedAt = 0;
let sandboxElapsed = 0;

let crownDragAngle = 0;
let crownDragging = false;

let balanceDragging = false;
let balanceDragAngle = 0;
let balanceDragLast = 0;

let lastBeatSerial = 0;
let lastRepairBeatSerial = 0;

// ------------------------------------------------------------------ hero interaction state
let heroOpen = false;
let heroTiltX = 0;
let heroTiltY = 0;

// ------------------------------------------------------------------ release lever drag state
let wildLeverProgress = 0;
let wildLeverTarget = 0;
let wildLeverDrag: { pointerId: number; startX: number; startY: number } | null = null;
let wildLeverDragging = false;

// ------------------------------------------------------------------ catch step-through state
let catchSequenceTimers: number[] = [];

// Inject illustrations before selecting their inner elements.
q('#hero-art').innerHTML = heroWatchMarkup();
q('#winding-art').innerHTML = windingSceneMarkup();
q('#wild-art').innerHTML = unregulatedSceneMarkup();
q('#catch-art').innerHTML = catchSceneMarkup();
q('#balance-art').innerHTML = balanceSceneMarkup();
q('#watch-art').innerHTML = watchSceneMarkup();
q('#exp-art').innerHTML = experimentSceneMarkup();
q('#gear-art').innerHTML = gearPlaygroundMarkup(10, 0);
q('#gear-compound-art').innerHTML = compoundSceneMarkup();
q('#compound-shaft-art').innerHTML = shaftSideViewMarkup();
q('#train-art').innerHTML = trainSceneMarkup();
q('#repair-art').innerHTML = repairSceneMarkup();
q('#cmp-regulated-art').innerHTML = regulatedMiniMarkup();
q('#rhythm-ref-art').innerHTML = referenceBalanceMarkup();
q('#springpair-art').innerHTML = springPairMarkup();

// ------------------------------------------------------------------ audio

class TickAudio {
  private ctx: AudioContext | null = null;
  enabled = false;

  async enable(): Promise<void> {
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      this.ctx = new Ctor();
    }
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.enabled = true;
  }

  disable(): void {
    this.enabled = false;
  }

  private blip(freq: number, duration: number, gainValue: number, type: OscillatorType): void {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.55, t + duration);
    gain.gain.setValueAtTime(gainValue, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.01);
  }

  tick(): void {
    this.blip(1700, 0.03, 0.035, 'triangle');
  }

  wind(): void {
    this.blip(280, 0.05, 0.05, 'triangle');
  }
}

const audio = new TickAudio();

const soundToggle = q<HTMLButtonElement>('#sound-toggle');
soundToggle.addEventListener('click', async () => {
  const next = soundToggle.getAttribute('aria-pressed') !== 'true';
  if (next) {
    await audio.enable();
  } else {
    audio.disable();
  }
  soundToggle.setAttribute('aria-pressed', String(next));
  soundToggle.querySelector('.sound-toggle__label')!.textContent = next ? 'Sound on' : 'Sound off';
});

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

const wild = {
  wheel: q<SVGGElement>('#wild-wheel'),
  streaks: q<SVGGElement>('#wild-streaks'),
  lever: q<SVGGElement>('#wild-lever-group'),
  leverKnob: q<SVGCircleElement>('#wild-lever-knob'),
  percent: q<HTMLSpanElement>('#wild-percent'),
  fill: q<HTMLSpanElement>('#wild-fill'),
  gauge: q<HTMLDivElement>('#wild-gauge'),
  status: q<HTMLParagraphElement>('#wild-status'),
  origin: q<HTMLSpanElement>('#wild-origin'),
  result: q<HTMLParagraphElement>('#wild-result'),
  release: q<HTMLButtonElement>('#wild-release'),
  reset: q<HTMLButtonElement>('#wild-reset'),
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

const compareUI = {
  wildPercent: q<HTMLSpanElement>('#cmp-wild-percent'),
  wildFill: q<HTMLSpanElement>('#cmp-wild-fill'),
  wildGauge: q<HTMLDivElement>('#cmp-wild-gauge'),
  wildNote: q<HTMLParagraphElement>('#cmp-wild-note'),
  regulatedPercent: q<HTMLSpanElement>('#cmp-regulated-percent'),
  regulatedFill: q<HTMLSpanElement>('#cmp-regulated-fill'),
  regulatedGauge: q<HTMLDivElement>('#cmp-regulated-gauge'),
  regulatedNote: q<HTMLParagraphElement>('#cmp-regulated-note'),
  escape: q<SVGGElement>('#cmp-escape'),
  balance: q<SVGGElement>('#cmp-balance'),
  hairspring: q<SVGPathElement>('#cmp-hairspring'),
  skip: q<HTMLButtonElement>('#cmp-skip'),
  reset: q<HTMLButtonElement>('#cmp-reset'),
  status: q<HTMLParagraphElement>('#cmp-status'),
  wildArt: q<HTMLSpanElement>('.compare__wild-wheel'),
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
  heroOpen = open;
  hero.wrap.classList.toggle('is-open', open);
  hero.open.setAttribute('aria-pressed', String(open));
  hero.open.textContent = open ? 'Close the case' : 'Open the watch';
  hero.caption.textContent = open
    ? 'Case open. The barrel at the top left stores the energy; the balance at the lower right keeps the beat.'
    : 'Closed watch. The dial covers the mechanism.';
  hero.hint.textContent = open
    ? 'The crown winds the spring. The hands only move when the watch runs.'
    : 'A real watch is in front of you. Open it, or turn the crown.';
}

hero.open.addEventListener('click', () => setHeroOpen(!heroOpen));
hero.wind.addEventListener('click', () => {
  if (engine.budget >= 1) return;
  engine.wind(0.12);
  audio.wind();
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

let windNudge = 0;
function windBy(delta: number): void {
  if (delta <= 0) return;
  engine.wind(delta);
  windNudge = 1;
  audio.wind();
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

winding.turn.addEventListener('click', () => windBy(0.12));
winding.empty.addEventListener('click', () => {
  engine.emptySpring();
  watchActive = false;
  resetSandbox();
  updateWatchStatusFromState();
});

// ------------------------------------------------------------------ beat 2: unregulated release

/** Isolated teaching state for the side-by-side comparison. */
const compareEngine = new WatchEngine();
let compareRunning = false;

function resetCompare(starter: number): void {
  compareEngine.reset();
  compareEngine.wind(starter);
  compareEngine.start();
  compareEngine.resume();
  compareRunning = false;
  compareUI.skip.disabled = true;
  compareUI.status.textContent =
    'Both springs are wound to the same charge. Let the wheel go above.';
  compareUI.wildNote.textContent = 'Held by the release lever.';
  compareUI.regulatedNote.textContent = 'Beats counted: 0';
  renderCompare();
}

function renderCompare(): void {
  const wildSnap = sandbox.snapshot();
  const regSnap = compareEngine.snapshot();
  const wpct = percentStr(wildSnap.budget);
  setText(compareUI.wildPercent, wpct);
  compareUI.wildFill.style.width = `${wpct}%`;
  compareUI.wildGauge.setAttribute('aria-valuenow', wpct);
  compareUI.wildArt.style.transform = `rotate(${wildSnap.freeSpinAngleDeg.toFixed(1)}deg)`;
  compareUI.wildArt.style.opacity = (0.16 + 0.84 * wildSnap.budget).toFixed(2);

  const rpct = percentStr(regSnap.budget);
  setText(compareUI.regulatedPercent, rpct);
  compareUI.regulatedFill.style.width = `${rpct}%`;
  compareUI.regulatedGauge.setAttribute('aria-valuenow', rpct);

  setTransform(compareUI.escape, `translate(92 118) rotate(${regSnap.gears.escapeDeg.toFixed(2)})`);
  setTransform(compareUI.balance, `rotate(${(regSnap.oscillator.displacement * 42).toFixed(2)})`);
  compareUI.hairspring.setAttribute(
    'd',
    spiralPath(0, 0, 3.6, 8, 34, 20, regSnap.oscillator.displacement * 1.1),
  );
  const stillGoing = compareRunning && regSnap.budget > 0 ? ' — still ticking' : '';
  setText(compareUI.regulatedNote, `Beats counted: ${regSnap.tickCount}${stillGoing}`);
}

function resetSandbox(): void {
  const starter = engine.budget > 0.05 ? engine.budget : 0.45;
  sandbox = new WatchEngine();
  sandbox.wind(starter);
  sandbox.setCatchEngaged(true);
  sandboxRunning = false;
  sandboxElapsed = 0;
  wild.origin.textContent =
    engine.budget > 0.05
      ? 'The energy from your spring, wired straight to the wheel.'
      : 'A small starter charge, so you can see what free release does.';
  wild.result.textContent = 'Nothing to slow the wheel down. Ready when you are.';
  wild.status.textContent = 'The wheel is held still by the release lever.';
  wildLeverProgress = 0;
  wildLeverTarget = 0;
  wildLeverDragging = false;
  wildLeverDrag = null;
  setTransform(wild.lever, 'translate(0 0)');
  wild.streaks.setAttribute('opacity', '0');
  resetCompare(starter);
  renderWild();
}

function releaseWild(): void {
  if (sandboxRunning) return;
  if (sandbox.budget <= 0) resetSandbox();
  sandbox.setCatchEngaged(false);
  sandboxRunning = true;
  sandboxStartedAt = sandbox.simTime;
  wild.status.textContent = 'The wheel is free. Everything is leaving at once.';
  wild.result.textContent = 'Watch the energy bar.';
  wildLeverProgress = 1;
  wildLeverTarget = 0;
  wild.streaks.setAttribute('opacity', '1');
  compareRunning = true;
  compareUI.skip.disabled = false;
  compareUI.wildNote.textContent = 'Every bit of it is leaving now.';
  compareUI.status.textContent =
    'The regulated watch is ticking at five beats a second. Watch both energy bars.';
}

compareUI.skip.addEventListener('click', () => {
  // Explicitly accelerated projection of the regulated watch only.
  compareEngine.advance(60);
  const snap = compareEngine.snapshot();
  compareUI.status.textContent = `A minute of ticking later, the regulated watch has counted ${snap.tickCount} beats and still has ${percentStr(snap.budget)}% left.`;
  compareUI.skip.disabled = true;
  renderCompare();
});
compareUI.reset.addEventListener('click', () => resetSandbox());

function renderWild(): void {
  const snap = sandbox.snapshot();
  const pct = percentStr(snap.budget);
  setText(wild.percent, pct);
  wild.fill.style.width = `${pct}%`;
  wild.gauge.setAttribute('aria-valuenow', pct);
  setTransform(wild.wheel, `translate(310 250) rotate(${snap.freeSpinAngleDeg})`);
  if (!wildLeverDragging) {
    wildLeverProgress += (wildLeverTarget - wildLeverProgress) * 0.2;
    if (Math.abs(wildLeverTarget - wildLeverProgress) < 0.002) wildLeverProgress = wildLeverTarget;
  }
  const leverX = LEVER_TRAVEL.x * wildLeverProgress;
  const leverY = LEVER_TRAVEL.y * wildLeverProgress;
  setTransform(wild.lever, `translate(${leverX.toFixed(1)} ${leverY.toFixed(1)})`);
  if (sandboxRunning) {
    sandboxElapsed = sandbox.simTime - sandboxStartedAt;
    if (sandbox.budget <= 0) {
      sandboxRunning = false;
      wildLeverProgress = 0;
      wildLeverTarget = 0;
      wild.streaks.setAttribute('opacity', '0');
      wild.status.textContent = 'Stopped. Nothing left to release.';
      wild.result.textContent = `That took ${sandboxElapsed.toFixed(1)} seconds. Every bit of it, gone.`;
      compareUI.wildNote.textContent = `Empty after ${sandboxElapsed.toFixed(1)} seconds.`;
      if (compareRunning) {
        const regSnap = compareEngine.snapshot();
        compareUI.status.textContent = `The bare spring is empty. The regulated watch is still ticking, with ${percentStr(regSnap.budget)}% left.`;
      }
    }
  }
  renderCompare();
}

wild.release.addEventListener('click', releaseWild);
wild.reset.addEventListener('click', resetSandbox);

// Continuous pull lever: it follows the pointer and only releases past the catch.
const LEVER_TRAVEL = { x: -34, y: -22 };
const LEVER_THRESHOLD = 0.62;
wild.lever.addEventListener('pointerdown', (evt) => {
  evt.preventDefault();
  if (sandboxRunning) return;
  wildLeverDrag = { pointerId: evt.pointerId, startX: evt.clientX, startY: evt.clientY };
  wildLeverDragging = true;
  wild.lever.setPointerCapture(evt.pointerId);
  wild.status.textContent = 'Pulling the release lever…';
});
wild.lever.addEventListener('pointermove', (evt) => {
  if (!wildLeverDrag || evt.pointerId !== wildLeverDrag.pointerId) return;
  const dx = evt.clientX - wildLeverDrag.startX;
  const dy = evt.clientY - wildLeverDrag.startY;
  const len = Math.hypot(LEVER_TRAVEL.x, LEVER_TRAVEL.y);
  const projected = (dx * LEVER_TRAVEL.x + dy * LEVER_TRAVEL.y) / (len * len);
  wildLeverTarget = Math.max(0, Math.min(1, projected));
  wildLeverProgress = wildLeverTarget;
  if (wildLeverTarget >= LEVER_THRESHOLD) {
    wildLeverDrag = null;
    wildLeverDragging = false;
    wildLeverTarget = 0;
    releaseWild();
  }
});
const finishLeverDrag = (evt: PointerEvent): void => {
  if (!wildLeverDrag || evt.pointerId !== wildLeverDrag.pointerId) return;
  wildLeverDrag = null;
  wildLeverDragging = false;
  wildLeverTarget = 0;
  try {
    wild.lever.releasePointerCapture(evt.pointerId);
  } catch {
    /* pointer may already be released */
  }
  wild.status.textContent = 'Not far enough. The wheel stays held.';
};
wild.lever.addEventListener('pointerup', finishLeverDrag);
wild.lever.addEventListener('pointercancel', finishLeverDrag);
wild.leverKnob.addEventListener('keydown', (evt) => {
  if (evt.key === 'Enter' || evt.key === ' ') {
    evt.preventDefault();
    releaseWild();
  }
});

// ------------------------------------------------------------------ beat 3: catch

function liftCatch(): void {
  if (engine.budget <= 0) {
    catchUI.status.textContent = 'The spring is empty. Give it some energy first.';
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
        ? "One step forward — half a tooth's spacing on average — then the fork caught the next tooth."
        : 'Another step. The fork locks the wheel again between lifts.';
    audio.wind();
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
      catchUI.status.textContent = 'The spring is empty. Give it some energy first.';
      refreshEmptyHints(engine.budget);
      stopEscPlay();
      return;
    }
    // The wheel only moves at the impulse stage; one committed beat, 12 degrees.
    if (engine.manualAdvanceBeat()) {
      catchSteps += 1;
      setText(catchUI.steps, String(catchSteps));
      audio.wind();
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
  catchUI.status.textContent = 'Stored a little energy. Now lift the catch.';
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

function renderCatch(snap: ReturnType<WatchEngine['snapshot']>): void {
  setTransform(
    catchUI.wheel,
    `translate(${CATCH_CENTRES.wheel.x} ${CATCH_CENTRES.wheel.y}) rotate(${snap.gears.escapeDeg})`,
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
    rhythm.status.textContent = 'The spring is empty. Give it some energy first.';
    refreshEmptyHints(engine.budget);
    return;
  }
  engine.start();
  engine.resume();
  watchActive = true;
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
  rhythm.status.textContent = 'Stored a little energy. Start the balance.';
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
    watchUI.status.textContent = 'The spring is empty. Wind it a turn, then start it.';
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
    watchUI.status.textContent = 'The spring is empty. Wind it a turn first.';
    return;
  }
  engine.start();
  engine.resume();
  watchActive = true;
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
    watchUI.status.textContent = 'The spring is empty. Wind it a turn first.';
    return;
  }
  let moved = 0;
  for (let i = 0; i < count; i += 1) {
    if (engine.manualAdvanceBeat()) moved += 1;
  }
  if (moved === 0) return;
  audio.wind();
  watchUI.status.textContent =
    count === 1
      ? 'One beat. The escape wheel steps 12° and the small seconds hand moves a fifth of a second.'
      : `${moved} beats — one whole second on the small dial. The reference clock only counts while the watch runs.`;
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
  resetSandbox();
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
    note: 'Wheels and pinions sit on the same arbor, stacked at different heights.',
  },
  energy: {
    viewBox: '560 70 450 480',
    note: 'Energy leaves the barrel and travels through four wheel-and-pinion pairs to the escapement.',
  },
  escapement: {
    viewBox: '790 155 310 300',
    note: 'The escape wheel steps 12° on average per beat while the balance pushes the fork back and forth.',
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
  setTransform(hero.crown, `translate(404 220) rotate(${(snap.budget * 720).toFixed(1)})`);
  hero.spring.setAttribute(
    'd',
    spiralPath(0, 0, 4 + snap.budget * 1.6, 8, 34 + 22 * snap.budget, 0, -snap.budget * 0.8),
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
      ? 'The spring is empty. Wind it a turn, then start it.'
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
  experiment.status.textContent = 'The oscillation is steady at the normal rhythm.';
}

experiment.stiffness.addEventListener('input', readExperimentInputs);
experiment.inertia.addEventListener('input', readExperimentInputs);
experiment.impulse.addEventListener('click', () => {
  const on = experiment.impulse.getAttribute('aria-checked') !== 'true';
  setImpulse(on);
});
experiment.start.addEventListener('click', () => {
  if (engine.budget <= 0) {
    experiment.status.textContent = 'The spring is empty. Give it some energy first.';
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
    'Back to the reference rhythm: 2.5 oscillations a second, or 5 beats a second.';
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
  const driftText =
    Math.abs(drift) < 0.05
      ? 'keeps perfect time'
      : drift > 0
        ? `gains about ${magnitude} a day`
        : `loses about ${magnitude} a day`;
  setText(experiment.drift, driftText);
  setText(
    rhythmRef.note,
    Math.abs(drift) < 0.05
      ? 'Both wheels swing in step. This watch would keep perfect time.'
      : `Your wheel is out of step with the reference. A watch running at this rhythm would ${drift > 0 ? 'gain' : 'lose'} about ${magnitude} a day.`,
  );
  setText(experiment.amplitude, `${percentStr(snap.oscillator.amplitude)}%`);
  const impulseOn = !snap.faults.missingImpulse;
  if (!impulseOn) {
    setText(
      experiment.status,
      snap.oscillator.amplitude < MODEL.engagementThreshold
        ? 'The balance has stopped. Turn the pushes back on, then press restart.'
        : 'The oscillation is fading — no push is replacing the friction.',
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

const TRAIN_RATIOS = [88 / 12, (88 / 12) * (80 / 10), (88 / 12) * (80 / 10) * (60 / 8), 4400];
const TRAIN_NAMES = ['barrel to centre', 'centre to third', 'third to fourth', 'fourth to escape'];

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
    setTransform(
      drivenSvg,
      `translate(${tx} ${ty}) rotate(${(-gearDriverAngle / ratio).toFixed(2)})`,
    );
  }
  const turns = gearDriverAngle / 360;
  const drivenTurns = -turns / ratio;
  setText(gearEls.driverTurns, turns.toFixed(2));
  setText(gearEls.drivenTurns, drivenTurns.toFixed(2));
  setText(gearEls.ratio, `${(40 / gearDrivenTeeth).toFixed(0)} : 1`);
  const factor = 40 / gearDrivenTeeth;
  gearEls.note.textContent =
    factor === 1
      ? 'The driven wheel is the same size, so it turns once for every turn of the driver — still in the opposite direction.'
      : `The driven wheel turns ${factor} times for every one turn of the driver, in the opposite direction.`;
  gearEls.ratioNote.textContent = `Tooth count decides the ratio: 40 ÷ ${gearDrivenTeeth} = ${factor}. The gap between teeth stays unchanged, so the wheels mesh properly.`;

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
}

function setGearTeeth(teeth: number): void {
  gearDrivenTeeth = teeth;
  for (const btn of gearEls.sizeButtons) {
    const active = Number(btn.dataset.teeth) === teeth;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
  gearDriverAngle = 0;
  gearEls.art.innerHTML = gearPlaygroundMarkup(teeth, 0);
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
      'Have a look at the counters: the small wheel turns the other way.';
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
      : 'Now turn the driver and see what the small wheel does.';
  });
}

gearEls.turn.addEventListener('click', () => {
  gearDriverAngle += 90;
  gearTurnedOnce = true;
  settlePrediction();
  renderGears();
});
gearPredict.fullTurn.addEventListener('click', () => {
  gearDriverAngle += 360;
  gearTurnedOnce = true;
  settlePrediction();
  renderGears();
});
gearEls.reset.addEventListener('click', () => {
  gearDriverAngle = 0;
  gearEls.art.innerHTML = gearPlaygroundMarkup(gearDrivenTeeth, 0);
  renderGears();
});
gearEls.compoundTurn.addEventListener('click', () => {
  compoundAngle += 30;
  renderGears();
  gearEls.compoundReadout.textContent =
    'Each mesh reverses direction. Two meshes cancel that out, so the output follows the input twelve times faster.';
});
gearEls.compoundReset.addEventListener('click', () => {
  compoundAngle = 0;
  renderGears();
  gearEls.compoundReadout.textContent = 'The output shaft follows the input, twelve times faster.';
});

gearEls.art.addEventListener('pointerdown', (evt) => {
  const svg = gearSvg();
  const p = svgLocalPoint(svg, evt);
  gearDragging = true;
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
  gearDriverAngle += evt.key === 'ArrowRight' ? 15 : -15;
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
    gearEls.trainStatus.textContent = `The ${TRAIN_NAMES[trainStep - 1]} pair is shown. Turned together, the train is now ${TRAIN_RATIOS[trainStep - 1]?.toFixed(2)} times faster at this point.`;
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

// ------------------------------------------------------------------ chapter 8: repair challenge

const repairEls = {
  rotor: q<SVGGElement>('#repair-rotor'),
  escape: q<SVGGElement>('#repair-escape'),
  spring: q<SVGPathElement>('#repair-spring'),
  beats: q<HTMLParagraphElement>('#repair-beats'),
  energy: q<HTMLParagraphElement>('#repair-energy'),
  amplitude: q<HTMLParagraphElement>('#repair-amplitude'),
  wind: q<HTMLButtonElement>('#repair-wind'),
  start: q<HTMLButtonElement>('#repair-start'),
  impulse: q<HTMLButtonElement>('#repair-impulse'),
  reset: q<HTMLButtonElement>('#repair-reset'),
  status: q<HTMLParagraphElement>('#repair-status'),
  repairSection: q<HTMLElement>('#repair'),
  checkEnergy: q<HTMLLIElement>('#repair-check-energy'),
  checkBalance: q<HTMLLIElement>('#repair-check-balance'),
  checkImpulse: q<HTMLLIElement>('#repair-check-impulse'),
};

const repairEngine = new WatchEngine();
let repairRunning = false;
let repairSolved = false;

function resetRepair(): void {
  repairEngine.reset();
  repairEngine.setFault('missingImpulse', true);
  repairRunning = false;
  repairSolved = false;
  repairEls.repairSection.classList.remove('is-solved');
  repairEls.status.textContent =
    'The spring is empty and nothing is pushing the balance. Start with the energy.';
  repairEls.checkEnergy.classList.remove('is-done');
  repairEls.checkBalance.classList.remove('is-done');
  repairEls.checkImpulse.classList.remove('is-done');
  renderRepair();
}

repairEls.wind.addEventListener('click', () => {
  if (repairEngine.budget >= 1) return;
  repairEngine.wind(0.35);
  audio.wind();
  repairEls.status.textContent = repairSolved
    ? 'Still ticking.'
    : 'Energy is stored. Now start the balance and watch what happens.';
  renderRepair();
});
repairEls.start.addEventListener('click', () => {
  if (repairEngine.budget <= 0) {
    repairEls.status.textContent = 'Nothing to push the balance yet. Wind the spring first.';
    return;
  }
  repairEngine.start();
  repairEngine.resume();
  repairRunning = true;
  repairEls.status.textContent = 'The balance is moving. Watch its strength — does it keep going?';
  renderRepair();
});
repairEls.impulse.addEventListener('click', () => {
  if (repairSolved) {
    repairEls.status.textContent = 'The push is already restored.';
    return;
  }
  repairEngine.setFault('missingImpulse', false);
  if (repairEngine.budget > 0) {
    if (repairEngine.snapshot().oscillator.amplitude < MODEL.engagementThreshold) {
      repairEngine.start();
    }
    repairEngine.resume();
    repairRunning = true;
    repairEls.status.textContent = 'The escapement is pushing again. Watch the beats start.';
  } else {
    repairEls.status.textContent = 'Push restored. The spring is still empty — wind it.';
  }
  renderRepair();
});
repairEls.reset.addEventListener('click', resetRepair);

function renderRepair(): void {
  const snap = repairEngine.snapshot();
  const pct = percentStr(snap.budget);
  setTransform(
    repairEls.rotor,
    `translate(370 218) rotate(${(snap.oscillator.displacement * 56).toFixed(2)})`,
  );
  setTransform(repairEls.escape, `translate(180 200) rotate(${snap.gears.escapeDeg.toFixed(2)})`);
  repairEls.spring.setAttribute(
    'd',
    spiralPath(0, 0, 5.4, 12, 58, 20, snap.oscillator.displacement * 1.1),
  );
  setText(repairEls.beats, String(snap.tickCount));
  setText(repairEls.energy, `${pct}%`);
  setText(repairEls.amplitude, `${percentStr(snap.oscillator.amplitude)}%`);

  const hasEnergy = snap.budget > 0.01;
  const moving = snap.oscillator.amplitude > MODEL.engagementThreshold;
  const pushRestored = !snap.faults.missingImpulse && snap.tickCount > 0;
  repairEls.checkEnergy.classList.toggle('is-done', hasEnergy);
  repairEls.checkBalance.classList.toggle('is-done', moving);
  repairEls.checkImpulse.classList.toggle('is-done', pushRestored);

  if (!hasEnergy) {
    repairEls.status.textContent =
      'The spring is empty. Wind it to give the balance something to work with.';
  } else if (
    repairRunning &&
    snap.faults.missingImpulse &&
    snap.oscillator.amplitude < MODEL.engagementThreshold
  ) {
    repairEls.status.textContent =
      'It swings for a moment, then dies. Something is not keeping it going.';
  } else if (
    !repairRunning &&
    hasEnergy &&
    snap.faults.missingImpulse &&
    snap.oscillator.amplitude <= 0.01
  ) {
    repairEls.status.textContent = 'Energy is stored. Start the balance and see how it behaves.';
  }

  if (!repairSolved && snap.tickCount >= 3) {
    repairSolved = true;
    repairEls.repairSection.classList.add('is-solved');
    repairEls.status.textContent =
      'It ticks. You found the missing push and kept the rhythm going.';
  }
}

// ------------------------------------------------------------------ watch part inspection

const PART_VIEWS: Record<string, { viewBox: string; note: string }> = {
  barrel: {
    viewBox: '600 140 300 220',
    note: 'The barrel holds the mainspring. Its teeth push the centre wheel, so this is where the stored energy enters the train.',
  },
  centre: {
    viewBox: '700 190 260 240',
    note: 'The centre wheel turns slowly and carries the minute hand through the motion works under the dial.',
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
  setTransform(
    winding.crown,
    `translate(${WINDING_CROWN_CENTRE.x} ${WINDING_CROWN_CENTRE.y}) rotate(${(budget * 720).toFixed(1)})`,
  );
  setTransform(winding.ratchet, `translate(474 138) rotate(${(budget * 720).toFixed(1)})`);
  windNudge = Math.max(0, windNudge - 0.08);
  setTransform(winding.click, `rotate(${(-7 * windNudge).toFixed(2)} 552 88)`);
  if (Math.abs(budget - lastSpringBudget) > 0.004) {
    lastSpringBudget = budget;
    updateSpringPath(winding.spring, budget, 86, 32, 24);
  }
  const energyStatus =
    budget >= 0.999
      ? 'Fully wound. This is as tight as it goes.'
      : budget <= 0.001
        ? 'The spring is relaxed. Nothing is stored yet.'
        : budget > 0.65
          ? 'Nearly full. The coils are packed tight around the arbor.'
          : 'Energy is stored. Nothing is moving yet.';
  setText(winding.status, energyStatus);

  // Beat 2
  renderWild();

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
  renderRepair();
  setText(watchUI.reference, formatClock(snap.referenceTime));

  refreshEmptyHints(budget);

  // Audio is driven by committed simulation events only.
  if (snap.beatSerial > lastBeatSerial) {
    const diff = snap.beatSerial - lastBeatSerial;
    if (audio.enabled && snap.catchEngaged && diff <= 2) audio.tick();
  }
  lastBeatSerial = snap.beatSerial;

  const repairSnap = repairEngine.snapshot();
  if (repairSnap.beatSerial > lastRepairBeatSerial) {
    const diff = repairSnap.beatSerial - lastRepairBeatSerial;
    if (audio.enabled && !repairSnap.faults.missingImpulse && diff <= 3) audio.tick();
  }
  lastRepairBeatSerial = repairSnap.beatSerial;
}

// ------------------------------------------------------------------ simulation loop

let lastFrame = performance.now();

function frame(now: number): void {
  const dt = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;

  if (!document.hidden) {
    if (sandboxRunning) {
      sandbox.advance(dt);
    }
    if (compareRunning) {
      compareEngine.advance(dt);
    }
    if (watchActive && !engine.paused) {
      engine.advance(dt * speed);
    }
    if (repairRunning && !repairEngine.paused) {
      repairEngine.advance(dt);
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
      const id = entry.target.id;
      if (id === 'beat-2' && !sandboxRunning) {
        resetSandbox();
      }
      const chapter = (entry.target as HTMLElement).dataset.chapter;
      for (const link of navLinks) {
        const active = link.dataset.chapterNav === chapter;
        if (active) link.setAttribute('aria-current', 'step');
        else link.removeAttribute('aria-current');
      }
    }
  },
  { rootMargin: '-35% 0px -55% 0px' },
);
chapterSections.forEach((section) => navObserver.observe(section));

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

resetSandbox();
resetRepair();
renderGears();
renderTrain();
renderEscStage();
render();
requestAnimationFrame(frame);
