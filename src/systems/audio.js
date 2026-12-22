// Procedural Web Audio API sound engine (zero external files)

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.initialized = false;
    this.toolGain = null;
    this.toolFilter = null;
    this.windGain = null;
    this.windFilter = null;
    this.chimeTimer = 0;
  }

  init() {
    if (this.initialized) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.45;
      this.master.connect(this.ctx.destination);

      const bufSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const out = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufSize; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        out[i] = (b0 + b1 + b2 + w * 0.12) * 0.45;
      }
      this.noiseBuffer = buffer;

      const windSrc = this.ctx.createBufferSource();
      windSrc.buffer = buffer;
      windSrc.loop = true;
      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'lowpass';
      this.windFilter.frequency.value = 340;
      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0.12;
      windSrc.connect(this.windFilter);
      this.windFilter.connect(this.windGain);
      this.windGain.connect(this.master);
      windSrc.start();

      const toolSrc = this.ctx.createBufferSource();
      toolSrc.buffer = buffer;
      toolSrc.loop = true;
      this.toolFilter = this.ctx.createBiquadFilter();
      this.toolFilter.type = 'bandpass';
      this.toolFilter.frequency.value = 950;
      this.toolFilter.Q.value = 1.2;
      this.toolGain = this.ctx.createGain();
      this.toolGain.gain.value = 0.0;
      toolSrc.connect(this.toolFilter);
      this.toolFilter.connect(this.toolGain);
      this.toolGain.connect(this.master);
      toolSrc.start();

      this.initialized = true;
    } catch {
      // Audio unavailable
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(muted ? 0 : 0.45, this.ctx.currentTime, 0.05);
  }

  updateContinuous(dt, isSweeping, toolId, terraProgress, drivingSpeed = 0) {
    if (!this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.windFilter.frequency.setTargetAtTime(340 - terraProgress * 120, now, 0.4);
    this.windGain.gain.setTargetAtTime(0.11 - terraProgress * 0.05, now, 0.4);

    if (isSweeping) {
      let freq = 1050, vol = 0.14, q = 1.1;
      if (toolId === 'broom') { freq = 780; vol = 0.18; }
      else if (toolId === 'vacuum') { freq = 420; vol = 0.24; q = 2.2; }
      else if (toolId === 'plasma') { freq = 1650; vol = 0.20; q = 3.0; }
      else if (toolId === 'laser') { freq = 2200; vol = 0.22; q = 4.2; }
      else if (drivingSpeed > 0.3) { freq = 240 + Math.min(400, drivingSpeed * 20); vol = 0.22; q = 1.6; }
      this.toolFilter.frequency.setTargetAtTime(freq, now, 0.06);
      this.toolFilter.Q.setTargetAtTime(q, now, 0.06);
      this.toolGain.gain.setTargetAtTime(vol, now, 0.05);
    } else if (drivingSpeed > 0.4) {
      this.toolFilter.frequency.setTargetAtTime(160 + Math.min(260, drivingSpeed * 14), now, 0.08);
      this.toolFilter.Q.setTargetAtTime(1.5, now, 0.08);
      this.toolGain.gain.setTargetAtTime(0.12, now, 0.06);
    } else {
      this.toolGain.gain.setTargetAtTime(0.0, now, 0.08);
    }

    this.chimeTimer = Math.max(0, this.chimeTimer - dt);
  }

  playDepositTick(ratio = 0.5) {
    if (!this.initialized || !this.ctx || this.muted || this.chimeTimer > 0) return;
    this.chimeTimer = 0.12;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520 + ratio * 380, now);
    osc.frequency.exponentialRampToValueAtTime(760 + ratio * 460, now + 0.09);
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g); g.connect(this.master);
    osc.start(now); osc.stop(now + 0.18);
  }

  playComboChime(combo = 1) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    const base = 440 * Math.pow(1.12, Math.min(8, combo));
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.25, now + 0.12);
    g.gain.setValueAtTime(0.13, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(g); g.connect(this.master);
    osc.start(now); osc.stop(now + 0.24);
  }

  playCrystal() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    [987.77, 1318.51, 1760].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.04);
      g.gain.setValueAtTime(0.1, now + idx * 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.28);
      osc.connect(g); g.connect(this.master);
      osc.start(now + idx * 0.04); osc.stop(now + idx * 0.04 + 0.3);
    });
  }

  playRumble() {
    if (!this.initialized || !this.ctx || this.muted || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(160, now);
    lp.frequency.exponentialRampToValueAtTime(75, now + 2.2);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.45, now + 0.18);
    g.gain.exponentialRampToValueAtTime(0.001, now + 2.4);
    src.connect(lp); lp.connect(g); g.connect(this.master);
    src.start(now); src.stop(now + 2.5);
  }

  playScanPing() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.55);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
    osc.connect(g); g.connect(this.master);
    osc.start(now); osc.stop(now + 0.68);
  }

  playBuy() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      g.gain.setValueAtTime(0.11, now + i * 0.055);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.25);
      osc.connect(g); g.connect(this.master);
      osc.start(now + i * 0.055); osc.stop(now + i * 0.055 + 0.28);
    });
  }

  playPhaseChord() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    [261.63, 329.63, 392.0, 523.25].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      g.gain.setValueAtTime(0.001, now + i * 0.06);
      g.gain.linearRampToValueAtTime(0.11, now + i * 0.06 + 0.2);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 1.8);
      osc.connect(g); g.connect(this.master);
      osc.start(now + i * 0.06); osc.stop(now + i * 0.06 + 1.9);
    });
  }
}
