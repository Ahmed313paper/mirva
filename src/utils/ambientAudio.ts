export interface AmbientChord {
  name: string;
  frequencies: readonly number[];
}

// Warm calm progression: Cmaj9 -> Am9 -> Fmaj7 -> Em7 (432/440 standard balanced studio pads)
export const AMBIENT_CHORD_PROGRESSION: readonly AmbientChord[] = [
  {name: 'Cmaj9', frequencies: [130.81, 196.0, 246.94, 293.66, 329.63]},
  {name: 'Am9', frequencies: [110.0, 164.81, 220.0, 246.94, 261.63]},
  {name: 'Fmaj7', frequencies: [87.31, 174.61, 220.0, 261.63, 329.63]},
  {name: 'Em7', frequencies: [82.41, 164.81, 196.0, 246.94, 293.66]},
];

export const AMBIENT_STORAGE_KEY = 'mivra_ambient_music';
export const AMBIENT_MASTER_GAIN_MOBILE = 0.20;
export const AMBIENT_MASTER_GAIN_DESKTOP = 0.065;
export const AMBIENT_LOWPASS_HZ_MOBILE = 980;
export const AMBIENT_LOWPASS_HZ_DESKTOP = 720;
export const AMBIENT_PRESENCE_FREQ_HZ = 1150;
export const AMBIENT_PRESENCE_Q = 0.9;
export const AMBIENT_PRESENCE_GAIN_MOBILE_DB = 3.5;
export const AMBIENT_PRESENCE_GAIN_DESKTOP_DB = 0;
export const AMBIENT_COMPRESSOR_CONFIG = {
  threshold: -20,
  knee: 12,
  ratio: 4,
  attack: 0.01,
  release: 0.25,
} as const;
export const AMBIENT_CHORD_DURATION_MS = 5600;
export const AMBIENT_ATTACK_SEC = 2.0;
export const AMBIENT_RELEASE_SEC = 2.3;

export interface AmbientAudioProfile {
  isMobileOrTablet: boolean;
  masterGain: number;
  lowpassHz: number;
  presenceFreqHz: number;
  presenceQ: number;
  presenceGainDb: number;
}

export function isMobileOrTabletDevice(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const coarsePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    const hasTouchPoints =
      typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0;
    const isIosDataset =
      typeof document !== 'undefined' &&
      document.documentElement?.dataset?.ios === 'true';
    return Boolean(coarsePointer || hasTouchPoints || isIosDataset);
  } catch {
    return false;
  }
}

export function resolveAmbientAudioProfile(
  isMobileOrTablet: boolean
): AmbientAudioProfile {
  return {
    isMobileOrTablet,
    masterGain: isMobileOrTablet
      ? AMBIENT_MASTER_GAIN_MOBILE
      : AMBIENT_MASTER_GAIN_DESKTOP,
    lowpassHz: isMobileOrTablet
      ? AMBIENT_LOWPASS_HZ_MOBILE
      : AMBIENT_LOWPASS_HZ_DESKTOP,
    presenceFreqHz: AMBIENT_PRESENCE_FREQ_HZ,
    presenceQ: AMBIENT_PRESENCE_Q,
    presenceGainDb: isMobileOrTablet
      ? AMBIENT_PRESENCE_GAIN_MOBILE_DB
      : AMBIENT_PRESENCE_GAIN_DESKTOP_DB,
  };
}

export function configureIosAudioSession(): void {
  try {
    if (typeof navigator !== 'undefined' && 'audioSession' in navigator) {
      const nav = navigator as unknown as {audioSession?: {type: string}};
      if (nav.audioSession) {
        nav.audioSession.type = 'playback';
      }
    }
  } catch {
    // Ignore on browsers without navigator.audioSession support
  }
}

export function getChordByStep(step: number): AmbientChord {
  const len = AMBIENT_CHORD_PROGRESSION.length;
  const idx = ((step % len) + len) % len;
  return AMBIENT_CHORD_PROGRESSION[idx];
}

export function readInitialMusicPreference(
  storage?: Pick<Storage, 'getItem'> | null
): boolean {
  try {
    const target =
      storage !== undefined
        ? storage
        : typeof localStorage !== 'undefined'
          ? localStorage
          : null;
    if (!target) return true;
    return target.getItem(AMBIENT_STORAGE_KEY) !== 'false';
  } catch {
    return true;
  }
}

