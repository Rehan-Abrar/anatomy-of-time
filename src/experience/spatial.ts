import { WATCH_LAYOUT } from '../illustrations/scenes';
import { sound } from './audio';
import {
  balanceAssemblyMarkup,
  escapeAssemblyMarkup,
  palletForkMarkup,
  wheelAssemblyMarkup,
} from '../illustrations/components';
import {
  f,
  jewelMarkup,
  polar,
  screwMarkup,
  spiralPath,
  wheelPath,
} from '../illustrations/geometry/gearGeometry';

const L = WATCH_LAYOUT;

function movementMarkup(): string {
  return `
<svg class="hw hw--watch" viewBox="560 70 450 480" aria-label="Movement layer">
  <circle cx="790" cy="300" r="218" class="mi-mainplate-edge" />
  <circle cx="790" cy="300" r="208" class="mi-mainplate" />
  <circle cx="790" cy="300" r="196" class="mi-mainplate-ring" />
  ${Array.from({ length: 20 })
    .map((_, i) => {
      const [x, y] = polar(790, 300, 184, i * 18);
      return `<circle cx="${f(x)}" cy="${f(y)}" r="16" class="mi-perlage" />`;
    })
    .join('')}
  <g id="sp-part-barrel" transform="translate(${L.barrel.x} ${L.barrel.y})">
    <path d="${wheelPath(64, 86, 78)}" class="mi-barrel-teeth" />
    <circle r="76" class="mi-barrel-shell" />
    <circle r="68" class="mi-barrel-band" />
    <circle r="62" class="mi-barrel-cavity" />
    <path d="${spiralPath(0, 0, 5.6, 14, 58, 0, -0.4)}" class="hw-spring hw-spring--inside" />
    <circle r="17" class="mi-arbor-disc" />
  </g>
  <g transform="translate(${L.centre.x} ${L.centre.y})">
    ${wheelAssemblyMarkup({ teeth: 60, outerR: 66, rootR: 56, spokes: 5, role: 'motion', pinionLeaves: 12, pinionOuterR: 20, pinionRootR: 15, jewelR: 5 })}
  </g>
  <g transform="translate(${L.third.x} ${L.third.y})">
    ${wheelAssemblyMarkup({ teeth: 48, outerR: 48, rootR: 40, spokes: 4, role: 'motion', pinionLeaves: 10, pinionOuterR: 14, pinionRootR: 10, jewelR: 4 })}
  </g>
  <g transform="translate(${L.fourth.x} ${L.fourth.y})">
    ${wheelAssemblyMarkup({ teeth: 42, outerR: 42, rootR: 35, spokes: 4, role: 'motion', pinionLeaves: 8, pinionOuterR: 12, pinionRootR: 8.5, jewelR: 4 })}
  </g>
  <g id="sp-part-escape" transform="translate(${L.escape.x} ${L.escape.y})">
    ${escapeAssemblyMarkup(34, 4)}
  </g>
  <g transform="translate(${L.fork.x} ${L.fork.y}) rotate(-4)">
    ${palletForkMarkup()}
  </g>
  <g id="sp-part-balance" transform="translate(${L.balance.x} ${L.balance.y})">
    ${balanceAssemblyMarkup(62, 10)}
    <path d="${spiralPath(0, 0, 5.4, 12, 50, 20)}" class="hw-hairspring" />
  </g>
  <g class="sp-focus-rings" aria-hidden="true">
    <circle class="sp-focus-ring" data-part="barrel" cx="${L.barrel.x}" cy="${L.barrel.y}" r="96" />
    <circle class="sp-focus-ring" data-part="escape" cx="${L.escape.x}" cy="${L.escape.y}" r="58" />
    <circle class="sp-focus-ring" data-part="balance" cx="${L.balance.x}" cy="${L.balance.y}" r="76" />
  </g>
  ${jewelMarkup(L.centre.x, L.centre.y, 6)}
  ${jewelMarkup(L.third.x, L.third.y, 5)}
  ${jewelMarkup(L.balance.x, L.balance.y, 7)}
</svg>`;
}

