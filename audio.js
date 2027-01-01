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
    this.stage = 0;     // 0..4 depth stage for arrangement variance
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

  setStage(stageIdx) {
    this.stage = Math.max(0, Math.min(4, stageIdx || 0));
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
    if (this.musicTimer) clearTimeout(this.musicTimer);

    // --- MENU THEME: 2 evolving 16-step sections (A -> B -> A' -> B') ---
    const menuSections = [
      {
        mel: [293.66, 0, 349.23, 329.63, 293.66, 0, 220.00, 0, 261.63, 0, 329.63, 293.66, 261.63, 0, 220.00, 0],
        bas: [146.83, 0, 0, 0, 110.00, 0, 0, 0, 130.81, 0, 0, 0, 110.00, 0, 0, 0],
        arp: [0, 440.00, 0, 523.25, 0, 440.00, 0, 349.23, 0, 392.00, 0, 440.00, 0, 329.63, 0, 0]
      },
      {
        mel: [349.23, 0, 440.00, 392.00, 349.23, 329.63, 293.66, 0, 392.00, 0, 440.00, 523.25, 440.00, 392.00, 329.63, 0],
        bas: [174.61, 0, 0, 0, 146.83, 0, 0, 0, 196.00, 0, 0, 0, 164.81, 0, 146.83, 0],
        arp: [0, 523.25, 0, 659.25, 0, 587.33, 0, 440.00, 0, 587.33, 0, 659.25, 0, 523.25, 0, 440.00]
      }
    ];

    // --- LEVEL 1: BALTIC SEA (D Dorian, 3 distinct 32-step sections: A, B, C) ---
    const balticSections = [
      { // A: Coastal regilaul melody
        mel: [
          293.66, 329.63, 349.23, 392.00, 349.23, 329.63, 293.66, 0,
          349.23, 392.00, 440.00, 392.00, 349.23, 329.63, 293.66, 0,
          440.00, 392.00, 349.23, 329.63, 293.66, 261.63, 293.66, 329.63,
          349.23, 329.63, 293.66, 261.63, 220.00, 261.63, 293.66, 0
        ],
        bas: [
          146.83, 0, 220.00, 0, 146.83, 0, 220.00, 0,
          174.61, 0, 261.63, 0, 146.83, 0, 220.00, 0,
          130.81, 0, 196.00, 0, 146.83, 0, 220.00, 0,
          110.00, 0, 164.81, 0, 146.83, 0, 146.83, 0
        ],
        harm: [
          0, 0, 440.00, 0, 0, 0, 349.23, 0,
          0, 0, 523.25, 0, 0, 0, 440.00, 0,
          0, 0, 440.00, 0, 0, 0, 392.00, 0,
          0, 0, 349.23, 0, 329.63, 0, 440.00, 0
        ]
      },
      { // B: Open-water sunlit lift
        mel: [
          440.00, 0, 523.25, 493.88, 440.00, 392.00, 349.23, 0,
          392.00, 0, 440.00, 523.25, 587.33, 523.25, 440.00, 0,
          523.25, 493.88, 440.00, 392.00, 349.23, 392.00, 440.00, 0,
          392.00, 349.23, 329.63, 293.66, 329.63, 349.23, 293.66, 0
        ],
        bas: [
          174.61, 0, 220.00, 0, 174.61, 0, 261.63, 0,
          196.00, 0, 246.94, 0, 146.83, 0, 220.00, 0,
          130.81, 0, 196.00, 0, 174.61, 0, 220.00, 0,
          164.81, 0, 130.81, 0, 146.83, 0, 110.00, 0
        ],
        harm: [
          349.23, 0, 392.00, 0, 349.23, 0, 293.66, 0,
          293.66, 0, 349.23, 0, 440.00, 0, 349.23, 0,
          392.00, 0, 349.23, 0, 293.66, 0, 349.23, 0,
          329.63, 0, 261.63, 0, 220.00, 0, 220.00, 0
        ]
      },
      { // C: Deeper Gotland current bridge
        mel: [
          293.66, 0, 220.00, 261.63, 293.66, 0, 349.23, 329.63,
          293.66, 0, 392.00, 349.23, 329.63, 293.66, 261.63, 0,
          220.00, 261.63, 293.66, 349.23, 392.00, 0, 440.00, 392.00,
          349.23, 329.63, 293.66, 0, 261.63, 293.66, 293.66, 0
        ],
        bas: [
          146.83, 146.83, 0, 110.00, 146.83, 0, 174.61, 0,
          146.83, 146.83, 0, 196.00, 130.81, 0, 164.81, 0,
          110.00, 0, 146.83, 0, 196.00, 0, 220.00, 0,
          174.61, 0, 130.81, 0, 110.00, 130.81, 146.83, 0
        ],
        harm: [
          440.00, 0, 349.23, 0, 440.00, 0, 523.25, 0,
          440.00, 0, 587.33, 0, 523.25, 0, 392.00, 0,
          329.63, 0, 440.00, 0, 587.33, 0, 659.25, 0,
          523.25, 0, 440.00, 0, 392.00, 0, 440.00, 0
        ]
      }
    ];

    // --- LEVEL 2: NORTH SEA (E Dorian shanty, 3 distinct 32-step sections: A, B, C) ---
    const northSeaSections = [
      { // A: Brisk nautical shanty
        mel: [
          329.63, 0, 493.88, 440.00, 392.00, 0, 329.63, 293.66,
          329.63, 0, 587.33, 493.88, 440.00, 0, 392.00, 0,
          493.88, 0, 659.25, 587.33, 493.88, 440.00, 392.00, 0,
          329.63, 293.66, 246.94, 293.66, 329.63, 0, 0, 0
        ],
        bas: [
          164.81, 0, 0, 123.47, 164.81, 0, 0, 146.83,
          130.81, 0, 0, 196.00, 146.83, 0, 123.47, 0,
          164.81, 0, 0, 196.00, 130.81, 0, 146.83, 0,
          123.47, 0, 146.83, 0, 164.81, 0, 164.81, 0
        ],
        harm: [
          0, 246.94, 0, 329.63, 0, 293.66, 0, 246.94,
          0, 261.63, 0, 392.00, 0, 293.66, 0, 246.94,
          0, 329.63, 0, 392.00, 0, 329.63, 0, 293.66,
          0, 246.94, 0, 220.00, 0, 246.94, 0, 0
        ]
      },
      { // B: Rolling tide crest
        mel: [
          493.88, 587.33, 659.25, 0, 587.33, 493.88, 440.00, 0,
          392.00, 440.00, 493.88, 0, 440.00, 392.00, 329.63, 0,
          392.00, 493.88, 587.33, 659.25, 587.33, 493.88, 440.00, 392.00,
          440.00, 392.00, 329.63, 293.66, 329.63, 0, 246.94, 0
        ],
        bas: [
          196.00, 0, 246.94, 0, 146.83, 0, 220.00, 0,
          130.81, 0, 196.00, 0, 164.81, 0, 123.47, 0,
          196.00, 0, 146.83, 0, 130.81, 0, 146.83, 0,
          123.47, 0, 146.83, 0, 164.81, 0, 123.47, 0
        ],
        harm: [
          392.00, 0, 493.88, 0, 392.00, 0, 329.63, 0,
          293.66, 0, 392.00, 0, 329.63, 0, 246.94, 0,
          293.66, 0, 392.00, 0, 392.00, 0, 293.66, 0,
          329.63, 0, 246.94, 0, 246.94, 0, 196.00, 0
        ]
      },
      { // C: Storm reef low swell
        mel: [
          246.94, 0, 329.63, 293.66, 246.94, 0, 196.00, 246.94,
          329.63, 392.00, 440.00, 0, 392.00, 329.63, 293.66, 0,
          246.94, 293.66, 329.63, 0, 392.00, 440.00, 493.88, 0,
          440.00, 392.00, 329.63, 293.66, 246.94, 293.66, 329.63, 0
        ],
        bas: [
          123.47, 0, 164.81, 0, 123.47, 0, 98.00, 0,
          164.81, 0, 220.00, 0, 146.83, 0, 146.83, 0,
          123.47, 0, 164.81, 0, 196.00, 0, 246.94, 0,
          220.00, 0, 164.81, 0, 123.47, 146.83, 164.81, 0
        ],
        harm: [
          0, 392.00, 0, 440.00, 0, 392.00, 0, 329.63,
          0, 493.88, 0, 587.33, 0, 493.88, 0, 440.00,
          0, 392.00, 0, 493.88, 0, 587.33, 0, 659.25,
          0, 587.33, 0, 493.88, 0, 440.00, 493.88, 0
        ]
      }
    ];

    // --- LEVEL 3: ATLANTIC OCEAN (A Minor pelagic epic, 3 distinct 32-step sections: A, B, C) ---
    const atlanticSections = [
      { // A: Sweeping open-sea theme
        mel: [
          220.00, 261.63, 329.63, 392.00, 329.63, 293.66, 261.63, 0,
          293.66, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66, 0,
          440.00, 392.00, 329.63, 293.66, 261.63, 246.94, 220.00, 261.63,
          293.66, 0, 261.63, 246.94, 220.00, 196.00, 220.00, 0
        ],
        bas: [
          110.00, 0, 164.81, 0, 110.00, 0, 164.81, 0,
          146.83, 0, 220.00, 0, 130.81, 0, 196.00, 0,
          110.00, 0, 164.81, 0, 98.00, 0, 146.83, 0,
          130.81, 0, 196.00, 0, 110.00, 0, 110.00, 0
        ],
        harm: [
          329.63, 0, 392.00, 0, 440.00, 0, 392.00, 0,
          440.00, 0, 523.25, 0, 493.88, 0, 440.00, 0,
          523.25, 0, 493.88, 0, 392.00, 0, 329.63, 0,
          392.00, 0, 349.23, 0, 329.63, 0, 329.63, 0
        ]
      },
      { // B: Gulf Stream soaring melody
        mel: [
          440.00, 0, 523.25, 587.33, 659.25, 0, 587.33, 523.25,
          493.88, 0, 523.25, 587.33, 523.25, 493.88, 440.00, 0,
          392.00, 440.00, 523.25, 0, 587.33, 523.25, 493.88, 440.00,
          392.00, 329.63, 392.00, 440.00, 329.63, 0, 0, 0
        ],
        bas: [
          174.61, 0, 220.00, 0, 130.81, 0, 196.00, 0,
          196.00, 0, 246.94, 0, 110.00, 0, 164.81, 0,
          174.61, 0, 130.81, 0, 146.83, 0, 196.00, 0,
          164.81, 0, 196.00, 0, 164.81, 0, 110.00, 0
        ],
        harm: [
          261.63, 0, 329.63, 0, 392.00, 0, 329.63, 0,
          293.66, 0, 392.00, 0, 329.63, 0, 261.63, 0,
          261.63, 0, 329.63, 0, 349.23, 0, 293.66, 0,
          246.94, 0, 293.66, 0, 246.94, 0, 220.00, 0
        ]
      },
      { // C: Abyssal eddy tension
        mel: [
          329.63, 0, 293.66, 261.63, 246.94, 0, 220.00, 246.94,
          261.63, 293.66, 329.63, 0, 392.00, 349.23, 329.63, 0,
          293.66, 0, 329.63, 349.23, 392.00, 440.00, 493.88, 0,
          440.00, 392.00, 329.63, 293.66, 261.63, 246.94, 220.00, 0
        ],
        bas: [
          110.00, 110.00, 0, 164.81, 123.47, 0, 110.00, 0,
          130.81, 130.81, 0, 196.00, 146.83, 0, 164.81, 0,
          146.83, 0, 174.61, 0, 196.00, 0, 246.94, 0,
          220.00, 0, 164.81, 0, 130.81, 123.47, 110.00, 0
        ],
        harm: [
          0, 440.00, 0, 392.00, 0, 329.63, 0, 392.00,
          0, 440.00, 0, 523.25, 0, 493.88, 0, 440.00,
          0, 440.00, 0, 523.25, 0, 587.33, 0, 659.25,
          0, 587.33, 0, 493.88, 0, 440.00, 329.63, 0
        ]
      }
    ];

    // --- BOSS THEME: 2 alternating 16-step sections (A: relentless ostinato, B: dramatic high battle theme) ---
    const bossSections = [
      {
        mel: [146.83, 155.56, 146.83, 220.00, 146.83, 155.56, 207.65, 196.00, 146.83, 155.56, 146.83, 261.63, 246.94, 220.00, 196.00, 155.56],
        bas: [73.42, 73.42, 110.00, 73.42, 73.42, 77.78, 103.83, 98.00, 73.42, 73.42, 110.00, 73.42, 82.41, 77.78, 73.42, 65.41],
        harm: [0, 0, 293.66, 0, 0, 0, 311.13, 0, 0, 0, 329.63, 0, 293.66, 0, 261.63, 0]
      },
      {
        mel: [220.00, 0, 261.63, 246.94, 220.00, 196.00, 174.61, 196.00, 220.00, 261.63, 293.66, 261.63, 246.94, 220.00, 196.00, 164.81],
        bas: [110.00, 110.00, 87.31, 110.00, 98.00, 98.00, 87.31, 98.00, 110.00, 110.00, 146.83, 130.81, 123.47, 110.00, 98.00, 82.41],
        harm: [329.63, 0, 392.00, 0, 349.23, 0, 293.66, 0, 329.63, 0, 440.00, 0, 392.00, 0, 329.63, 0]
      }
    ];

    // Section cycle for sea themes: A -> B -> A' (harmonized) -> C -> repeats (128 steps total!)
    const seaOrder = [0, 1, 0, 2];

    const tick = () => {
      let stepMs = 185;
      if (this.mode === 'menu') stepMs = 215;
      else if (this.mode === 'boss') stepMs = this.level === 2 ? 142 : (this.level === 1 ? 148 : 154);
      else stepMs = this.level === 2 ? 164 : (this.level === 1 ? 172 : 184);

      if (this.initialized && !this.muted && this.musicEnabled && (!this.ctx || this.ctx.state === 'running')) {
        if (this.mode === 'menu') {
          const phrase = Math.floor(this.step / 16) % 4;
          const sec = menuSections[phrase % 2];
          const idx = this.step % 16;
          const shimmer = phrase >= 2;
          if (sec.mel[idx] > 0) this.playTone(sec.mel[idx], 0.17, 'triangle', 0.075);
          if (sec.bas[idx] > 0) this.playTone(sec.bas[idx], 0.24, 'square', 0.045);
          if (shimmer && sec.arp[idx] > 0) this.playTone(sec.arp[idx], 0.11, 'triangle', 0.035);
        } else if (this.mode === 'boss') {
          const phrase = Math.floor(this.step / 16) % 4;
          const sec = bossSections[phrase === 2 ? 1 : 0];
          const idx = this.step % 16;
          const bossPitch = this.level === 2 ? 1.189 : (this.level === 1 ? 1.122 : 1.0); // D -> E -> F# minor
          const leadWave = phrase === 2 ? 'sawtooth' : 'square';
          if (sec.mel[idx] > 0) this.playTone(sec.mel[idx] * 2 * bossPitch, 0.10, leadWave, 0.075);
          if (sec.bas[idx] > 0) this.playTone(sec.bas[idx] * bossPitch, 0.12, 'sawtooth', 0.082);
          if (phrase >= 1 && sec.harm[idx] > 0) this.playTone(sec.harm[idx] * bossPitch, 0.11, 'triangle', 0.045);
          if (idx % 2 === 0 || (phrase === 3 && idx >= 12)) {
            this.playNoise(0.028, idx >= 12 && phrase === 3 ? 0.065 : 0.045, idx % 4 === 0 ? 1200 : 2200);
          }
        } else {
          const bank = this.level === 1 ? northSeaSections : (this.level === 2 ? atlanticSections : balticSections);
          const phrase = Math.floor(this.step / 32) % seaOrder.length;
          const sec = bank[seaOrder[phrase]];
          const idx = this.step % 32;
          const addHarmony = phrase >= 1 || this.stage >= 2;
          const octaveLift = phrase === 2 && idx >= 16 && this.level === 0 ? 2 : 1;
          const melWave = this.level === 1
            ? (phrase === 2 ? 'square' : 'triangle')
            : (phrase === 1 ? 'triangle' : 'square');

          if (sec.mel[idx] > 0) {
            this.playTone(sec.mel[idx] * octaveLift, 0.14, melWave, octaveLift > 1 ? 0.045 : 0.065);
          }
          if (sec.bas[idx] > 0) {
            this.playTone(sec.bas[idx], 0.18, 'triangle', 0.088);
          }
          if (addHarmony && sec.harm && sec.harm[idx] > 0) {
            this.playTone(sec.harm[idx], 0.13, 'triangle', 0.036);
          }
          // Subtle nautical pulse + turnaround brush at phrase ends
          if (idx % 4 === 2 || (idx >= 28 && idx % 2 === 0)) {
            this.playNoise(0.024, idx >= 28 ? 0.036 : 0.025, this.level === 1 ? 2600 : 2100);
          }
        }
        this.step++;
      }

      this.musicTimer = setTimeout(tick, stepMs);
    };

    tick();
  }
}

window.audio = new RetroAudio();
