/**
 * Lightweight Web Audio synthesizer for delicate music-box chimes,
 * countdown ticks, envelope reveal, and soft firework pops.
 * Requires user interaction to unlock AudioContext on iOS/Safari.
 */

class GentleAudio {
  private ctx: AudioContext | null = null;
  private enabled = false;

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (next) {
      const ctx = this.ensureContext();
      if (ctx) {
        this.playChime(587.33, 0.08, 0.35);
      }
    }
  }

  public isEnabled() {
    return this.enabled;
  }

  public playChime(freq = 523.25, gainPeak = 0.07, duration = 0.65) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public playStartChord() {
    if (!this.enabled) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      window.setTimeout(() => this.playChime(freq, 0.06, 0.9), i * 95);
    });
  }

  public playEnvelopeOpen() {
    if (!this.enabled) return;
    [440, 554.37, 659.25, 880].forEach((freq, i) => {
      window.setTimeout(() => this.playChime(freq, 0.055, 0.8), i * 110);
    });
  }

  public playTick(accent = false) {
    if (!this.enabled) return;
    this.playChime(accent ? 880 : 659.25, accent ? 0.07 : 0.028, 0.16);
  }

  public playFireworkPop() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.18);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(900 + Math.random() * 700, now);
    filter.Q.setValueAtTime(1.2, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  public playCelebrationFanfare() {
    if (!this.enabled) return;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      window.setTimeout(() => this.playChime(n, 0.065, 1.1), idx * 90);
    });
  }
}

export const gentleAudio = new GentleAudio();