function bridgesMarkup(): string {
  return `
<svg class="hw hw--watch" viewBox="560 70 450 480" aria-label="Bridges layer" style="opacity:0.9">
  <path d="M 596 128 Q 748 66 916 118 L 972 168 Q 792 132 622 192 Z" class="mi-bridge" />
  <path d="M 640 402 Q 778 452 944 400 L 986 448 Q 820 486 664 448 Z" class="mi-bridge" />
  <path d="M 896 188 Q 980 232 986 330 L 946 346 Q 934 258 876 224 Z" class="mi-bridge" />
  <circle cx="942" cy="356" r="34" class="mi-balance-cock" />
  <circle cx="942" cy="356" r="22" class="mi-balance-cock-inner" />
  ${screwMarkup(608, 152, 7, 20)}
  ${screwMarkup(950, 148, 7, 75)}
  ${screwMarkup(956, 432, 7, 40)}
  ${screwMarkup(930, 382, 5, 10)}
</svg>`;
}

function dialMarkup(): string {
  const minutes = Array.from({ length: 60 })
    .map((_, i) => {
      if (i % 5 === 0) return '';
      const [x1, y1] = polar(0, 0, 182, i * 6);
      const [x2, y2] = polar(0, 0, 198, i * 6);
      return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="hw-minute-mark" />`;
    })
    .join('');
  const hours = Array.from({ length: 12 })
    .map((_, i) => {
      const [x1, y1] = polar(0, 0, 158, i * 30);
      const [x2, y2] = polar(0, 0, 192, i * 30);
      return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="hw-hour-mark" />`;
    })
    .join('');
  const subTicks = Array.from({ length: 12 })
    .map((_, i) => {
      const [x1, y1] = polar(0, 0, 33, i * 30);
      const [x2, y2] = polar(0, 0, 41, i * 30);
      return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="hw-subdial-mark" />`;
    })
    .join('');
  return `
<svg class="hw hw--watch" viewBox="30 50 492 512" aria-label="Dial layer">
  <g transform="translate(276 300)">
    <circle r="236" class="hw-case" />
    <circle r="226" class="hw-case-inner" />
    <circle r="210" class="hw-dial" />
    <circle r="206" class="hw-dial-ring" />
    ${minutes}${hours}
    <text x="0" y="-140" text-anchor="middle" class="hw-dial-brand">ANATOMY · 6498</text>
    <g transform="translate(0 112)">
      <circle r="52" class="hw-subdial" />
      <circle r="47" class="hw-subdial-ring" />
      ${subTicks}
      <path d="M -3 18 L -2 -40 L 0 -46 L 2 -40 L 3 18 Z" class="hw-subdial-hand" />
    </g>
    <g transform="rotate(305)">
      <path d="M -7 24 L -4 -92 L 0 -110 L 4 -92 L 7 24 Z" class="hw-hand-hour" />
    </g>
    <g transform="rotate(54)">
      <path d="M -5 28 L -3 -132 L 0 -152 L 3 -132 L 5 28 Z" class="hw-hand-minute" />
    </g>
    <circle r="5" class="mi-jewel" />
    <g transform="translate(240 0)">
      <rect x="-10" y="-17" width="26" height="34" rx="5" class="hw-watch-crown" />
    </g>
  </g>
</svg>`;
}

function glassMarkup(): string {
  return `
<svg class="hw" viewBox="30 50 492 512" aria-label="Case and glass layer">
  <g transform="translate(276 300)">
    <circle r="236" class="mi-case-glass" />
    <circle r="224" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2" />
    <path d="M -158 -142 A 212 212 0 0 1 96 -196" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="4" stroke-linecap="round" />
  </g>
</svg>`;
}

export function initSpatial(): void {
  const stage = document.querySelector<HTMLDivElement>('#spatial-stage');
  if (!stage) return;
  const layerMain = document.querySelector<HTMLDivElement>('#layer-mainplate');
  const layerBridges = document.querySelector<HTMLDivElement>('#layer-bridges');
  const layerDial = document.querySelector<HTMLDivElement>('#layer-dial');
  const layerGlass = document.querySelector<HTMLDivElement>('#layer-glass');
  const rig = document.querySelector<HTMLDivElement>('#spatial-rig');
  if (!layerMain || !layerBridges || !layerDial || !layerGlass || !rig) return;

  layerMain.innerHTML = movementMarkup();
  layerBridges.innerHTML = bridgesMarkup();
  layerDial.innerHTML = dialMarkup();
  layerGlass.innerHTML = glassMarkup();

  const explodeInput = document.querySelector<HTMLInputElement>('#spatial-explode');
  const explodeOut = document.querySelector<HTMLOutputElement>('#spatial-explode-out');
  const caption = document.querySelector<HTMLParagraphElement>('#spatial-caption');
  const separateBtn = document.querySelector<HTMLButtonElement>('#spatial-assembled');
  if (!explodeInput || !explodeOut) return;

  const layerOffsets: Record<string, number> = {
    mainplate: 0,
    bridges: 42,
    dial: 92,
    glass: 130,
  };

  // The rig eases toward its target instead of snapping. Pointer drags write
  // straight to the target, so the stack follows the hand on the same frame,
  // and the eased follow adds a short settle when the hand stops.
  let rotateX = -18;
  let rotateY = -24;
  let targetX = rotateX;
  let targetY = rotateY;
  let explode = 0.45;
  let targetExplode = explode;
  let drag: { id: number; x: number; y: number; rx: number; ry: number } | null = null;
  let frame = 0;
  let last = 0;
  let pendingClunk = false;
  let shownCaption = '';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const settleRate = reduced ? 80 : 24;

  function captionFor(amount: number): string {
    if (amount < 0.06) return 'Stacked and closed. Four layers, each one sitting on the one below.';
    if (amount > 0.72)
      return 'Fully apart: movement at the bottom, bridges above it, then the dial, then the case.';
    if (amount > 0.3)
      return 'The dial and case lift off first. Under them, the bridges hold the movement together.';
    return 'Just cracking it open. Keep sliding to see the whole stack.';
  }

  function apply(): void {
    rig!.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    explodeOut!.textContent = `${Math.round(explode * 100)}%`;
    for (const el of Array.from(document.querySelectorAll<HTMLDivElement>('.spatial-layer'))) {
      const layer = el.dataset.layer ?? '';
      const z = layerOffsets[layer] ?? 0;
      el.style.transform = `translateZ(${(z * explode).toFixed(1)}px)`;
    }
    if (caption) {
      const text = captionFor(explode);
      if (text !== shownCaption) {
        shownCaption = text;
        caption.textContent = text;
      }
    }
    if (separateBtn) {
      separateBtn.textContent = explode > 0.5 ? 'Assemble flat' : 'Separate layers';
    }
  }

  function step(now: number): void {
    frame = 0;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    const k = 1 - Math.exp(-settleRate * dt);
    const kExplode = 1 - Math.exp(-(reduced ? 80 : 6) * dt);
    rotateX += (targetX - rotateX) * k;
    rotateY += (targetY - rotateY) * k;
    explode += (targetExplode - explode) * kExplode;
    const stillTurning = Math.abs(targetX - rotateX) > 0.02 || Math.abs(targetY - rotateY) > 0.02;
    const stillSliding = Math.abs(targetExplode - explode) > 0.001;
    if (!stillTurning && !stillSliding) {
      rotateX = targetX;
      rotateY = targetY;
      explode = targetExplode;
      last = 0;
      apply();
      if (pendingClunk) {
        pendingClunk = false;
        sound.clunk();
      }
      return;
    }
    apply();
    frame = window.requestAnimationFrame(step);
  }

  function wake(): void {
    if (!frame) {
      last = 0;
      frame = window.requestAnimationFrame(step);
    }
  }

  apply();

  explodeInput.addEventListener('input', () => {
    targetExplode = Number(explodeInput.value) / 100;
    sound.slide();
    wake();
  });

  for (const key of ['mainplate', 'bridges', 'dial', 'glass']) {
    const checkbox = document.querySelector<HTMLInputElement>(`#toggle-${key}`);
    const layer = document.querySelector<HTMLDivElement>(`#layer-${key}`);
    checkbox?.addEventListener('change', () => {
      layer?.classList.toggle('is-hidden', !checkbox.checked);
      sound.latch();
    });
  }

  document.querySelector<HTMLButtonElement>('#spatial-reset')?.addEventListener('click', () => {
    sound.clunk();
    targetX = -18;
    targetY = -24;
    targetExplode = 0.45;
    explodeInput.value = '45';
    stage.dataset.part = '';
    wake();
  });

  const hotspotNote = document.querySelector<HTMLParagraphElement>('#spatial-hotspot-note');
  const hotspotDefault = hotspotNote?.textContent ?? '';
  separateBtn?.addEventListener('click', () => {
    if (targetExplode > 0.5) {
      targetExplode = 0;
      targetX = 0;
      targetY = 0;
      explodeInput.value = '0';
      pendingClunk = true;
      sound.latch();
      stage!.dataset.part = '';
      for (const other of Array.from(
        document.querySelectorAll<HTMLButtonElement>('[data-hotspot]'),
      )) {
        other.classList.remove('is-active');
      }
      if (hotspotNote) hotspotNote.textContent = hotspotDefault;
    } else {
      targetExplode = 0.85;
      targetX = -18;
      targetY = -24;
      explodeInput.value = '85';
      sound.slide();
    }
    wake();
  });

  stage.addEventListener('pointerdown', (evt) => {
    drag = { id: evt.pointerId, x: evt.clientX, y: evt.clientY, rx: targetX, ry: targetY };
    stage.setPointerCapture(evt.pointerId);
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove', (evt) => {
    if (!drag || evt.pointerId !== drag.id) return;
    targetY = drag.ry + (evt.clientX - drag.x) * 0.35;
    targetX = Math.max(-68, Math.min(68, drag.rx - (evt.clientY - drag.y) * 0.35));
    wake();
  });
  function endDrag(evt: PointerEvent): void {
    if (!drag || evt.pointerId !== drag.id) return;
    drag = null;
    stage!.classList.remove('is-dragging');
    try {
      stage!.releasePointerCapture(evt.pointerId);
    } catch {
      /* ignore */
    }
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('keydown', (evt) => {
    const stepAngle = 8;
    if (evt.key === 'ArrowLeft') targetY -= stepAngle;
    else if (evt.key === 'ArrowRight') targetY += stepAngle;
    else if (evt.key === 'ArrowUp') targetX = Math.max(-68, targetX - stepAngle);
    else if (evt.key === 'ArrowDown') targetX = Math.min(68, targetX + stepAngle);
    else if (evt.key === 'Home') {
      targetExplode = 0;
      targetX = 0;
      targetY = 0;
      explodeInput.value = '0';
      pendingClunk = true;
      wake();
      evt.preventDefault();
      return;
    } else return;
    evt.preventDefault();
    wake();
  });

  const hotspotNotes: Record<string, string> = {
    barrel:
      'The barrel sits in the movement layer, the bottom slice. Its mainspring stores the energy for the whole train, and the bridges clamp it in place.',
    escape:
      'The escape wheel lives in the movement layer too, beside the pallet fork. The bridges hold its pivots so it can step one tooth at a time.',
    balance:
      'The balance and hairspring sit in the movement layer, under the balance cock on the bridges. The dial hides all three parts when the watch is closed.',
  };
  for (const btn of Array.from(document.querySelectorAll<HTMLButtonElement>('[data-hotspot]'))) {
    btn.addEventListener('click', () => {
      const key = btn.dataset.hotspot ?? '';
      const already = btn.classList.contains('is-active');
      for (const other of Array.from(
        document.querySelectorAll<HTMLButtonElement>('[data-hotspot]'),
      )) {
        other.classList.toggle('is-active', other === btn && !already);
      }
      if (already) {
        stage.dataset.part = '';
        if (hotspotNote) hotspotNote.textContent = hotspotDefault;
        return;
      }
      sound.tick();
      stage.dataset.part = key;
      if (hotspotNote) hotspotNote.textContent = hotspotNotes[key] ?? '';
      // Lift the layers so the chosen part is actually visible.
      if (targetExplode < 0.55) {
        targetExplode = 0.7;
        explodeInput.value = '70';
        wake();
      }
    });
  }

  if (reduced) {
    targetExplode = 0.35;
    explode = 0.35;
    explodeInput.value = '35';
    apply();
  }
}
