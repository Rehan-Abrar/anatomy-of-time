import { gsap } from 'gsap';
import { WatchEngine } from '../simulation/engine';
import { MODEL } from '../simulation/engine';
import {
  balanceSceneMarkup,
  catchSceneMarkup,
  experimentSceneMarkup,
  spiralPath,
  unregulatedSceneMarkup,
  watchSceneMarkup,
  windingSceneMarkup,
} from './illustrations';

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

// Inject illustrations before selecting their inner elements.
q('#winding-art').innerHTML = windingSceneMarkup();
q('#wild-art').innerHTML = unregulatedSceneMarkup();
q('#catch-art').innerHTML = catchSceneMarkup();
q('#balance-art').innerHTML = balanceSceneMarkup();
q('#watch-art').innerHTML = watchSceneMarkup();
q('#exp-art').innerHTML = experimentSceneMarkup();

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

const winding = {
  spring: q<SVGPathElement>('#winding-spring'),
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

// Static hairsprings (coils fixed; balance rotates inside them).
q<SVGPathElement>('#balance-spring').setAttribute('d', spiralPath(0, 0, 7.2, 16, 118, 30));
q<SVGPathElement>('#watch-hairspring').setAttribute('d', spiralPath(0, 0, 5.5, 10, 42, 20));
q<SVGPathElement>('#exp-spring').setAttribute('d', spiralPath(0, 0, 6.8, 14, 108, 30));

// ------------------------------------------------------------------ helpers

let lastSpringBudget = -1;
function updateSpringPath(path: SVGPathElement, budget: number, baseR: number, maxR: number): void {
  const turns = 4.4 + 2.6 * budget;
  const outer = baseR + maxR * budget;
  path.setAttribute('d', spiralPath(0, 0, turns, 18, outer, 0));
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

function windBy(delta: number): void {
  if (delta <= 0) return;
  engine.wind(delta);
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
  crownDragAngle = Math.atan2(p.y - 372, p.x - 556);
});

winding.orbit.addEventListener('pointermove', (evt) => {
  if (!crownDragging) return;
  const p = svgPoint(evt);
  const next = Math.atan2(p.y - 372, p.x - 556);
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
  setTransform(wild.lever, 'translate(0 0)');
  wild.streaks.setAttribute('opacity', '0');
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
  setTransform(wild.lever, 'translate(-16 22)');
  wild.streaks.setAttribute('opacity', '1');
}

function renderWild(): void {
  const snap = sandbox.snapshot();
  const pct = percentStr(snap.budget);
  setText(wild.percent, pct);
  wild.fill.style.width = `${pct}%`;
  wild.gauge.setAttribute('aria-valuenow', pct);
  setTransform(wild.wheel, `translate(300 235) rotate(${snap.freeSpinAngleDeg})`);
  if (sandboxRunning) {
    sandboxElapsed = sandbox.simTime - sandboxStartedAt;
    if (sandbox.budget <= 0) {
      sandboxRunning = false;
      wild.lever.setAttribute('transform', 'translate(0 0)');
      wild.streaks.setAttribute('opacity', '0');
      wild.status.textContent = 'Stopped. Nothing left to release.';
      wild.result.textContent = `That took ${sandboxElapsed.toFixed(1)} seconds. Every bit of it, gone.`;
    }
  }
}

wild.release.addEventListener('click', releaseWild);
wild.reset.addEventListener('click', resetSandbox);
wild.leverKnob.addEventListener('pointerdown', (evt) => {
  evt.preventDefault();
  releaseWild();
  wild.leverKnob.setPointerCapture(evt.pointerId);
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
    catchSteps += 1;
    setText(catchUI.steps, String(catchSteps));
    catchUI.status.textContent =
      catchSteps === 1
        ? 'One half-tooth forward, then the fork caught the next tooth.'
        : 'Another step. The fork locks the wheel again between lifts.';
    audio.wind();
  }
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
  setTransform(catchUI.wheel, `translate(214 248) rotate(${snap.gears.escapeDeg})`);
  setTransform(catchUI.fork, `translate(406 236) rotate(${snap.side === 'A' ? -3 : 3})`);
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
    'Let go. The hairspring pushes back, and the swing keeps itself going.';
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
    rhythm.status.textContent = 'The swing continues where it left off.';
  } else {
    engine.pause();
    rhythm.pause.textContent = 'Resume';
    rhythm.status.textContent = 'Paused. The wheel and the swing are frozen.';
  }
});
rhythm.wind.addEventListener('click', () => {
  engine.wind(0.2);
  rhythm.status.textContent = 'Stored a little energy. Give the balance a swing.';
});

