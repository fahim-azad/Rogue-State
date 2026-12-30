import type { GameEvent } from '../game/types';

/**
 * Pure Web Audio synthesizer with AudioContext-scheduled chimes (stops cleanly on pause/dispose),
 * dual-oscillator shifting engine rumble, tire drift screech, ambient breeze, and pitch-jittered SFX.
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engineOsc1: OscillatorNode | null = null;
  private engineOsc2: OscillatorNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private engineGain: GainNode | null = null;
  private sirenOsc: OscillatorNode | null = null;
  private sirenGain: GainNode | null = null;
  private skidGain: GainNode | null = null;
  private skidFilter: BiquadFilterNode | null = null;
  private ambientGain: GainNode | null = null;
  private volume = 0.7;
  private muted = false;
  private sirenPhase = 0;
  private lastContinuousWrite = 0;

  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume * 0.65;
      this.masterGain.connect(this.ctx.destination);

      // Dual-oscillator vehicle engine with RPM-driven lowpass filter
      this.engineOsc1 = this.ctx.createOscillator();
      this.engineOsc1.type = 'sawtooth';
      this.engineOsc1.frequency.value = 52;
      this.engineOsc2 = this.ctx.createOscillator();
      this.engineOsc2.type = 'triangle';
      this.engineOsc2.frequency.value = 104;
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 260;
      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;
      this.engineOsc1.connect(this.engineFilter);
      this.engineOsc2.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.masterGain);
      this.engineOsc1.start();
      this.engineOsc2.start();

      // Continuous police siren oscillator
      this.sirenOsc = this.ctx.createOscillator();
      this.sirenOsc.type = 'triangle';
      this.sirenOsc.frequency.value = 620;
      this.sirenGain = this.ctx.createGain();
      this.sirenGain.gain.value = 0;
      this.sirenOsc.connect(this.sirenGain);
      this.sirenGain.connect(this.masterGain);
      this.sirenOsc.start();

      // Reusable noise buffer for tire screech & coastal ambience
      const noiseBuf = this.makeNoiseBuffer(2.0);
      const skidSrc = this.ctx.createBufferSource();
      skidSrc.buffer = noiseBuf;
      skidSrc.loop = true;
      this.skidFilter = this.ctx.createBiquadFilter();
      this.skidFilter.type = 'bandpass';
      this.skidFilter.frequency.value = 1450;
      this.skidFilter.Q.value = 3.2;
      this.skidGain = this.ctx.createGain();
      this.skidGain.gain.value = 0;
      skidSrc.connect(this.skidFilter);
      this.skidFilter.connect(this.skidGain);
      this.skidGain.connect(this.masterGain);
      skidSrc.start();

      const ambSrc = this.ctx.createBufferSource();
      ambSrc.buffer = noiseBuf;
      ambSrc.loop = true;
      const ambFilter = this.ctx.createBiquadFilter();
      ambFilter.type = 'lowpass';
      ambFilter.frequency.value = 240;
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.018;
      ambSrc.connect(ambFilter);
      ambFilter.connect(this.ambientGain);
      this.ambientGain.connect(this.masterGain);
      ambSrc.start();
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  private makeNoiseBuffer(seconds: number): AudioBuffer {
    const ctx = this.ctx!;
    const count = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, count, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < count; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      const target = this.muted ? 0 : this.volume * 0.65;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.04);
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.setVolume(this.volume);
  }

  isMuted(): boolean {
    return this.muted;
  }

  updateContinuous(
    inVehicle: boolean,
    speedAbs: number,
    skidIntensity: number,
    sirenIntensity: number,
    dt: number,
    paused: boolean,
  ): void {
    if (!this.ctx || !this.engineGain || !this.engineOsc1 || !this.engineOsc2 || !this.engineFilter || !this.sirenGain || !this.sirenOsc || !this.skidGain || !this.skidFilter || !this.ambientGain) return;
    const now = this.ctx.currentTime;
    // Throttle automation writes to ~12Hz: scheduling setTargetAtTime every frame forever
    // bloats the audio timeline and adds main-thread churn for inaudible benefit.
    if (now - this.lastContinuousWrite < 0.08) return;
    this.lastContinuousWrite = now;
    if (paused || this.muted) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.04);
      this.sirenGain.gain.setTargetAtTime(0, now, 0.04);
      this.skidGain.gain.setTargetAtTime(0, now, 0.04);
      this.ambientGain.gain.setTargetAtTime(0, now, 0.06);
      return;
    }

    this.ambientGain.gain.setTargetAtTime(inVehicle ? 0.025 + Math.min(speedAbs / 40, 0.04) : 0.016, now, 0.12);

    if (inVehicle) {
      // Simulate 4-speed automatic gear shifts so engine tone feels dynamic instead of one flat buzz
      const norm = Math.min(speedAbs / 35, 1);
      const gearFrac = norm < 0.25 ? norm / 0.25 : norm < 0.52 ? (norm - 0.25) / 0.27 : norm < 0.78 ? (norm - 0.52) / 0.26 : (norm - 0.78) / 0.22;
      const baseFreq = 46 + gearFrac * 72 + norm * 34;
      this.engineOsc1.frequency.setTargetAtTime(baseFreq, now, 0.05);
      this.engineOsc2.frequency.setTargetAtTime(baseFreq * 1.995, now, 0.05);
      this.engineFilter.frequency.setTargetAtTime(190 + gearFrac * 420 + norm * 240, now, 0.06);
      this.engineGain.gain.setTargetAtTime(0.065 + norm * 0.075, now, 0.05);

      // Tire drift / handbrake squeal
      const sq = Math.max(0, Math.min(1, skidIntensity));
      this.skidFilter.frequency.setTargetAtTime(1250 + sq * 480, now, 0.04);
      this.skidGain.gain.setTargetAtTime(sq * 0.11, now, 0.04);
    } else {
      this.engineGain.gain.setTargetAtTime(0, now, 0.08);
      this.skidGain.gain.setTargetAtTime(0, now, 0.05);
    }

    if (sirenIntensity > 0.05) {
      this.sirenPhase += dt * 2.3;
      const wail = 605 + Math.sin(this.sirenPhase) * 255;
      this.sirenOsc.frequency.setTargetAtTime(wail, now, 0.05);
      this.sirenGain.gain.setTargetAtTime(Math.min(0.085, sirenIntensity * 0.08), now, 0.08);
    } else {
      this.sirenGain.gain.setTargetAtTime(0, now, 0.08);
    }
  }

  playEvents(events: GameEvent[]): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    for (const e of events) {
      const jitter = 0.92 + Math.random() * 0.16;
      switch (e.type) {
        case 'gunshot':
          this.playGunshot(e.byPlayer ? 0.34 : 0.16, jitter, e.weapon);
          break;
        case 'shell':
          this.playToneAt(this.ctx.currentTime + 0.16, 4200 * jitter, 0.035, 'triangle', 0.035, 3100);
          break;
        case 'slash':
          this.playNoiseBurst(0.09, (e.heavy ? 2400 : 3200) * jitter, e.hit ? 0.24 : 0.14);
          if (e.hit) this.playThud(0.24, (e.heavy ? 130 : 185) * jitter);
          break;
        case 'dodge':
          this.playNoiseBurst(0.18, 900 * jitter, 0.14);
          break;
        case 'block':
          this.playToneAt(this.ctx.currentTime, 240 * jitter, 0.08, 'square', 0.14, 140);
          break;
        case 'ko':
          this.playChimeAt([440, 349, 261], 0.11, 0.22);
          break;
        case 'reload':
          this.playChimeAt([280, 420, 620], 0.085, 0.09);
          break;
        case 'punch':
          this.playThud(
            e.hit ? (e.heavy ? 0.42 : 0.3) : 0.12,
            (e.hit ? 120 + (e.comboStep ?? 0) * 28 : 210) * jitter,
          );
          break;
        case 'crash':
          this.playCrash(e.intensity, jitter);
          break;
        case 'ped_hit':
          this.playThud(0.28, 110 * jitter);
          break;
        case 'horn':
          this.playToneAt(this.ctx.currentTime, 340, 0.24, 'square', 0.13, 415);
          this.playToneAt(this.ctx.currentTime, 428, 0.24, 'square', 0.1, 495);
          break;
        case 'door':
          this.playThud(0.22, 155 * jitter);
          break;
        case 'step':
          this.playThud(e.sprint ? 0.075 : 0.038, (e.sprint ? 190 : 140) * jitter);
          break;
        case 'jump':
          this.playToneAt(this.ctx.currentTime, 180 * jitter, 0.14, 'sine', 0.1, 320 * jitter);
          break;
        case 'pickup':
          this.playChimeAt([660, 880, 1175], 0.08, 0.15);
          break;
        case 'checkpoint':
          this.playChimeAt([523, 784], 0.07, 0.14);
          break;
        case 'respray':
          this.playNoiseBurst(0.5, 1900, 0.2);
          this.playChimeAt([523, 659, 784, 1046], 0.07, 0.14, 0.32);
          break;
        case 'refuel':
          this.playNoiseBurst(0.25, 950, 0.14);
          this.playChimeAt([440, 587, 740], 0.065, 0.12, 0.18);
          break;
        case 'alarm':
          this.playChimeAt([920, 680, 920, 680], 0.09, 0.12);
          break;
        case 'mission_start':
          this.playChimeAt([261, 329, 392, 523], 0.1, 0.15);
          break;
        case 'mission_passed':
          this.playChimeAt([392, 523, 659, 784, 1046], 0.13, 0.16);
          break;
        case 'mission_failed':
          this.playChimeAt([311, 277, 233], 0.18, 0.16);
          break;
        case 'wasted':
          this.playToneAt(this.ctx.currentTime, 160, 1.35, 'sawtooth', 0.26, 48);
          break;
        case 'busted':
          this.playChimeAt([587, 440, 293], 0.22, 0.16);
          break;
        default:
          break;
      }
    }
  }

  private playGunshot(gain: number, jitter: number, weapon?: string): void {
    if (weapon === 'shotgun') {
      this.playNoiseBurst(0.22, 920 * jitter, gain * 1.35);
      this.playToneAt(this.ctx!.currentTime, 108 * jitter, 0.18, 'sawtooth', gain * 0.9, 32);
    } else if (weapon === 'smg') {
      this.playNoiseBurst(0.065, 2100 * jitter, gain * 0.72);
      this.playToneAt(this.ctx!.currentTime, 185 * jitter, 0.055, 'triangle', gain * 0.55, 68);
    } else if (weapon === 'rifle') {
      this.playNoiseBurst(0.14, 1750 * jitter, gain * 1.15);
      this.playToneAt(this.ctx!.currentTime, 145 * jitter, 0.12, 'sawtooth', gain * 0.85, 38);
    } else {
      this.playNoiseBurst(0.11, 1450 * jitter, gain);
      this.playToneAt(this.ctx!.currentTime, 132 * jitter, 0.1, 'triangle', gain * 0.78, 42);
    }
  }

  private playCrash(intensity: number, jitter: number): void {
    const g = 0.14 + intensity * 0.26;
    this.playNoiseBurst(0.24, 680 * jitter, g);
    this.playThud(g, 90 * jitter);
  }

  private playThud(gain: number, freq: number): void {
    this.playToneAt(this.ctx!.currentTime, freq, 0.11, 'sine', gain, 48);
  }

  private playToneAt(
    startTime: number,
    freq: number,
    duration: number,
    type: OscillatorType,
    gain: number,
    endFreq?: number,
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
    }
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(gain, startTime + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  private playNoiseBurst(duration: number, cutoff: number, gain: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.makeNoiseBuffer(duration);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  }

  /** AudioContext-timeline scheduling (no leaked setTimeout firing after pause or dispose) */
  private playChimeAt(notes: number[], stepSec: number, gain = 0.15, delaySec = 0): void {
    if (!this.ctx) return;
    const base = this.ctx.currentTime + delaySec;
    notes.forEach((n, idx) => {
      this.playToneAt(base + idx * stepSec, n, stepSec * 2.1, 'triangle', gain);
    });
  }

  dispose(): void {
    try {
      this.engineOsc1?.stop();
      this.engineOsc2?.stop();
      this.sirenOsc?.stop();
      void this.ctx?.close();
    } catch {
      // ignore
    }
    this.ctx = null;
  }
}
