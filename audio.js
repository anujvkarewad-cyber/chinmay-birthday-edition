// Web Audio music-box birthday melody + subtle SFX + optional custom audio playback

class ScrapbookAudio {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.stepIndex = 0;
    this.customAudio = null;
    this.customUrl = '';
    this.onStateChange = null;

    // Gentle romantic music-box melody inspired by a warm birthday lullaby (frequencies in Hz)
    this.melody = [
      [392.0, 0.4], [392.0, 0.25], [440.0, 0.6], [392.0, 0.6], [523.25, 0.6], [493.88, 1.0],
      [392.0, 0.4], [392.0, 0.25], [440.0, 0.6], [392.0, 0.6], [587.33, 0.6], [523.25, 1.0],
      [392.0, 0.4], [392.0, 0.25], [783.99, 0.6], [659.25, 0.6], [523.25, 0.6], [493.88, 0.6], [440.0, 0.9],
      [698.46, 0.4], [698.46, 0.25], [659.25, 0.6], [523.25, 0.6], [587.33, 0.6], [523.25, 1.1],
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setCustomAudio(url) {
    const wasPlaying = this.isPlaying;
    if (wasPlaying) this.pause();
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio = null;
    }
    this.customUrl = url || '';
    if (this.customUrl) {
      this.customAudio = new Audio(this.customUrl);
      this.customAudio.loop = true;
      this.customAudio.volume = 0.65;
    }
    if (wasPlaying) this.play();
  }

  play() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.onStateChange?.(true);

    if (this.customAudio) {
      const track = this.customAudio;
      track.play().catch((error) => {
        if (this.customAudio === track && error.name !== 'AbortError') this.pause();
      });
      return;
    }

    this.ensureContext();
    this.scheduleNextNote();
  }

  pause() {
    this.isPlaying = false;
    this.onStateChange?.(false);

    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  scheduleNextNote() {
    if (!this.isPlaying || !this.ctx) return;
    const [freq, dur] = this.melody[this.stepIndex % this.melody.length];
    this.playBellNote(freq, dur);
    this.stepIndex = (this.stepIndex + 1) % this.melody.length;
    this.timer = setTimeout(() => this.scheduleNextNote(), dur * 680);
  }

  playBellNote(freq, dur) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const hGain = this.ctx.createGain();
    hGain.gain.setValueAtTime(0.08, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.4, dur * 0.95));

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + dur + 0.25);
    harmonic.stop(now + dur + 0.25);
  }

  playPageFlip() {
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.14;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize) * 0.35;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } catch {
      // Ignore audio failures when blocked before interaction
    }
  }

  playShutter() {
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.06);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch {
      // Ignore
    }
  }
}

export const scrapbookAudio = new ScrapbookAudio();