function balanceCentre(svg: SVGSVGElement): { x: number; y: number } {
  const rect = svg.getBoundingClientRect();
  // Balance wheel centre in the 540x440 viewBox is (232, 220).
  return {
    x: rect.left + (232 / 540) * rect.width,
    y: rect.top + (220 / 440) * rect.height,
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
  setText(catchUI.steps, '0');
  watchUI.pause.textContent = 'Pause';
  rhythm.pause.textContent = 'Pause';
  resetExperimentControls();
  resetSandbox();
  catchUI.status.textContent = 'The fork holds the wheel. Nothing moves until you lift.';
  rhythm.status.textContent = 'Drag the wheel around and let go, or press the button.';
  updateWatchStatusFromState();
}

function renderWatch(snap: ReturnType<WatchEngine['snapshot']>): void {
  setTransform(watchUI.hour, `rotate(${snap.hands.hoursDialDeg})`);
  setTransform(watchUI.minute, `rotate(${snap.hands.minutesDialDeg})`);
  setTransform(watchUI.seconds, `rotate(${snap.hands.secondsDialDeg})`);
  setTransform(watchUI.barrel, `translate(566 180) rotate(${snap.gears.barrelDeg})`);
  setTransform(watchUI.centre, `translate(700 216) rotate(${snap.gears.centreDeg})`);
  setTransform(watchUI.third, `translate(770 312) rotate(${snap.gears.thirdDeg})`);
  setTransform(watchUI.fourth, `translate(668 332) rotate(${snap.gears.fourthDeg})`);
  setTransform(watchUI.escape, `translate(792 172) rotate(${snap.gears.escapeDeg})`);
  setTransform(watchUI.balance, `translate(862 282) rotate(${snap.oscillator.displacement * 50})`);
  updateSpringPath(watchUI.spring, snap.budget, 54, 26);
  setText(watchUI.beats, String(snap.tickCount));
  setText(watchUI.time, formatClock(snap.hands.indicatedSeconds));
  setText(watchUI.energy, `${percentStr(snap.budget)}%`);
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
  experiment.status.textContent =
    stiffness > 1.001 || inertia > 1.001
      ? 'The balance now keeps a different rhythm. Watch the ring swing.'
      : stiffness < 0.999 || inertia < 0.999
        ? 'The balance now keeps a different rhythm. Watch the ring swing.'
        : 'Back at the reference rhythm of two and a half swings a second.';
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
      experiment.status.textContent = 'Pushes are back. The swing recovers and the beats resume.';
    } else {
      experiment.status.textContent = 'The spring is empty. Add energy, then restart the swing.';
    }
  } else {
    experiment.status.textContent = 'No more pushes. Friction is draining the swing.';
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
  experiment.status.textContent = 'The swing is steady at normal rhythm.';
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
  experiment.status.textContent = 'A fresh swing. Watch the rhythm settle.';
});
experiment.restore.addEventListener('click', () => {
  resetExperimentControls();
  if (engine.budget > 0) {
    engine.start();
    engine.resume();
    watchActive = true;
    experiment.status.textContent = 'Back to the reference rhythm: 2.5 swings a second.';
  }
});
experiment.wind.addEventListener('click', () => {
  engine.wind(0.25);
  engine.start();
  engine.resume();
  watchActive = true;
  experiment.status.textContent = 'Energy stored and a fresh swing started.';
});

function renderExperiment(snap: ReturnType<WatchEngine['snapshot']>): void {
  if (!balanceDragging) {
    setTransform(experiment.rotor, `rotate(${snap.oscillator.displacement * 50})`);
  }
  const f = snap.oscillator.frequencyHz;
  setText(experiment.frequency, `${f.toFixed(2)} swings/s`);
  const drift = snap.dailyDriftSeconds;
  const driftText =
    Math.abs(drift) < 0.05
      ? '0 s per day'
      : Math.abs(drift) >= 3600
        ? `${drift > 0 ? '+' : '−'}${(Math.abs(drift) / 3600).toFixed(1)} h per day`
        : `${drift > 0 ? '+' : '−'}${Math.abs(drift).toFixed(1)} s per day`;
  setText(experiment.drift, driftText);
  setText(experiment.amplitude, `${percentStr(snap.oscillator.amplitude)}%`);
  const impulseOn = !snap.faults.missingImpulse;
  if (!impulseOn) {
    setText(
      experiment.status,
      snap.oscillator.amplitude < MODEL.engagementThreshold
        ? 'The balance has stopped. Turn the pushes back on, then press restart.'
        : 'The swing is fading — no push is replacing the friction.',
    );
  }
}

// ------------------------------------------------------------------ main render

function render(): void {
  const snap = engine.snapshot();

  // Beat 1
  const budget = snap.budget;
  const pct = percentStr(budget);
  setText(winding.percent, pct);
  winding.fill.style.width = `${pct}%`;
  winding.gauge.setAttribute('aria-valuenow', pct);
  winding.orbit.setAttribute('aria-valuenow', pct);
  setTransform(winding.crown, `translate(556 372) rotate(${(budget * 720).toFixed(1)})`);
  if (Math.abs(budget - lastSpringBudget) > 0.004) {
    lastSpringBudget = budget;
    updateSpringPath(winding.spring, budget, 62, 48);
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
  setText(rhythm.rate, `${f.toFixed(2)} full swings per second`);

  // Beat 5
  renderWatch(snap);

  // Beat 6
  renderExperiment(snap);

  refreshEmptyHints(budget);

  // Audio is driven by committed simulation events only.
  if (snap.beatSerial > lastBeatSerial) {
    const diff = snap.beatSerial - lastBeatSerial;
    if (audio.enabled && snap.catchEngaged && diff <= 2) audio.tick();
  }
  lastBeatSerial = snap.beatSerial;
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
    if (watchActive && !engine.paused) {
      engine.advance(dt * speed);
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
const sections = Array.from(document.querySelectorAll<HTMLElement>('.beat[data-beat]'));
const revealed = new WeakSet<Element>();

const navObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.id;
      if (id === 'beat-2' && !sandboxRunning) {
        resetSandbox();
      }
      for (const link of navLinks) {
        const active = link.getAttribute('href') === `#${id}`;
        if (active) link.setAttribute('aria-current', 'step');
        else link.removeAttribute('aria-current');
      }
    }
  },
  { rootMargin: '-35% 0px -55% 0px' },
);
sections.forEach((section) => navObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const section = entry.target;
      revealObserver.unobserve(section);
      if (reducedMotion || revealed.has(section)) continue;
      revealed.add(section);
      const bits = section.querySelectorAll('.beat__num, .beat__head h2, .beat__intro');
      gsap.from(bits, {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }
  },
  { threshold: 0.18 },
);
sections.forEach((section) => revealObserver.observe(section));

// ------------------------------------------------------------------ init

resetSandbox();
render();
requestAnimationFrame(frame);
