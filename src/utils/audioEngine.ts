import type { TrackItem } from '../data/albumData';

type BeatListener = (step: number, preset: TrackItem['synthPreset']) => void;

class CortisAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private currentPreset: TrackItem['synthPreset'] | null = null;
  private step = 0;
  private listeners = new Set<BeatListener>();
  private isPlayingState = false;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public subscribe(listener: BeatListener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getIsPlaying() {
    return this.isPlayingState;
  }

  public playTrack(preset: TrackItem['synthPreset'], bpm: number) {
    this.stop();
    this.ensureContext();
    this.currentPreset = preset;
    this.isPlayingState = true;
    this.step = 0;

    // 16th-note step duration in ms
    const stepMs = (60 / bpm / 4) * 1000;
    this.triggerStep();
    this.intervalId = window.setInterval(() => {
      this.step = (this.step + 1) % 16;
      this.triggerStep();
    }, stepMs);
  }

  public stop() {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isPlayingState = false;
    this.currentPreset = null;
  }

  private triggerStep() {
    if (!this.ctx || !this.masterGain || !this.currentPreset) return;
    const now = this.ctx.currentTime;
    const s = this.step;
    const preset = this.currentPreset;

    this.listeners.forEach((fn) => fn(s, preset));

    // Kick drum patterns
    const kickSteps: Record<TrackItem['synthPreset'], number[]> = {
      tnt: [0, 3, 6, 8, 10, 14],
      redred: [0, 4, 8, 10, 12],
      acai: [0, 6, 10],
      ycc: [0, 3, 8, 11, 14],
      wassup: [0, 4, 8, 12],
      mood: [0, 8],
    };

    // Snare / clap patterns
    const snareSteps: Record<TrackItem['synthPreset'], number[]> = {
      tnt: [4, 12],
      redred: [4, 12, 15],
      acai: [4, 12],
      ycc: [4, 12],
      wassup: [4, 12],
      mood: [12],
    };

    // Bass notes in Hz
    const bassLines: Record<TrackItem['synthPreset'], (number | null)[]> = {
      tnt: [55, null, 55, null, 65.41, null, 55, null, 73.42, null, 55, null, 82.41, null, 65.41, null],
      redred: [73.42, 73.42, null, 87.31, 73.42, null, 98, null, 73.42, 73.42, null, 110, 98, null, 87.31, null],
      acai: [82.41, null, null, 98, null, 110, null, null, 73.42, null, null, 98, null, 82.41, null, null],
      ycc: [61.74, null, 61.74, 73.42, null, 61.74, 82.41, null, 61.74, null, 92.5, null, 82.41, null, 73.42, null],
      wassup: [98, null, 110, null, 130.81, null, 98, null, 87.31, null, 98, null, 110, null, 130.81, null],
      mood: [110, null, null, null, 130.81, null, null, null, 98, null, null, null, 123.47, null, null, null],
    };

    // Lead synth accents
    const leadLines: Record<TrackItem['synthPreset'], (number | null)[]> = {
      tnt: [220, null, null, 261.63, null, null, 329.63, null, 293.66, null, null, 220, null, 246.94, null, null],
      redred: [293.66, null, 349.23, null, 440, null, 392, null, 293.66, null, 523.25, null, 440, null, 349.23, null],
      acai: [329.63, null, 392, null, 493.88, null, 440, null, 329.63, null, 392, null, 587.33, null, 493.88, null],
      ycc: [246.94, null, 293.66, 329.63, null, null, 369.99, null, 246.94, null, 440, null, 392, null, 329.63, null],
      wassup: [392, null, 440, null, 523.25, null, 587.33, null, 440, null, 523.25, null, 659.25, null, 587.33, null],
      mood: [440, null, null, 523.25, null, null, 659.25, null, 587.33, null, null, 493.88, null, null, 392, null],
    };

    if (kickSteps[preset].includes(s)) {
      this.playKick(now, preset === 'tnt' || preset === 'redred' ? 145 : 120);
    }
    if (snareSteps[preset].includes(s)) {
      this.playSnare(now);
    }
    if (s % 2 === 0 && preset !== 'mood') {
      this.playHat(now, s % 4 === 2 ? 0.09 : 0.04);
    }

    const bassFreq = bassLines[preset][s];
    if (bassFreq) {
      this.playBass(now, bassFreq, preset === 'redred' || preset === 'tnt' ? 'sawtooth' : 'triangle');
    }

    const leadFreq = leadLines[preset][s];
    if (leadFreq) {
      this.playLead(now, leadFreq, preset === 'mood' ? 0.45 : 0.18, preset === 'mood' ? 'sine' : 'square');
    }
  }

  private playKick(time: number, startFreq: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.14);
    gain.gain.setValueAtTime(0.85, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.19);
  }

  private playSnare(time: number) {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = this.ctx.sampleRate * 0.12;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 950;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.32, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(time);
  }

  private playHat(time: number, level: number) {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = this.ctx.sampleRate * 0.04;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6500;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(time);
  }

  private playBass(time: number, freq: number, type: OscillatorType) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(750, time);
    filter.frequency.exponentialRampToValueAtTime(220, time + 0.18);
    gain.gain.setValueAtTime(0.4, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.2);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.21);
  }

  private playLead(time: number, freq: number, duration: number, type: OscillatorType) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, time);
    gain.gain.setValueAtTime(0.14, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }
}

export const audioEngine = new CortisAudioEngine();
