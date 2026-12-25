import type { GameEvent } from '../game/types';

/**
 * Pure Web Audio synthesizer for all SFX, engine rumble, police siren, and fanfares.
 * Unlocks gracefully on first user gesture.
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engineOsc: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private sirenOsc: OscillatorNode | null = null;
  private sirenGain: GainNode | null = null;
  private volume = 0.7;
  private sirenPhase = 0;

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
      this.masterGain.gain.value = this.volume * 0.65;
      this.masterGain.connect(this.ctx.destination);

      // Continuous vehicle engine oscillator
      this.engineOsc = this.ctx.createOscillator();
      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 55;
      const engFilter = this.ctx.createBiquadFilter();
      engFilter.type = 'lowpass';
      engFilter.frequency.value = 220;
      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;
      this.engineOsc.connect(engFilter);
      engFilter.connect(this.engineGain);
      this.engineGain.connect(this.masterGain);
      this.engineOsc.start();

      // Continuous police siren oscillator
      this.sirenOsc = this.ctx.createOscillator();
      this.sirenOsc.type = 'triangle';
      this.sirenOsc.frequency.value = 620;
      this.sirenGain = this.ctx.createGain();
      this.sirenGain.gain.value = 0;
      this.sirenOsc.connect(this.sirenGain);
      this.sirenGain.connect(this.masterGain);
      this.sirenOsc.start();
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.65, this.ctx.currentTime, 0.04);
    }
  }

  updateContinuous(inVehicle: boolean, speedAbs: number, sirenIntensity: number, dt: number, paused: boolean): void {
    if (!this.ctx || !this.engineGain || !this.engineOsc || !this.sirenGain || !this.sirenOsc) return;
    const now = this.ctx.currentTime;
    if (paused) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.05);
      this.sirenGain.gain.setTargetAtTime(0, now, 0.05);
      return;
    }
    if (inVehicle) {
      const freq = 48 + Math.min(speedAbs, 36) * 3.1;
      this.engineOsc.frequency.setTargetAtTime(freq, now, 0.06);
      this.engineGain.gain.setTargetAtTime(0.08 + Math.min(speedAbs / 35, 1) * 0.09, now, 0.06);
    } else {
      this.engineGain.gain.setTargetAtTime(0, now, 0.08);
    }

    if (sirenIntensity > 0.05) {
      this.sirenPhase += dt * 2.2;
      const wail = 610 + Math.sin(this.sirenPhase) * 240;
      this.sirenOsc.frequency.setTargetAtTime(wail, now, 0.05);
      this.sirenGain.gain.setTargetAtTime(Math.min(0.09, sirenIntensity * 0.085), now, 0.08);
    } else {
      this.sirenGain.gain.setTargetAtTime(0, now, 0.08);
    }
  }

  playEvents(events: GameEvent[]): void {
    if (!this.ctx || !this.masterGain) return;
    for (const e of events) {
      switch (e.type) {
        case 'gunshot':
          this.playGunshot(e.byPlayer ? 0.35 : 0.16);
          break;
        case 'punch':
          this.playThud(e.hit ? 0.32 : 0.12, e.hit ? 140 : 210);
          break;
        case 'crash':
          this.playCrash(e.intensity);
          break;
        case 'ped_hit':
          this.playThud(0.28, 110);
          break;
        case 'horn':
          this.playTone(340, 0.24, 'square', 0.16, 420);
          break;
        case 'door':
          this.playThud(0.22, 160);
          break;
        case 'step':
          this.playThud(e.sprint ? 0.08 : 0.04, e.sprint ? 190 : 140);
          break;
        case 'jump':
          this.playTone(180, 0.14, 'sine', 0.1, 310);
          break;
        case 'pickup':
          this.playChime([660, 880, 1175], 0.08);
          break;
        case 'checkpoint':
          this.playChime([523, 784], 0.07);
          break;
        case 'respray':
          this.playNoiseBurst(0.55, 1800, 0.22);
          setTimeout(() => this.playChime([523, 659, 784, 1046], 0.07), 320);
          break;
        case 'alarm':
          this.playChime([920, 680, 920, 680], 0.09);
          break;
        case 'mission_start':
          this.playChime([261, 329, 392, 523], 0.1);
          break;
        case 'mission_passed':
          this.playChime([392, 523, 659, 784, 1046], 0.13);
          break;
        case 'mission_failed':
          this.playChime([311, 277, 233], 0.18);
          break;
        case 'wasted':
          this.playTone(160, 1.35, 'sawtooth', 0.28, 48);
          break;
        case 'busted':
          this.playChime([587, 440, 293], 0.22);
          break;
        default:
          break;
      }
    }
  }

  private playGunshot(gain: number): void {
    this.playNoiseBurst(0.11, 1400, gain);
    this.playTone(130, 0.1, 'triangle', gain * 0.8, 42);
  }

  private playCrash(intensity: number): void {
    const g = 0.14 + intensity * 0.26;
    this.playNoiseBurst(0.24, 700, g);
    this.playThud(g, 90);
  }

  private playThud(gain: number, freq: number): void {
    this.playTone(freq, 0.11, 'sine', gain, 48);
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    gain: number,
    endFreq?: number,
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    g.gain.setValueAtTime(gain, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playNoiseBurst(duration: number, cutoff: number, gain: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const sampleCount = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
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

  private playChime(notes: number[], stepSec: number): void {
    if (!this.ctx || !this.masterGain) return;
    notes.forEach((n, idx) => {
      setTimeout(() => {
        this.playTone(n, stepSec * 2.2, 'triangle', 0.16);
      }, idx * stepSec * 1000);
    });
  }

  dispose(): void {
    try {
      this.engineOsc?.stop();
      this.sirenOsc?.stop();
      void this.ctx?.close();
    } catch {
      // ignore
    }
    this.ctx = null;
  }
}
