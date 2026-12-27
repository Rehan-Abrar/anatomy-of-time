/** Small shared browser helpers for the W02 prototypes. */

export interface PressRotationOptions {
  /** Called with an incremental rotation in revolutions (positive = clockwise). */
  onTurn: (revolutions: number) => void;
  /** Degrees of rotary drag that count as one revolution. */
  degreesPerRevolution?: number;
}

/**
 * Turns circular pointer drags around an element's centre into revolutions.
 * Works with mouse, pen and touch via Pointer Events.
 */
export function attachRotaryDrag(element: HTMLElement, options: PressRotationOptions): () => void {
  const degreesPerRevolution = options.degreesPerRevolution ?? 360;
  let activePointer: number | null = null;
  let lastAngle = 0;

  function angleFromCentre(event: PointerEvent): number {
    const rect = element.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI;
  }

  function onDown(event: PointerEvent) {
    if (activePointer !== null) {
      return;
    }
    activePointer = event.pointerId;
    lastAngle = angleFromCentre(event);
    element.setPointerCapture?.(event.pointerId);
    element.classList.add('is-turning');
    event.preventDefault();
  }

  function onMove(event: PointerEvent) {
    if (event.pointerId !== activePointer) {
      return;
    }
    const angle = angleFromCentre(event);
    let delta = angle - lastAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    lastAngle = angle;
    if (delta !== 0) {
      options.onTurn(delta / degreesPerRevolution);
    }
  }

  function onUp(event: PointerEvent) {
    if (event.pointerId !== activePointer) {
      return;
    }
    activePointer = null;
    element.classList.remove('is-turning');
  }

  element.addEventListener('pointerdown', onDown);
  element.addEventListener('pointermove', onMove);
  element.addEventListener('pointerup', onUp);
  element.addEventListener('pointercancel', onUp);

  return () => {
    element.removeEventListener('pointerdown', onDown);
    element.removeEventListener('pointermove', onMove);
    element.removeEventListener('pointerup', onUp);
    element.removeEventListener('pointercancel', onUp);
  };
}

export interface LoopHandle {
  stop: () => void;
}

/** requestAnimationFrame loop with clamped delta time. */
export function startLoop(onFrame: (dtSeconds: number) => void): LoopHandle {
  let raf = 0;
  let last = performance.now();
  let stopped = false;

  function frame(now: number) {
    if (stopped) return;
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (dt > 0) onFrame(dt);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return {
    stop() {
      stopped = true;
      cancelAnimationFrame(raf);
    },
  };
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function setText(root: ParentNode, testId: string, text: string): void {
  const el = root.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
  if (el && el.textContent !== text) {
    el.textContent = text;
  }
}

export function percent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

/** Cupertino-style rotary angle attribute for SVG groups. */
export function rotateAttr(degrees: number, cx: number, cy: number): string {
  return `rotate(${degrees.toFixed(2)} ${cx} ${cy})`;
}
