// KALAMÄNG — 8-Bit Chiptune WebAudio Synthesizer
// Nordic sea chiptune melodies & retro arcade SFX

class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicEnabled = true;
    this.masterGain = null;
    this.musicTimer = null;
    this.step = 0;
    this.mode = 'menu'; // 'menu', 'sea', 'boss'
    this.level = 0;     // 0: Baltic Sea, 1: North Sea, 2: Atlantic Ocean
    this.initialized = false;
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.28;
    this.masterGain.connect(this.ctx.destination);
    this.initialized = true;
    this.startMusicLoop();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 0.28, this.ctx.currentTime);
    }
    return this.muted;
  }

  setMode(mode) {
    if (this.mode !== mode) {
      this.mode = mode;
      this.step = 0;
    }
  }

  setLevel(levelIdx) {
    this.level = Math.max(0, Math.min(2, levelIdx || 0));
  }

  playTone(freq, duration, type = 'square', vol = 0.25, slideTo = null, delay = 0) {
    if (!this.initialized || this.muted || !this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), t);
    if (slideTo !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + duration);
    }
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  playNoise(duration, vol = 0.2, bandFreq = 900, delay = 0) {
    if (!this.initialized || this.muted || !this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(bandFreq, t);
    filter.Q.value = 1.4;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(t);
    noise.stop(t + duration + 0.01);
  }

  // SFX Library
  sfxClick() {
    this.playTone(660, 0.05, 'square', 0.2, 880);
  }

  sfxSelect() {
    this.playTone(523.25, 0.06, 'square', 0.22);
    this.playTone(783.99, 0.09, 'square', 0.22, null, 0.05);
  }

  sfxEat(sizeRatio = 0.5) {
    const base = 340 - Math.min(160, sizeRatio * 140);
    this.playTone(base, 0.07, 'square', 0.28, base * 1.65);
    this.playTone(base * 1.5, 0.08, 'triangle', 0.24, base * 2.1, 0.04);
    this.playNoise(0.045, 0.14, 1200);
  }

  sfxPearl() {
    this.playTone(987.77, 0.06, 'square', 0.16);
    this.playTone(1318.51, 0.11, 'square', 0.16, null, 0.05);
  }

  sfxDash() {
    this.playNoise(0.14, 0.2, 650);
    this.playTone(240, 0.13, 'triangle', 0.22, 520);
  }

  sfxBiteTail() {
    this.playTone(190, 0.09, 'sawtooth', 0.26, 95);
    this.playNoise(0.06, 0.18, 800);
  }

  sfxPredatorLunge() {
    this.playTone(155, 0.11, 'sawtooth', 0.18, 290);
    this.playNoise(0.07, 0.12, 520);
  }

  sfxHurt() {
    this.playTone(180, 0.18, 'sawtooth', 0.34, 65);
    this.playNoise(0.16, 0.25, 380);
  }

  sfxDeath() {
    const notes = [330, 293.66, 246.94, 196, 146.83];
    notes.forEach((n, i) => {
      this.playTone(n, 0.12, 'sawtooth', 0.26, n * 0.9, i * 0.09);
    });
  }

  sfxGrowTier() {
    const fanfare = [392.00, 493.88, 587.33, 783.99];
    fanfare.forEach((n, i) => {
      this.playTone(n, 0.11, 'square', 0.24, null, i * 0.07);
    });
  }

  sfxUpgrade() {
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((n, i) => {
      this.playTone(n, 0.09, 'square', 0.22, null, i * 0.055);
    });
  }

  sfxRevive() {
    const notes = [329.63, 440, 554.37, 659.25];
    notes.forEach((n, i) => {
      this.playTone(n, 0.1, 'triangle', 0.28, null, i * 0.06);
    });
  }

  sfxBossWarn() {
    for (let i = 0; i < 3; i++) {
      this.playTone(146.83, 0.18, 'sawtooth', 0.3, 110, i * 0.24);
    }
  }

  sfxSealSlam() {
    this.playTone(125, 0.22, 'triangle', 0.34, 48);
    this.playNoise(0.20, 0.28, 420);
    this.playTone(420, 0.12, 'square', 0.14, 180, 0.04);
  }

  sfxSwordCharge() {
    this.playTone(320, 0.14, 'sawtooth', 0.26, 880);
    this.playNoise(0.14, 0.22, 1800);
  }

  sfxRockBonk() {
    this.playTone(220, 0.11, 'square', 0.24, 90);
    this.playNoise(0.11, 0.22, 750);
  }

  sfxEddySurge() {
    this.playTone(130, 0.22, 'triangle', 0.22, 260);
    this.playNoise(0.24, 0.20, 620);
  }

  sfxLevelClear() {
    const notes = [392.00, 493.88, 587.33, 783.99, 987.77, 1174.66];
    notes.forEach((n, i) => {
      this.playTone(n, 0.13, 'square', 0.24, null, i * 0.08);
    });
  }

  sfxUnlock() {
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((n, i) => {
      this.playTone(n, 0.11, 'square', 0.22, null, i * 0.065);
    });
  }

  startMusicLoop() {
    if (this.musicTimer) clearInterval(this.musicTimer);
    // D Dorian / Aeolian Estonian regilaul-inspired sea chiptune
    const seaMelody = [
      293.66, 329.63, 349.23, 392.00, 349.23, 329.63, 293.66, 0,
      349.23, 392.00, 440.00, 392.00, 349.23, 329.63, 293.66, 0,
      440.00, 392.00, 349.23, 329.63, 293.66, 261.63, 293.66, 329.63,
      349.23, 329.63, 293.66, 261.63, 220.00, 261.63, 293.66, 0
    ];
    const seaBass = [
      146.83, 0, 220.00, 0, 146.83, 0, 220.00, 0,
      174.61, 0, 261.63, 0, 146.83, 0, 220.00, 0,
      130.81, 0, 196.00, 0, 146.83, 0, 220.00, 0,
      110.00, 0, 164.81, 0, 146.83, 0, 146.83, 0
    ];

    // Level 2: North Sea windswept E-Dorian nautical shanty melody
    const northSeaMelody = [
      329.63, 0, 493.88, 440.00, 392.00, 0, 329.63, 293.66,
      329.63, 0, 587.33, 493.88, 440.00, 0, 392.00, 0,
      493.88, 0, 659.25, 587.33, 493.88, 440.00, 392.00, 0,
      329.63, 293.66, 246.94, 293.66, 329.63, 0, 0, 0
    ];
    const northSeaBass = [
      164.81, 0, 0, 123.47, 164.81, 0, 0, 146.83,
      130.81, 0, 0, 196.00, 146.83, 0, 123.47, 0,
      164.81, 0, 0, 196.00, 130.81, 0, 146.83, 0,
      123.47, 0, 146.83, 0, 164.81, 0, 164.81, 0
    ];

    // Level 3: Atlantic Ocean sweeping open-sea A-minor pelagic theme
    const atlanticMelody = [
      220.00, 261.63, 329.63, 392.00, 329.63, 293.66, 261.63, 0,
      293.66, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66, 0,
      440.00, 392.00, 329.63, 293.66, 261.63, 246.94, 220.00, 261.63,
      293.66, 0, 261.63, 246.94, 220.00, 196.00, 220.00, 0
    ];
    const atlanticBass = [
      110.00, 0, 164.81, 0, 110.00, 0, 164.81, 0,
      146.83, 0, 220.00, 0, 130.81, 0, 196.00, 0,
      110.00, 0, 164.81, 0, 98.00, 0, 146.83, 0,
      130.81, 0, 196.00, 0, 110.00, 0, 110.00, 0
    ];

    const menuMelody = [
      293.66, 0, 349.23, 329.63, 293.66, 0, 220.00, 0,
      261.63, 0, 329.63, 293.66, 261.63, 0, 220.00, 0
    ];
    const menuBass = [
      146.83, 0, 0, 0, 110.00, 0, 0, 0,
      130.81, 0, 0, 0, 110.00, 0, 0, 0
    ];

    const bossMelody = [
      146.83, 155.56, 146.83, 220.00, 146.83, 155.56, 207.65, 196.00,
      146.83, 155.56, 146.83, 261.63, 246.94, 220.00, 196.00, 155.56
    ];
    const bossBass = [
      73.42, 73.42, 110.00, 73.42, 73.42, 77.78, 103.83, 98.00,
      73.42, 73.42, 110.00, 73.42, 82.41, 77.78, 73.42, 65.41
    ];

    this.musicTimer = setInterval(() => {
      if (!this.initialized || this.muted || !this.musicEnabled) return;
      if (this.ctx && this.ctx.state !== 'running') return;

      if (this.mode === 'menu') {
        const idx = this.step % menuMelody.length;
        if (menuMelody[idx] > 0) this.playTone(menuMelody[idx], 0.16, 'triangle', 0.08);
        if (menuBass[idx] > 0) this.playTone(menuBass[idx], 0.22, 'square', 0.05);
      } else if (this.mode === 'boss') {
        const idx = this.step % bossMelody.length;
        const bossPitch = this.level === 2 ? 1.12 : (this.level === 1 ? 1.06 : 1.0);
        if (bossMelody[idx] > 0) this.playTone(bossMelody[idx] * 2 * bossPitch, 0.11, 'square', 0.08);
        if (bossBass[idx] > 0) this.playTone(bossBass[idx] * bossPitch, 0.13, 'sawtooth', 0.08);
        if (idx % 2 === 0) this.playNoise(0.03, 0.05, 1600);
      } else {
        const mel = this.level === 1 ? northSeaMelody : (this.level === 2 ? atlanticMelody : seaMelody);
        const bas = this.level === 1 ? northSeaBass : (this.level === 2 ? atlanticBass : seaBass);
        const idx = this.step % mel.length;
        const melWave = this.level === 1 ? 'triangle' : 'square';
        if (mel[idx] > 0) this.playTone(mel[idx], 0.14, melWave, this.level === 2 ? 0.062 : 0.068);
        if (bas[idx] > 0) this.playTone(bas[idx], 0.18, 'triangle', 0.09);
        if (idx % 4 === 2) this.playNoise(0.025, 0.03, this.level === 1 ? 2600 : 2100);
      }
      this.step++;
    }, 185);
  }
}

window.audio = new RetroAudio();