export function persistMusicPreference(
  enabled: boolean,
  storage?: Pick<Storage, 'setItem'> | null
): void {
  try {
    const target =
      storage !== undefined
        ? storage
        : typeof localStorage !== 'undefined'
          ? localStorage
          : null;
    target?.setItem(AMBIENT_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors in restricted WebViews / private mode
  }
}

interface ActiveChordNodes {
  oscillators: OscillatorNode[];
  gains: GainNode[];
}

export type AudioStateListener = (running: boolean) => void;

export class AmbientSoundscapeEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private presenceFilter: BiquadFilterNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private timerId: number | null = null;
  private pauseTimeoutId: number | null = null;
  private step = 0;
  private playing = false;
  private wantPlaying = false;
  private unlocked = false;
  private activeNodes: ActiveChordNodes[] = [];
  private listeners = new Set<AudioStateListener>();

  constructor(onStateChange?: AudioStateListener) {
    if (onStateChange) {
      this.listeners.add(onStateChange);
    }
  }

  public subscribe(listener: AudioStateListener): () => void {
    this.listeners.add(listener);
    listener(this.isRunning());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyState(): void {
    const running = this.isRunning();
    for (const listener of this.listeners) {
      listener(running);
    }
  }

  private getCurrentProfile(): AmbientAudioProfile {
    return resolveAmbientAudioProfile(isMobileOrTabletDevice());
  }

  private ensureContext(): boolean {
    configureIosAudioSession();
    if (this.ctx) return true;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext?: typeof AudioContext})
          .webkitAudioContext;
      if (!AudioCtx) return false;

      const ctx = new AudioCtx();
      const profile = this.getCurrentProfile();
      const now = ctx.currentTime;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(profile.lowpassHz, now);
      filter.Q.setValueAtTime(0.65, now);

      const presenceFilter = ctx.createBiquadFilter();
      presenceFilter.type = 'peaking';
      presenceFilter.frequency.setValueAtTime(profile.presenceFreqHz, now);
      presenceFilter.Q.setValueAtTime(profile.presenceQ, now);
      presenceFilter.gain.setValueAtTime(profile.presenceGainDb, now);

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(
        AMBIENT_COMPRESSOR_CONFIG.threshold,
        now
      );
      compressor.knee.setValueAtTime(AMBIENT_COMPRESSOR_CONFIG.knee, now);
      compressor.ratio.setValueAtTime(AMBIENT_COMPRESSOR_CONFIG.ratio, now);
      compressor.attack.setValueAtTime(AMBIENT_COMPRESSOR_CONFIG.attack, now);
      compressor.release.setValueAtTime(AMBIENT_COMPRESSOR_CONFIG.release, now);

      filter.connect(presenceFilter);
      presenceFilter.connect(masterGain);
      masterGain.connect(compressor);
      compressor.connect(ctx.destination);

      ctx.onstatechange = () => {
        if (ctx.state === 'running') {
          this.unlocked = true;
        }
        this.notifyState();
      };

      if (ctx.state === 'running') {
        this.unlocked = true;
      }

      this.ctx = ctx;
      this.masterGain = masterGain;
      this.filter = filter;
      this.presenceFilter = presenceFilter;
      this.compressor = compressor;
      return true;
    } catch {
      return false;
    }
  }

  private primeSilentBuffer(): void {
    if (!this.ctx || this.unlocked) return;
    try {
      const buffer = this.ctx.createBuffer(
        1,
        1,
        this.ctx.sampleRate || 22050
      );
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(this.ctx.destination);
      source.start(0);
      source.onended = () => {
        try {
          source.disconnect();
        } catch {
          // Ignore disconnect errors
        }
      };
    } catch {
      // Ignore silent buffer priming errors
    }
  }

  private activateRunningPlayback(fadeInSec: number): void {
    if (!this.ctx || !this.masterGain || this.ctx.state !== 'running' || !this.wantPlaying) {
      return;
    }

    const profile = this.getCurrentProfile();
    const now = this.ctx.currentTime;
    const rampDuration = Math.max(fadeInSec, 0.05);

    if (this.filter) {
      this.filter.frequency.setValueAtTime(profile.lowpassHz, now);
    }
    if (this.presenceFilter) {
      this.presenceFilter.frequency.setValueAtTime(
        profile.presenceFreqHz,
        now
      );
      this.presenceFilter.Q.setValueAtTime(profile.presenceQ, now);
      this.presenceFilter.gain.setValueAtTime(profile.presenceGainDb, now);
    }

    // Schedule ramp only when AudioContext is live & running using live currentTime
    if (!this.playing) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0.0001, now);
      this.masterGain.gain.linearRampToValueAtTime(
        profile.masterGain,
        now + rampDuration
      );

      this.playing = true;
      this.scheduleCurrentChord();
      if (this.timerId === null) {
        this.timerId = window.setInterval(() => {
          if (this.playing && this.ctx?.state === 'running') {
            this.step += 1;
            this.scheduleCurrentChord();
          }
        }, AMBIENT_CHORD_DURATION_MS);
      }
    }

    this.notifyState();
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public isRunning(): boolean {
    return this.playing && this.ctx?.state === 'running';
  }

  public isUnlocked(): boolean {
    return this.unlocked || this.ctx?.state === 'running';
  }

  public getContextState(): AudioContextState | 'uninitialized' {
    return this.ctx ? this.ctx.state : 'uninitialized';
  }

  /**
   * Attempts immediate playback on mount without forcing resume outside a gesture.
   * Returns true if AudioContext is already running, false if awaiting first user gesture.
   */
  public tryAutoStart(): boolean {
    if (!this.ensureContext() || !this.ctx || !this.masterGain) {
      return false;
    }

    if (this.ctx.state === 'running') {
      return this.start(0.6);
    }

    this.wantPlaying = true;
    this.notifyState();
    return false;
  }

  /**
   * Starts or resumes playback inside a synchronous user gesture handler.
   * Never schedules gain ramps while AudioContext is suspended.
   */
  public start(fadeInSec = 0.6): boolean {
    configureIosAudioSession();
    if (!this.ensureContext() || !this.ctx || !this.masterGain) {
      return false;
    }

    try {
      if (this.pauseTimeoutId !== null) {
        window.clearTimeout(this.pauseTimeoutId);
        this.pauseTimeoutId = null;
      }

      this.wantPlaying = true;

      if (this.ctx.state === 'running') {
        this.unlocked = true;
        this.activateRunningPlayback(fadeInSec);
        return true;
      }

      // Play a silent 1-sample buffer synchronously inside the user gesture to unlock iOS hardware audio
      this.primeSilentBuffer();

      // Resume first, then schedule gain ramp & chords inside .then() ONLY once state === 'running'
      void this.ctx
        .resume()
        .then(() => {
          if (this.ctx?.state === 'running') {
            this.unlocked = true;
            if (this.wantPlaying) {
              this.activateRunningPlayback(fadeInSec);
            } else {
              this.notifyState();
            }
          } else {
            this.notifyState();
          }
        })
        .catch(() => {
          this.notifyState();
        });

      this.notifyState();
      return true;
    } catch {
      return false;
    }
  }

  public pause(fadeOutSec = 0.35): void {
    this.wantPlaying = false;
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.pauseTimeoutId !== null) {
      window.clearTimeout(this.pauseTimeoutId);
      this.pauseTimeoutId = null;
    }

    if (!this.ctx || !this.masterGain) {
      this.notifyState();
      return;
    }

    try {
      if (this.ctx.state !== 'running') {
        this.stopAllActiveNodes();
        this.notifyState();
        return;
      }

      const now = this.ctx.currentTime;
      const rampDuration = Math.max(fadeOutSec, 0.05);
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(this.masterGain.gain.value, 0.0001),
        now
      );
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + rampDuration);

      this.notifyState();

      this.pauseTimeoutId = window.setTimeout(() => {
        this.pauseTimeoutId = null;
        if (!this.wantPlaying) {
          this.stopAllActiveNodes();
          if (this.ctx && this.ctx.state === 'running') {
            void this.ctx.suspend().catch(() => {});
          }
          this.notifyState();
        }
      }, Math.round(rampDuration * 1000) + 30);
    } catch {
      this.stopAllActiveNodes();
      this.notifyState();
    }
  }

  private scheduleCurrentChord(): void {
    if (!this.ctx || !this.filter) return;

    const chord = getChordByStep(this.step);
    const now = this.ctx.currentTime;
    const totalSec = AMBIENT_CHORD_DURATION_MS / 1000 + AMBIENT_RELEASE_SEC;
    const perVoicePeak = 1 / (chord.frequencies.length * 1.8);

    const oscillators: OscillatorNode[] = [];
    const gains: GainNode[] = [];

    chord.frequencies.forEach((freq, idx) => {
      if (!this.ctx || !this.filter) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(idx % 2 === 0 ? -4 : 4, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(perVoicePeak, now + AMBIENT_ATTACK_SEC);
      gain.gain.setValueAtTime(
        perVoicePeak,
        now + AMBIENT_CHORD_DURATION_MS / 1000 - 0.3
      );
      gain.gain.linearRampToValueAtTime(0.0001, now + totalSec);

      osc.connect(gain);
      gain.connect(this.filter);

      osc.start(now);
      osc.stop(now + totalSec + 0.05);

      oscillators.push(osc);
      gains.push(gain);
    });

    const entry: ActiveChordNodes = {oscillators, gains};
    this.activeNodes.push(entry);

    if (this.activeNodes.length > 3) {
      this.activeNodes.shift();
    }
  }

  private stopAllActiveNodes(): void {
    for (const entry of this.activeNodes) {
      for (const osc of entry.oscillators) {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already-stopped oscillators
        }
      }
      for (const gain of entry.gains) {
        try {
          gain.disconnect();
        } catch {
          // Ignore already-disconnected nodes
        }
      }
    }
    this.activeNodes = [];
  }

  public dispose(): void {
    this.wantPlaying = false;
    this.playing = false;
    this.listeners.clear();
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.pauseTimeoutId !== null) {
      window.clearTimeout(this.pauseTimeoutId);
      this.pauseTimeoutId = null;
    }
    this.stopAllActiveNodes();
    if (this.filter) {
      try {
        this.filter.disconnect();
      } catch {}
      this.filter = null;
    }
    if (this.presenceFilter) {
      try {
        this.presenceFilter.disconnect();
      } catch {}
      this.presenceFilter = null;
    }
    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {}
      this.masterGain = null;
    }
    if (this.compressor) {
      try {
        this.compressor.disconnect();
      } catch {}
      this.compressor = null;
    }
    if (this.ctx) {
      try {
        this.ctx.onstatechange = null;
        void this.ctx.close();
      } catch {}
      this.ctx = null;
    }
  }
}
