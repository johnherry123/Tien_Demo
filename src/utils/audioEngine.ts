import gsap from 'gsap';
import { weddingData } from '../data/weddingData';

type Listener = (isPlaying: boolean) => void;

class WeddingAudioEngine {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private fallbackTimer: number | null = null;
  private usingFallback = false;
  private unlocked = false;
  private isPlaying = false;
  private listeners = new Set<Listener>();
  private noteIndex = 0;

  private ensureAudioEl(): HTMLAudioElement {
    if (!this.audioEl) {
      const el = new Audio(weddingData.audio.src);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      el.setAttribute('playsinline', 'true');
      this.audioEl = el;
    }
    return this.audioEl;
  }

  private notify(): void {
    this.listeners.forEach((cb) => cb(this.isPlaying));
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  /**
   * WebKit/iOS/Zalo safe unlock: MUST be invoked synchronously inside the FIRST pointerdown.
   * Starts playback at volume = 0 then tweens volume -> 0.6 over 2s using GSAP.
   * Falls back cleanly to a polyphonic Web Audio API music-box melody if HTMLAudio fails.
   */
  public unlockAndFadeIn(): void {
    if (this.unlocked) return;
    this.unlocked = true;

    const el = this.ensureAudioEl();
    el.volume = 0;

    try {
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            this.usingFallback = false;
            this.isPlaying = true;
            this.notify();
            gsap.killTweensOf(el);
            gsap.to(el, { volume: 0.6, duration: 2.0, ease: 'power2.out' });
          })
          .catch(() => {
            this.startWebAudioFallback();
          });
      } else {
        this.isPlaying = true;
        this.notify();
        gsap.to(el, { volume: 0.6, duration: 2.0, ease: 'power2.out' });
      }
    } catch {
      this.startWebAudioFallback();
    }
  }

  private startWebAudioFallback(): void {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!this.audioCtx) {
        this.audioCtx = new AudioCtx();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.setValueAtTime(0.001, this.audioCtx.currentTime);
        this.masterGain.connect(this.audioCtx.destination);
      }
      if (this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume();
      }
      this.usingFallback = true;
      this.isPlaying = true;
      this.notify();

      const now = this.audioCtx.currentTime;
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(0.001, now);
        this.masterGain.gain.linearRampToValueAtTime(0.24, now + 2.0);
      }

      if (this.fallbackTimer === null) {
        const arpFreqs = [
          349.23, 440.0, 523.25, 659.25, 783.99, 659.25,
          329.63, 392.0, 493.88, 587.33, 783.99, 587.33,
          293.66, 349.23, 440.0, 523.25, 659.25, 587.33,
          261.63, 392.0, 493.88, 587.33, 659.25, 523.25,
        ];
        const playStep = () => {
          if (!this.isPlaying || !this.audioCtx || !this.masterGain) return;
          const t = this.audioCtx.currentTime;
          const freq = arpFreqs[this.noteIndex % arpFreqs.length];
          this.noteIndex += 1;

          const osc = this.audioCtx.createOscillator();
          const gain = this.audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);

          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.25, t + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);

          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(t);
          osc.stop(t + 2.3);
        };

        playStep();
        this.fallbackTimer = window.setInterval(playStep, 650);
      }
    } catch {
      this.isPlaying = false;
      this.notify();
    }
  }

  public togglePlayback(): void {
    if (!this.unlocked) {
      this.unlockAndFadeIn();
      return;
    }

    if (this.usingFallback) {
      if (this.isPlaying) {
        this.isPlaying = false;
        if (this.masterGain && this.audioCtx) {
          this.masterGain.gain.linearRampToValueAtTime(0.0001, this.audioCtx.currentTime + 0.4);
        }
        if (this.fallbackTimer !== null) {
          window.clearInterval(this.fallbackTimer);
          this.fallbackTimer = null;
        }
        this.notify();
      } else {
        this.startWebAudioFallback();
      }
      return;
    }

    const el = this.ensureAudioEl();
    if (this.isPlaying) {
      this.isPlaying = false;
      this.notify();
      gsap.killTweensOf(el);
      gsap.to(el, {
        volume: 0,
        duration: 0.5,
        ease: 'power2.out',
        onComplete: () => {
          if (!this.isPlaying) el.pause();
        },
      });
    } else {
      this.isPlaying = true;
      this.notify();
      el.volume = 0;
      void el.play().then(() => {
        gsap.killTweensOf(el);
        gsap.to(el, { volume: 0.6, duration: 1.2, ease: 'power2.out' });
      }).catch(() => {
        this.startWebAudioFallback();
      });
    }
  }
}

export const weddingAudio = new WeddingAudioEngine();
