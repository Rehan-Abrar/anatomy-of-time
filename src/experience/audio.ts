/**
 * Procedural mechanical sound bank.
 *
 * Everything is synthesised with the Web Audio API: no audio files, no
 * attribution requirements. Sounds are short filtered noise bursts and
 * tones modelled on a real movement (ratchet clicks, escapement ticks, a
 * low whirr while a spring discharges). Each sound is rate-limited so
 * rapid events cannot pile up into harsh overlapping audio.
 */

const STORAGE_KEY = 'aot-sound';

export interface Whirr {
  /** 0 = silent, 1 = full speed. */
  set(level: number): void;
  stop(): void;
}

export class SoundBank {
  enabled = true;
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private lastPlayed: Record<string, number> = {};
  private whirrs = new Set<Whirr>();

  constructor() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      this.enabled = saved !== 'off';
    } catch {
      this.enabled = true;
    }
  }

  /** Create or resume the audio context. Must be called from a user gesture. */
  async unlock(): Promise<void> {
    if (!this.enabled) return;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      const ctx = new Ctor();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = 0.85;
      master.connect(ctx.destination);
      this.master = master;
      const length = Math.floor(ctx.sampleRate * 1);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
      this.noise = buffer;
    }
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        /* browser refused; the next gesture will try again */
      }
    }
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    try {
      window.localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch {
      /* storage may be unavailable */
    }
    if (!on) this.stopAllWhirrs();
    else void this.unlock();
  }

  private ready(): boolean {
    return this.enabled && this.ctx !== null && this.master !== null && this.ctx.state === 'running';
  }

  private gate(name: string, minIntervalMs: number): boolean {
    const now = performance.now();
    const last = this.lastPlayed[name] ?? -1e9;
    if (now - last < minIntervalMs) return false;
    this.lastPlayed[name] = now;
    return true;
  }

  private burst(opts: {
    freq: number;
    toFreq?: number;
    q?: number;
    duration: number;
    gain: number;
    type?: BiquadFilterType;
  }): void {
    if (!this.ready() || !this.ctx || !this.noise || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = opts.type ?? 'bandpass';
    filter.frequency.setValueAtTime(opts.freq, t);
    if (opts.toFreq) filter.frequency.exponentialRampToValueAtTime(opts.toFreq, t + opts.duration);
    filter.Q.value = opts.q ?? 4;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, opts.gain), t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + opts.duration);
    src.connect(filter).connect(gain).connect(this.master);
    src.start(t, Math.random() * 0.5);
    src.stop(t + opts.duration + 0.02);
  }

  private tone(opts: {
    freq: number;
    toFreq?: number;
    duration: number;
    gain: number;
    type?: OscillatorType;
  }): void {
    if (!this.ready() || !this.ctx || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = opts.type ?? 'triangle';
    osc.frequency.setValueAtTime(opts.freq, t);
    if (opts.toFreq) osc.frequency.exponentialRampToValueAtTime(opts.toFreq, t + opts.duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, opts.gain), t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + opts.duration);
    osc.connect(gain).connect(this.master);
    osc.start(t);
    osc.stop(t + opts.duration + 0.02);
  }

  /** Escapement tick: tiny bright click with a short wooden body. */
  tick(): void {
    if (!this.gate('tick', 60)) return;
    this.burst({ freq: 2800, q: 6, duration: 0.02, gain: 0.05 });
    this.tone({ freq: 1350, toFreq: 900, duration: 0.035, gain: 0.035 });
  }

  /** Ratchet tooth passing the click: one small metallic snap. */
  ratchet(): void {
    if (!this.gate('ratchet', 34)) return;
    this.burst({ freq: 2400, q: 9, duration: 0.018, gain: 0.09 });
    this.tone({ freq: 1950, toFreq: 1500, duration: 0.028, gain: 0.03, type: 'square' });
  }

  /** Crown turning against the stem: a soft low scrape. */
  wind(): void {
    if (!this.gate('wind', 90)) return;
    this.burst({ freq: 340, q: 1.2, duration: 0.11, gain: 0.035, type: 'lowpass' });
  }

  /** Opening the case: a light metal release. */
  openCase(): void {
    if (!this.gate('open', 200)) return;
    this.burst({ freq: 1900, q: 3, duration: 0.03, gain: 0.07 });
    this.tone({ freq: 420, toFreq: 260, duration: 0.09, gain: 0.05 });
  }

  closeCase(): void {
    if (!this.gate('close', 200)) return;
    this.tone({ freq: 260, toFreq: 150, duration: 0.1, gain: 0.06 });
    this.burst({ freq: 900, q: 2, duration: 0.035, gain: 0.05 });
  }

  /** Catch lifting: a small lever click. */
  latch(): void {
    if (!this.gate('latch', 90)) return;
    this.burst({ freq: 1500, q: 5, duration: 0.025, gain: 0.07 });
    this.tone({ freq: 720, toFreq: 500, duration: 0.05, gain: 0.03 });
  }

  /** Gear start / stop: soft mechanical thunk. */
  clunk(): void {
    if (!this.gate('clunk', 140)) return;
    this.tone({ freq: 190, toFreq: 110, duration: 0.12, gain: 0.06 });
    this.burst({ freq: 600, q: 1.5, duration: 0.04, gain: 0.04, type: 'lowpass' });
  }

  /** Spatial layers sliding: a short airy shh. */
  slide(): void {
    if (!this.gate('slide', 70)) return;
    this.burst({ freq: 900, toFreq: 1700, q: 0.9, duration: 0.085, gain: 0.03 });
  }

  /** Repair solved: two soft ratchet clicks and a settling note. */
  success(): void {
    if (!this.gate('success', 400)) return;
    this.ratchet();
    window.setTimeout(() => this.ratchet(), 90);
    this.tone({ freq: 520, toFreq: 780, duration: 0.18, gain: 0.05 });
  }

  /** A sustained whirr whose pitch and level follow a discharging spring. */
  startWhirr(): Whirr | null {
    if (!this.ready() || !this.ctx || !this.noise || !this.master) return null;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.4;
    filter.frequency.value = 300;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(this.master);
    src.start();
    let stopped = false;
    const whirr: Whirr = {
      set: (level: number) => {
        if (stopped) return;
        const clamped = Math.max(0, Math.min(1, level));
        const t = ctx.currentTime;
        filter.frequency.setTargetAtTime(260 + clamped * 1500, t, 0.05);
        gain.gain.setTargetAtTime(clamped * 0.12, t, 0.04);
      },
      stop: () => {
        if (stopped) return;
        stopped = true;
        const t = ctx.currentTime;
        gain.gain.setTargetAtTime(0, t, 0.05);
        try {
          src.stop(t + 0.35);
        } catch {
          /* already stopped */
        }
        this.whirrs.delete(whirr);
      },
    };
    this.whirrs.add(whirr);
    return whirr;
  }

  stopAllWhirrs(): void {
    for (const whirr of Array.from(this.whirrs)) whirr.stop();
  }
}

/** One shared bank so any module can ask for a sound. */
export const sound = new SoundBank();
