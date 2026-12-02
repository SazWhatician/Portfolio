"use client";

/**
 * Serenity Chime Symphony v3 — Hans Zimmer-Inspired Celestial Micro-Orchestra
 * 100% Procedural Web Audio API · Zero External Samples · SSR Safe · Leak-Free GC
 *
 * Acoustic Architecture:
 * - Physical Handpan Tonefield Synth (1f, 2f beating, 3f compound fifth + 0.5f Helmholtz "Gu" + felt tap)
 * - Concert Harp Plucked String Synth (velocity-damped lowpass sweep + sympathetic octave shimmer)
 * - Rotating Crystal Wind Chime Synth (Euler-Bernoulli 2.756x partials + breeze tremolo LFO)
 * - Angelic Glass-Harmonica Pad Halo (slow-bloom detuned chorused mist)
 * - [NEW] Intimate Felt Piano (damped warm harmonics + hammer thud — "Time" aesthetic)
 * - [NEW] Cathedral Pipe Organ (16'/8'/4'/Quint drawbar pipes + pneumatic chiff — "Interstellar" lift)
 * - [NEW] Starry Celesta (felt-struck steel bar partials for crystalline upper melodies)
 * - [NEW] Cinematic Bowed Cello Swell (dual detuned saw + wood-body formant filters + vibrato LFO)
 * - [NEW] Woody Kalimba (gourd resonance + crisp 6.2x metallic tine attack)
 * - [NEW] Tibetan Singing Bowl (beating bronze modal pairs + slow rotational swell)
 * - [NEW] Horological Pulse (pitched wood/brass clock detent for rhythmic momentum)
 * - 3.8s Velvet-Noise Cathedral Reverb + Golden-Ratio (Φ) Cloud Delay + Sub-Warmth + Mastering Limiter
 * - Dual Harmonic Palettes: Sunlit D Lydian (Day/Sunset) & Mystic D Kurd 9 (Night)
 * - Sample-Accurate Multi-Instrument Melody Sequencer (4 Cinematic Presets + Loopable Score)
 */

const PHI = 1.618033988749895;

// Sunlit Project Constellations (D Lydian / Major 9 — radiant, open horizon)
const PROJECT_CHIME_CONSTELLATIONS = [
  // 0: Dmaj9 (Serene open horizon)
  [293.66, 440.00, 554.37, 659.25, 880.00],
  // 1: Gmaj9/#11 (Lydian wonder)
  [392.00, 493.88, 587.33, 739.99, 987.77],
  // 2: Bm11 (Contemplative crystal depth)
  [246.94, 369.99, 493.88, 587.33, 739.99],
  // 3: F#m7/11 (Warm velvet embers)
  [369.99, 440.00, 554.37, 739.99, 880.00],
  // 4: Amaj9 (Golden morning light)
  [220.00, 440.00, 554.37, 659.25, 830.61],
  // 5: Em9 (Earthy resonant sanctuary)
  [329.63, 392.00, 493.88, 587.33, 739.99],
  // 6: Gmaj9 (Radiant celestial canopy)
  [392.00, 587.33, 659.25, 880.00, 1108.73],
  // 7: Dadd9 (Equilibrium & Resolution)
  [293.66, 369.99, 440.00, 659.25, 880.00],
];

// Nocturnal Constellations (Authentic D Kurd 9 Handpan — mystical, celestial, floating)
const NIGHT_CHIME_CONSTELLATIONS = [
  [293.66, 440.00, 523.25, 659.25, 880.00], // Dm9
  [349.23, 440.00, 587.33, 659.25, 880.00], // Fmaj7/13
  [233.08, 349.23, 440.00, 587.33, 698.46], // Bbmaj7
  [261.63, 392.00, 523.25, 659.25, 783.99], // Cadd9
  [220.00, 329.63, 440.00, 523.25, 659.25], // Am7
  [293.66, 349.23, 440.00, 587.33, 698.46], // Dm
  [392.00, 440.00, 587.33, 698.46, 880.00], // Gm9
  [293.66, 440.00, 587.33, 659.25, 1046.50], // Dsus2/9
];

// Full Extended Scales (D3 -> D6)
const HARP_SCALE_DAY = [
  146.83, 220.00, 246.94, 277.18, 293.66, 329.63, 369.99,
  440.00, 493.88, 554.37, 587.33, 659.25, 739.99, 880.00,
  987.77, 1108.73, 1174.66,
];

const HARP_SCALE_NIGHT = [
  146.83, 220.00, 233.08, 261.63, 293.66, 329.63, 349.23,
  392.00, 440.00, 523.25, 587.33, 659.25, 698.46, 783.99,
  880.00, 1046.50, 1174.66,
];

// Deep Cinematic Bass Roots (D2 -> C3) for Hans Zimmer Pedal Anchors
const BASS_PEDALS_DAY = {
  D: 73.42,
  E: 82.41,
  Fs: 92.50,
  G: 98.00,
  A: 110.00,
  B: 123.47,
};

const BASS_PEDALS_NIGHT = {
  D: 73.42,
  F: 87.31,
  G: 98.00,
  A: 110.00,
  Bb: 116.54,
  C: 130.81,
};

class CozyAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryGain = null;
    this.reverbSend = null;
    this.cloudDelaySend = null;
    this.sequenceBus = null;
    this.noiseBuffer = null;

    this.isMuted = false;
    this.volume = 0.42;
    this.theme = "sunset";
    this.hasUnlocked = false;

    // Rhythmic & generative voice-leading state
    this.lastSnapTime = -1;
    this.lastHoverTime = -1;
    this.lastTickTime = -1;
    this.movementStreak = 0;
    this.lastDirection = 1;
    this.hoverStep = 7;
    this.hoverDir = 1;
    this.harmonicPhase = 0; // Tracks living chord gravity across interactions

    // Sequencer state
    this._sequenceId = 0;
    this._sequenceTimers = new Set();
    this._isSequencePlaying = false;
    this._currentSequenceName = null;

    if (typeof window !== "undefined") {
      const autoUnlock = () => this.unlock();
      window.addEventListener("pointerdown", autoUnlock, { once: true, passive: true });
      window.addEventListener("keydown", autoUnlock, { once: true, passive: true });
      window.addEventListener("touchstart", autoUnlock, { once: true, passive: true });
    }
  }

  /* ==========================================================================
     INITIALIZATION & MASTER ACOUSTIC GRAPH
     ========================================================================== */
  init() {
    if (typeof window === "undefined") return;
    if (this.ctx) return;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      const isCoarse = window.matchMedia?.("(pointer: coarse)")?.matches;
      const isNarrow = window.innerWidth < 900;
      const lowCores =
        typeof navigator !== "undefined" &&
        navigator.hardwareConcurrency &&
        navigator.hardwareConcurrency <= 4;
      this._isLowPowerAudio = Boolean(isCoarse || isNarrow || lowCores);

      try {
        this.ctx = new AudioCtx({ latencyHint: "playback" });
      } catch {
        this.ctx = new AudioCtx();
      }
      const now = this.ctx.currentTime;

      if (!this._visibilityBound) {
        this._visibilityBound = true;
        document.addEventListener("visibilitychange", () => {
          if (!this.ctx) return;
          if (document.hidden) {
            if (this.ctx.state === "running") {
              this._suspendedByHidden = true;
              this.ctx.suspend().catch(() => { });
            }
          } else if (this._suspendedByHidden) {
            this._suspendedByHidden = false;
            if (!this.isMuted && this.ctx.state === "suspended") {
              this.ctx.resume().catch(() => { });
            }
          }
        });
      }

      // 1. Mastering Chain: Sub-Warmth -> Acoustic Body Shelf -> Silk Air Lowpass -> Soft Limiter
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-15, now);
      compressor.knee.setValueAtTime(24, now);
      compressor.ratio.setValueAtTime(3.6, now);
      compressor.attack.setValueAtTime(0.008, now);
      compressor.release.setValueAtTime(0.26, now);

      const silkFilter = this.ctx.createBiquadFilter();
      silkFilter.type = "lowpass";
      silkFilter.frequency.setValueAtTime(11800, now);
      silkFilter.Q.setValueAtTime(0.45, now);

      // Gentle woody warmth boost around 260Hz (acoustic soundboard resonance)
      const bodyShelf = this.ctx.createBiquadFilter();
      bodyShelf.type = "peaking";
      bodyShelf.frequency.setValueAtTime(260, now);
      bodyShelf.Q.setValueAtTime(0.9, now);
      bodyShelf.gain.setValueAtTime(1.8, now);

      // Subtle Zimmer low-end cinematic weight (75Hz gentle shelf, never boomy)
      const subShelf = this.ctx.createBiquadFilter();
      subShelf.type = "lowshelf";
      subShelf.frequency.setValueAtTime(85, now);
      subShelf.gain.setValueAtTime(1.4, now);

      // Keep ultra-low DC rumble out
      const dcBlocker = this.ctx.createBiquadFilter();
      dcBlocker.type = "highpass";
      dcBlocker.frequency.setValueAtTime(34, now);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, now);

      dcBlocker.connect(subShelf);
      subShelf.connect(bodyShelf);
      bodyShelf.connect(silkFilter);
      silkFilter.connect(compressor);
      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this._masterInput = dcBlocker;

      // 2. Dry Direct Bus
      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.setValueAtTime(0.84, now);
      this.dryGain.connect(this._masterInput);

      // 3. Dedicated Sequence Bus (allows smooth crossfading / stopping melody sequences independently)
      this.sequenceBus = this.ctx.createGain();
      this.sequenceBus.gain.setValueAtTime(1.0, now);
      this.sequenceBus.connect(this._masterInput);

      // 4. Velvet-Noise Stereo Cathedral Convolution Reverb
      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.setValueAtTime(this._isLowPowerAudio ? 0.34 : 0.64, now);

      const preDelay = this.ctx.createDelay(0.2);
      preDelay.delayTime.setValueAtTime(this._isLowPowerAudio ? 0.024 : 0.036, now);

      const convolver = this.ctx.createConvolver();
      convolver.buffer = this._createVelvetCathedralIR(
        this._isLowPowerAudio ? 0.55 : 4.2,
        this._isLowPowerAudio ? 3.1 : 2.55
      );

      const reverbHighpass = this.ctx.createBiquadFilter();
      reverbHighpass.type = "highpass";
      reverbHighpass.frequency.setValueAtTime(165, now);

      const reverbLowpass = this.ctx.createBiquadFilter();
      reverbLowpass.type = "lowpass";
      reverbLowpass.frequency.setValueAtTime(4600, now);

      const reverbReturn = this.ctx.createGain();
      reverbReturn.gain.setValueAtTime(0.80, now);

      this.reverbSend.connect(preDelay);
      preDelay.connect(convolver);
      convolver.connect(reverbHighpass);
      reverbHighpass.connect(reverbLowpass);
      reverbLowpass.connect(reverbReturn);
      reverbReturn.connect(this._masterInput);

      // 5. Golden-Ratio (Φ) Stereo Ping-Pong Cloud Delay (L: 277ms, R: 448ms)
      this.cloudDelaySend = this.ctx.createGain();
      this.cloudDelaySend.gain.setValueAtTime(0.28, now);

      const delayL = this.ctx.createDelay(1.2);
      const delayR = this.ctx.createDelay(1.2);
      delayL.delayTime.setValueAtTime(0.277, now);
      delayR.delayTime.setValueAtTime(0.277 * PHI, now);

      const dampL = this.ctx.createBiquadFilter();
      dampL.type = "lowpass";
      dampL.frequency.setValueAtTime(2400, now);

      const dampR = this.ctx.createBiquadFilter();
      dampR.type = "lowpass";
      dampR.frequency.setValueAtTime(2000, now);

      const fbL = this.ctx.createGain();
      const fbR = this.ctx.createGain();
      fbL.gain.setValueAtTime(0.34, now);
      fbR.gain.setValueAtTime(0.31, now);

      const panL = this._createPanner(-0.66);
      const panR = this._createPanner(0.66);

      this.cloudDelaySend.connect(delayL);
      this.cloudDelaySend.connect(delayR);

      delayL.connect(dampL);
      dampL.connect(fbL);
      fbL.connect(delayR);

      delayR.connect(dampR);
      dampR.connect(fbR);
      fbR.connect(delayL);

      dampL.connect(panL);
      dampR.connect(panR);
      panL.connect(this._masterInput);
      panR.connect(this._masterInput);
      panL.connect(this.reverbSend);
      panR.connect(this.reverbSend);

      // 6. Shared Noise Buffer for Organic Felt / Breath / Pluck Transients
      this.noiseBuffer = this._createNoiseBuffer(0.35);

      window.__cozyAudio = this;
    } catch {
      // Gracefully ignore Web Audio init errors
    }
  }

  _createVelvetCathedralIR(duration = 4.2, decayPower = 2.55) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const buffer = this.ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lp = 0;
      const damp = ch === 0 ? 0.83 : 0.865;

      for (let i = 0; i < length; i++) {
        const progress = i / length;
        // 60ms velvet bloom prevents metallic early slapback
        const swell = Math.min(1, i / (rate * 0.06));
        const env = swell * Math.pow(1 - progress, decayPower);
        const spark = Math.random() > 0.28 ? Math.random() * 2 - 1 : 0;
        lp = lp * damp + spark * (1 - damp);
        data[i] = lp * env * 1.65;
      }
    }
    return buffer;
  }

  _createNoiseBuffer(seconds = 0.35) {
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  _createPanner(panValue) {
    if (this.ctx && typeof this.ctx.createStereoPanner === "function") {
      const p = this.ctx.createStereoPanner();
      p.pan.setValueAtTime(Math.max(-1, Math.min(1, panValue)), this.ctx.currentTime);
      return p;
    }
    return this.ctx.createGain();
  }

  _getConstellations() {
    return this.theme === "night" ? NIGHT_CHIME_CONSTELLATIONS : PROJECT_CHIME_CONSTELLATIONS;
  }

  _getScale() {
    return this.theme === "night" ? HARP_SCALE_NIGHT : HARP_SCALE_DAY;
  }

  _getBassPedals() {
    return this.theme === "night" ? BASS_PEDALS_NIGHT : BASS_PEDALS_DAY;
  }

  _safeFreq(freq) {
    const maxFreq = (this.ctx?.sampleRate || 48000) * 0.44;
    return Math.max(24, Math.min(maxFreq, freq));
  }

  _humanize(freq, maxCents = 2.4) {
    const cents = (Math.random() * 2 - 1) * maxCents;
    return this._safeFreq(freq * Math.pow(2, cents / 1200));
  }

  _routeVoice(panner, t0, { reverbAmt = 0.85, delayAmt = 0.3, bus = null } = {}) {
    const target = bus || this.dryGain;
    const revSend = this.ctx.createGain();
    const delSend = this.ctx.createGain();

    revSend.gain.setValueAtTime(reverbAmt, t0);
    delSend.gain.setValueAtTime(delayAmt, t0);

    panner.connect(target);
    panner.connect(revSend);
    revSend.connect(this.reverbSend);
    panner.connect(delSend);
    delSend.connect(this.cloudDelaySend);

    return { revSend, delSend };
  }

  /* ==========================================================================
     CONTROLS (100% Backwards Compatible + Theme & Volume)
     ========================================================================== */
  unlock() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") {
      this.ctx.resume().then(() => {
        this.hasUnlocked = true;
      }).catch(() => { });
    } else {
      this.hasUnlocked = true;
    }
  }

  setTheme(theme = "sunset") {
    this.theme = theme;
  }

  setVolume(vol = 0.42) {
    this.volume = Math.max(0, Math.min(1, Number(vol) || 0));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  setMuted(muted) {
    this.isMuted = Boolean(muted);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : this.volume,
        this.ctx.currentTime,
        0.04
      );
    }
  }

  toggleMute() {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  /* ==========================================================================
     UPGRADED EXISTING CHIMES (100% Backwards Compatible Signatures)
     ========================================================================== */

  /**
   * 1. playSnap(index, direction) — Cinematic Handpan + Harp + Celesta Crown
   * Now dynamically layers a Zimmer felt-piano warmth note on streaks >= 3
   * and celesta stardust on high velocity streaks.
   */
  playSnap(index = 0, direction = 1) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    if (this.lastSnapTime > 0 && now - this.lastSnapTime < 0.068) return;

    if (this.lastSnapTime > 0 && now - this.lastSnapTime < 0.65) {
      this.movementStreak = Math.min(this.movementStreak + 1, 7);
    } else {
      this.movementStreak = 1;
    }
    this.lastSnapTime = now;
    this.lastDirection = direction || 1;
    this.harmonicPhase = Math.abs(Math.floor(index));

    const dir = direction >= 0 ? 1 : -1;
    const bank = this._getConstellations();
    const chord = bank[this.harmonicPhase % bank.length];

    // Layer 1: Warm Handpan Tonefield Foundation
    this._synthHandpan({
      freq: chord[0],
      startTime: now,
      pan: -0.2 * dir,
      gain: 0.23,
      decay: 2.2,
    });

    // Layer 2: Plucked Concert Harp Companion (+40ms, opposite stereo bloom)
    const harpFreq = dir > 0 ? chord[1] : chord[2];
    this._synthHarp({
      freq: harpFreq,
      startTime: now + 0.04,
      pan: 0.36 * dir,
      gain: 0.155,
      decay: 2.4,
      brightness: 0.66,
    });

    // Layer 3: Ethereal Crystal Whisper (+88ms)
    this._synthCrystalChime({
      freq: chord[3] || chord[2] * 2,
      startTime: now + 0.088,
      pan: -0.44 * dir,
      gain: 0.08,
      decay: 2.0,
      shimmer: true,
      breezeLfo: true,
    });

    // Layer 4: On fluid navigation streaks, elevate with Celesta stardust + Felt Piano warmth
    if (this.movementStreak >= 2) {
      this._synthCelesta({
        freq: chord[4] || chord[0] * 2,
        startTime: now + 0.135,
        pan: 0.56 * dir,
        gain: 0.085,
        decay: 2.3,
      });
    }
    if (this.movementStreak >= 4) {
      this._synthFeltPiano({
        freq: chord[0] * 0.5,
        startTime: now + 0.02,
        pan: 0,
        gain: 0.11,
        decay: 2.8,
        warmth: 0.45,
      });
    }
  }

  /**
   * 2. playHover(index?) — Generative Harp & Kalimba Whisper
   * Walks gracefully along the active scale; gently alternates silk harp plucks
   * with subtle woody kalimba accents so rapid hovering feels organic and alive.
   */
  playHover(index = null) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    if (this.lastHoverTime > 0 && now - this.lastHoverTime < 0.052) return;

    const scale = this._getScale();
    let noteIdx;

    if (typeof index === "number" && Number.isFinite(index)) {
      noteIdx = 6 + (Math.abs(Math.floor(index)) % 8);
    } else {
      if (this.lastHoverTime > 0 && now - this.lastHoverTime > 2.4) {
        this.hoverStep = 7;
        this.hoverDir = 1;
      }
      noteIdx = this.hoverStep;
      const leap = Math.random() > 0.72 ? 2 : 1;
      this.hoverStep += this.hoverDir * leap;
      if (this.hoverStep >= 14) {
        this.hoverStep = 14;
        this.hoverDir = -1;
      } else if (this.hoverStep <= 6) {
        this.hoverStep = 6;
        this.hoverDir = 1;
      }
    }

    this.lastHoverTime = now;

    const freq = scale[Math.max(0, Math.min(scale.length - 1, noteIdx))];
    const pan = ((noteIdx - 10) / 6) * 0.58;

    this._synthHarp({
      freq,
      startTime: now,
      pan,
      gain: 0.072,
      decay: 1.4,
      brightness: 0.48,
      reverbAmt: 0.82,
      delayAmt: 0.36,
    });

    // Occasional delicate celesta overtone on peak notes
    if (noteIdx >= 12) {
      this._synthCelesta({
        freq: freq * 2,
        startTime: now + 0.025,
        pan: -pan * 0.6,
        gain: 0.026,
        decay: 1.5,
      });
    }
  }

  /**
   * 3. playFocus(index?) — Grand Celestial Harp Bloom + Felt Anchor + Cathedral Organ Halo
   * Upgrades card/modal focus with a deep sub-cello breath, handpan Ding,
   * 7-string stereo harp arc, and starry celesta peak.
   */
  playFocus(index = 0) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const isNight = this.theme === "night";
    const pedals = this._getBassPedals();

    // Zimmer cinematic cello foundation (barely conscious emotional weight)
    this._synthCelloSwell({
      freq: pedals.D,
      startTime: now,
      duration: 3.1,
      pan: 0,
      gain: 0.075,
      brightness: 0.32,
    });

    // Deep Handpan D3 Ding anchor
    this._synthHandpan({
      freq: 146.83,
      startTime: now,
      pan: 0,
      gain: 0.23,
      decay: 3.5,
    });

    // 7-string ascending celestial harp sweep across 3 octaves
    const notes = isNight
      ? [220.00, 293.66, 349.23, 440.00, 523.25, 659.25, 880.00]
      : [220.00, 293.66, 369.99, 440.00, 554.37, 659.25, 1108.73];

    let offset = 0.032;
    notes.forEach((freq, i) => {
      const pan = -0.68 + (i / (notes.length - 1)) * 1.36;
      this._synthHarp({
        freq,
        startTime: now + offset,
        pan,
        gain: 0.14 / Math.pow(i + 1, 0.28),
        decay: 2.3 + i * 0.22,
        brightness: 0.56 + (i / notes.length) * 0.34,
        reverbAmt: 0.9,
        delayAmt: 0.42,
      });
      offset += 0.046 * Math.pow(1.06, i);
    });

    // Starry celesta crown at the apex of the arpeggio
    this._synthCelesta({
      freq: notes[notes.length - 1],
      startTime: now + offset + 0.02,
      pan: 0.22,
      gain: 0.08,
      decay: 2.9,
    });

    // Ethereal Glass-Harmonica Pad Halo blooming underneath
    this._synthAngelPadBloom({
      freqs: [notes[1], notes[3], notes[5]],
      startTime: now + 0.07,
      duration: 2.8,
      gain: 0.044,
    });
  }

  /**
   * 4. playClose() — Warm Descending Felt Piano & Handpan Resolution
   */
  playClose() {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;

    this._synthHarp({
      freq: 440.00,
      startTime: now,
      pan: 0.26,
      gain: 0.115,
      decay: 1.5,
      brightness: 0.38,
    });

    this._synthFeltPiano({
      freq: 329.63,
      startTime: now + 0.048,
      pan: 0.08,
      gain: 0.095,
      decay: 1.7,
      warmth: 0.42,
    });

    this._synthHandpan({
      freq: 293.66,
      startTime: now + 0.095,
      pan: -0.2,
      gain: 0.19,
      decay: 2.2,
    });
  }

  /**
   * 5. playEntry() — Hans Zimmer Cloud-Sailing Overture
   * Opens with a deep D2 pipe-organ + cello breath, resonant handpan Ding,
   * golden-ratio harp + celesta cascade, and shimmering Tibetan bronze halo.
   */
  playEntry() {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const isNight = this.theme === "night";
    const pedals = this._getBassPedals();

    // 1. Deep Cathedral Organ + Cello Horizon Swell
    this._synthCathedralOrgan({
      freqs: [pedals.D, 146.83, 220.00],
      startTime: now,
      duration: 4.4,
      gain: 0.068,
      brightness: 0.42,
    });

    // 2. Resonant Handpan Ding foundation
    this._synthHandpan({
      freq: 146.83,
      startTime: now + 0.1,
      pan: 0,
      gain: 0.22,
      decay: 4.2,
    });

    // 3. Dreamy harp, celesta & crystal cascade
    const notes = isNight
      ? [293.66, 440.00, 523.25, 659.25, 880.00, 1046.50]
      : [293.66, 440.00, 554.37, 659.25, 880.00, 1108.73];

    notes.forEach((freq, i) => {
      const t = now + 0.18 + i * 0.115;
      const pan = (i % 2 === 0 ? -1 : 1) * (0.24 + (i / notes.length) * 0.48);

      this._synthHarp({
        freq,
        startTime: t,
        pan,
        gain: 0.118,
        decay: 2.9,
        brightness: 0.62,
      });

      if (i === 2 || i === 4) {
        this._synthCelesta({
          freq: freq * 2,
          startTime: t + 0.04,
          pan: -pan * 0.65,
          gain: 0.05,
          decay: 2.5,
        });
      }

      if (i >= 3) {
        this._synthCrystalChime({
          freq: freq * 2,
          startTime: t + 0.06,
          pan: -pan * 0.85,
          gain: 0.034,
          decay: 2.8,
          shimmer: true,
          breezeLfo: true,
        });
      }
    });

    // 4. Soft heavenly mist bloom
    this._synthAngelPadBloom({
      freqs: isNight ? [293.66, 440.00, 659.25] : [293.66, 440.00, 554.37],
      startTime: now + 0.18,
      duration: 3.8,
      gain: 0.05,
    });
  }

  /**
   * 6. playHandpan(noteIndex, velocity) — Pure Solo Handpan Tonefield Strike
   */
  playHandpan(noteIndex = 4, velocity = 0.75) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const scale = this._getScale();
    const idx = Math.max(0, Math.min(scale.length - 1, Math.floor(noteIndex)));
    const pan = (idx / (scale.length - 1) - 0.5) * 0.7;

    this._synthHandpan({
      freq: scale[idx],
      startTime: this.ctx.currentTime,
      pan,
      gain: 0.26 * Math.max(0.15, Math.min(1, velocity)),
      decay: idx < 4 ? 3.5 : 2.5,
    });
  }

  /**
   * 7. playHarpGlissando(options) — Sweeping Concert Harp Strum Across Stereo Space
   */
  playHarpGlissando({
    direction = 1,
    count = 7,
    startIndex = 4,
    velocity = 0.7,
    spread = 0.048,
  } = {}) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const scale = this._getScale();
    const vel = Math.max(0.15, Math.min(1, velocity));

    for (let i = 0; i < count; i++) {
      const rawIdx = direction >= 0 ? startIndex + i : startIndex + (count - 1 - i);
      const idx = Math.max(0, Math.min(scale.length - 1, rawIdx));
      const pan = (direction >= 0 ? 1 : -1) * (-0.7 + (i / Math.max(1, count - 1)) * 1.4);

      this._synthHarp({
        freq: scale[idx],
        startTime: now + i * spread,
        pan,
        gain: (0.14 * vel) / Math.pow(i + 1, 0.2),
        decay: 2.3 + i * 0.14,
        brightness: 0.55 + (i / count) * 0.35,
        reverbAmt: 0.88,
        delayAmt: 0.42,
      });
    }
  }

  /**
   * 8. playCompassOpen() — Celestial Astrolabe Unfolding Bloom
   */
  playCompassOpen() {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const scale = this._getScale();

    this._synthHandpan({ freq: scale[0], startTime: now, pan: -0.2, gain: 0.22, decay: 3.1 });
    this._synthHandpan({ freq: scale[1], startTime: now + 0.07, pan: 0.2, gain: 0.18, decay: 2.8 });

    [4, 6, 7, 10, 12, 13].forEach((scaleIdx, i) => {
      this._synthHarp({
        freq: scale[scaleIdx],
        startTime: now + 0.09 + i * 0.044,
        pan: -0.55 + (i / 5) * 1.1,
        gain: 0.11,
        decay: 2.4,
        brightness: 0.72,
      });
    });

    this._synthCelesta({
      freq: scale[13],
      startTime: now + 0.34,
      pan: 0.4,
      gain: 0.065,
      decay: 2.4,
    });

    this._synthAngelPadBloom({
      freqs: [scale[4], scale[7], scale[11]],
      startTime: now + 0.06,
      duration: 2.4,
      gain: 0.042,
    });
  }

  /**
   * 9. playCompassClose() — Gentle Reverse Harp Sigh into Tranquil Grounding
   */
  playCompassClose() {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const scale = this._getScale();

    [11, 8, 6, 4].forEach((scaleIdx, i) => {
      this._synthHarp({
        freq: scale[scaleIdx],
        startTime: now + i * 0.048,
        pan: 0.45 - (i / 3) * 0.9,
        gain: 0.095,
        decay: 1.7,
        brightness: 0.42,
      });
    });

    this._synthHandpan({
      freq: scale[4],
      startTime: now + 0.16,
      pan: 0,
      gain: 0.17,
      decay: 2.2,
    });
  }

  /**
   * 10. playCompassTick(quadrant) — Delicate Horological Harmonic Detent
   */
  playCompassTick(quadrant = 0) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    if (this.lastTickTime > 0 && now - this.lastTickTime < 0.05) return;
    this.lastTickTime = now;

    const scale = this._getScale();
    const map = [4, 7, 10, 11];
    const freq = scale[map[Math.abs(quadrant) % 4]];
    const pan = Math.abs(quadrant) % 4 === 1 ? 0.35 : Math.abs(quadrant) % 4 === 3 ? -0.35 : 0;

    this._synthClockTick({ startTime: now, pitch: freq * 2, pan, gain: 0.075 });
    this._synthHandpan({
      freq,
      startTime: now,
      pan,
      gain: 0.105,
      decay: 1.25,
    });
  }

  /**
   * 11. playPortalWarp(index) — Ethereal Route Transition Resonance Bloom
   */
  playPortalWarp(index = 0) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const bank = this._getConstellations();
    const chord = bank[Math.abs(Math.floor(index)) % bank.length];

    // Deep cello + handpan gravity warp
    this._synthCelloSwell({
      freq: chord[0] * 0.25,
      startTime: now,
      duration: 2.8,
      pan: 0,
      gain: 0.08,
      brightness: 0.38,
    });

    this._synthHandpan({
      freq: chord[0] * 0.5,
      startTime: now,
      pan: 0,
      gain: 0.23,
      decay: 3.4,
    });

    chord.slice(0, 4).forEach((freq, i) => {
      this._synthHarp({
        freq,
        startTime: now + 0.04 + i * 0.055,
        pan: (i % 2 === 0 ? -1 : 1) * 0.52,
        gain: 0.12,
        decay: 2.6,
        brightness: 0.78,
      });
    });

    this._synthCrystalChime({
      freq: chord[4] || chord[1] * 2,
      startTime: now + 0.24,
      pan: 0,
      gain: 0.09,
      decay: 3.0,
      shimmer: true,
      breezeLfo: true,
    });

    this._synthAngelPadBloom({
      freqs: [chord[0], chord[1], chord[3]],
      startTime: now + 0.05,
      duration: 2.6,
      gain: 0.052,
    });
  }

  /**
   * 12. playWindChimeBreeze(intensity) — Organic Floating Wind-Chime Gust
   */
  playWindChimeBreeze(intensity = 0.65) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const scale = this._getScale();
    const count = 4 + Math.floor(Math.random() * 3);
    const vel = Math.max(0.2, Math.min(1, intensity));

    let t = 0;
    for (let i = 0; i < count; i++) {
      const idx = 9 + Math.floor(Math.random() * (scale.length - 9));
      const pan = (Math.random() * 2 - 1) * 0.78;

      this._synthCrystalChime({
        freq: scale[idx],
        startTime: now + t,
        pan,
        gain: (0.045 + Math.random() * 0.035) * vel,
        decay: 2.0 + Math.random() * 1.4,
        shimmer: true,
        breezeLfo: true,
      });

      t += 0.055 + Math.random() * 0.14;
    }
  }

  /* ==========================================================================
     NEW CHIME VARIANTS (Hans Zimmer Cinematic Palette)
     ========================================================================== */

  /**
   * 13. playCelestaSparkle(index) — Starry Music-Box / Celesta Constellation
   * Ideal for notifications, badges, bookmarks, or micro-delight highlights.
   */
  playCelestaSparkle(index = 0) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const bank = this._getConstellations();
    const chord = bank[Math.abs(Math.floor(index)) % bank.length];

    // 3-note golden-ratio rising celesta triplet
    const notes = [chord[1], chord[3], chord[4] || chord[1] * 2];
    const offsets = [0, 0.068, 0.068 * PHI];

    notes.forEach((freq, i) => {
      this._synthCelesta({
        freq: freq * (i === 2 ? 1.5 : 1),
        startTime: now + offsets[i],
        pan: -0.35 + i * 0.35,
        gain: 0.11 - i * 0.015,
        decay: 2.2 + i * 0.4,
      });
    });
  }

  /**
   * 14. playSingingBowl(index) — Deep Beating Tibetan Bronze Resonance
   * Ideal for meditative section reveals, theme switches (Day <-> Night), or focus mode.
   */
  playSingingBowl(index = 0) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const scale = this._getScale();
    const bowlRoots = [scale[0], scale[1], scale[4], scale[7]]; // D3, A3, D4, A4
    const root = bowlRoots[Math.abs(Math.floor(index)) % bowlRoots.length];

    this._synthSingingBowl({
      freq: root,
      startTime: now,
      pan: 0,
      gain: 0.19,
      decay: 5.2,
    });

    // Subtle high harmonic crystal kiss 180ms later
    this._synthCrystalChime({
      freq: root * 4,
      startTime: now + 0.18,
      pan: 0.25,
      gain: 0.032,
      decay: 3.0,
      shimmer: true,
      breezeLfo: true,
    });
  }

  /**
   * 15. playKalimbaPluck(index, velocity) — Tactile Woody Thumb-Piano Chime
   * Crisp, warm, and non-fatiguing for buttons, filters, tabs, and toggles.
   */
  playKalimbaPluck(index = 0, velocity = 0.78) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const scale = this._getScale();
    const idx = 4 + (Math.abs(Math.floor(index)) % 10);
    const pan = ((idx - 9) / 6) * 0.5;
    const vel = Math.max(0.2, Math.min(1, velocity));

    this._synthKalimba({
      freq: scale[idx],
      startTime: now,
      pan,
      gain: 0.18 * vel,
      decay: 1.5,
    });
  }

  /**
   * 16. playCinematicReveal(index) — "Interstellar" Horizon Reveal
   * Cathedral pipe organ + warm cello swell + felt piano fifth + ascending celesta crown.
   */
  playCinematicReveal(index = 0) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const bank = this._getConstellations();
    const chord = bank[Math.abs(Math.floor(index)) % bank.length];
    const pedals = this._getBassPedals();

    // 1. Deep Zimmer Cello + Cathedral Pipe Organ swell
    this._synthCelloSwell({
      freq: pedals.D,
      startTime: now,
      duration: 3.8,
      pan: -0.15,
      gain: 0.095,
      brightness: 0.45,
    });

    this._synthCathedralOrgan({
      freqs: [chord[0] * 0.5, chord[0], chord[1]],
      startTime: now + 0.04,
      duration: 3.6,
      gain: 0.072,
      brightness: 0.5,
    });

    // 2. Intimate Felt Piano open-fifth pulse
    this._synthFeltPiano({
      freq: chord[0],
      startTime: now + 0.02,
      pan: -0.25,
      gain: 0.16,
      decay: 3.2,
      warmth: 0.58,
    });
    this._synthFeltPiano({
      freq: chord[1],
      startTime: now + 0.19,
      pan: 0.25,
      gain: 0.14,
      decay: 3.0,
      warmth: 0.62,
    });

    // 3. Ascending Celesta + Harp stardust halo
    [chord[2], chord[3], chord[4]].forEach((f, i) => {
      if (!f) return;
      this._synthCelesta({
        freq: f,
        startTime: now + 0.34 + i * 0.11,
        pan: -0.45 + i * 0.45,
        gain: 0.085,
        decay: 2.8,
      });
    });
  }

  /**
   * 17. playSuccessCadence() — Golden-Ratio Resolution & Confirmation
   * Ideal for form submission, email sent, payment confirmed, or achievement unlocked.
   */
  playSuccessCadence() {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const isNight = this.theme === "night";

    // Dominant-to-Tonic soaring resolution (A -> D -> F#/F -> A -> E)
    const motif = isNight
      ? [220.00, 293.66, 349.23, 440.00, 659.25]
      : [220.00, 293.66, 369.99, 440.00, 659.25];

    // Warm handpan root landing
    this._synthHandpan({
      freq: 146.83,
      startTime: now + 0.09,
      pan: 0,
      gain: 0.22,
      decay: 3.4,
    });

    motif.forEach((freq, i) => {
      const t = now + i * 0.085;
      const pan = -0.5 + (i / (motif.length - 1)) * 1.0;

      this._synthFeltPiano({
        freq,
        startTime: t,
        pan: pan * 0.5,
        gain: 0.12,
        decay: 2.5,
        warmth: 0.65,
      });

      this._synthHarp({
        freq: freq * (i >= 3 ? 2 : 1),
        startTime: t + 0.02,
        pan,
        gain: 0.10,
        decay: 2.6,
        brightness: 0.78,
      });
    });

    // Final radiant celesta bell
    this._synthCelesta({
      freq: isNight ? 1046.50 : 1108.73,
      startTime: now + 0.42,
      pan: 0,
      gain: 0.09,
      decay: 3.2,
    });
  }

  /**
   * 18. playSoftDismiss() — Velvet Damped Sigh
   * Gentle non-punitive audio cue for closing toasts, clearing inputs, or backing out.
   */
  playSoftDismiss() {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;

    this._synthFeltPiano({
      freq: 329.63,
      startTime: now,
      pan: 0.18,
      gain: 0.11,
      decay: 1.4,
      warmth: 0.32,
    });

    this._synthFeltPiano({
      freq: 293.66,
      startTime: now + 0.11,
      pan: -0.18,
      gain: 0.125,
      decay: 1.9,
      warmth: 0.28,
    });
  }

  /**
   * 19. playHarmonicPulse(step) — Zimmer Horological Momentum Pulse
   * Subtle rhythmic clock + muted kalimba pulse for scroll progress, steppers, or loaders.
   */
  playHarmonicPulse(step = 0) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const scale = this._getScale();
    const ostinato = [4, 7, 10, 7, 11, 7, 10, 7]; // Interstellar-style hypnotic fifth pattern
    const note = scale[ostinato[Math.abs(Math.floor(step)) % ostinato.length]];
    const pan = step % 2 === 0 ? -0.28 : 0.28;

    this._synthClockTick({
      startTime: now,
      pitch: step % 4 === 0 ? 1480 : 1120,
      pan: -pan * 0.5,
      gain: step % 4 === 0 ? 0.065 : 0.04,
    });

    this._synthKalimba({
      freq: note,
      startTime: now,
      pan,
      gain: 0.11,
      decay: 1.15,
    });
  }

  /**
   * 20. playChimeVariant(variant, options) — Unified Chime Variant Dispatcher
   * Variants: "celestial" | "cathedral" | "kalimba" | "tibetan" |
   *           "interstellar" | "aurora" | "velvet" | "success"
   */
  playChimeVariant(variant = "celestial", { index = 0, intensity = 0.75 } = {}) {
    switch (variant) {
      case "celestial":
        return this.playCelestaSparkle(index);
      case "cathedral":
      case "interstellar":
        return this.playCinematicReveal(index);
      case "kalimba":
        return this.playKalimbaPluck(index, intensity);
      case "tibetan":
        return this.playSingingBowl(index);
      case "aurora":
        return this.playWindChimeBreeze(intensity);
      case "velvet":
        return this.playSoftDismiss();
      case "success":
        return this.playSuccessCadence();
      default:
        return this.playSnap(index, 1);
    }
  }

  /* ==========================================================================
     MULTI-INSTRUMENT MELODY SEQUENCE ENGINE (Sample-Accurate Zimmer Scores)
     ========================================================================== */

  /**
   * playMelodySequence(preset, options)
   * Orchestrates multiple acoustic instruments into a unified, sample-accurate score.
   *
   * Presets:
   * - "interstellar_horizon" : Horological pulse + Felt Piano ostinato + Pipe Organ + Cello + Celesta
   * - "golden_odyssey"       : Handpan heartbeat + Harp arpeggios + Kalimba counter-melody + Singing Bowl
   * - "nocturne_nebula"      : Deep Cello pedal + Tibetan Bowls + Sparse Felt Piano + Rotating Crystal Chimes
   * - "zimmer_crescendo"     : "Time"-inspired emotional build from solo Felt Piano to full celestial ensemble
   *
   * Options:
   * - loop: boolean (default false) — continuously loops cleanly until stopMelodySequence()
   * - bpm: number (optional tempo override)
   * - volume: number (0..1 relative sequence gain, default 0.85)
   */
  playMelodySequence(preset = "interstellar_horizon", { loop = false, bpm = null, volume = 0.85 } = {}) {
    if (this.isMuted) return;
    this.unlock();
    if (!this.ctx) return;

    // Cleanly stop any prior sequence before launching
    this.stopMelodySequence(0.25);

    const seqId = ++this._sequenceId;
    this._isSequencePlaying = true;
    this._currentSequenceName = preset;

    const now = this.ctx.currentTime;
    this.sequenceBus.gain.cancelScheduledValues(now);
    this.sequenceBus.gain.setValueAtTime(0.001, now);
    this.sequenceBus.gain.linearRampToValueAtTime(Math.max(0.05, Math.min(1, volume)), now + 0.18);

    const scheduleCycle = (cycleStartTime) => {
      if (this._sequenceId !== seqId || !this._isSequencePlaying || !this.ctx) return;

      let cycleDuration = 12;
      if (preset === "golden_odyssey") {
        cycleDuration = this._scheduleGoldenOdyssey(cycleStartTime, bpm || 76);
      } else if (preset === "nocturne_nebula") {
        cycleDuration = this._scheduleNocturneNebula(cycleStartTime, bpm || 62);
      } else if (preset === "zimmer_crescendo") {
        cycleDuration = this._scheduleZimmerCrescendo(cycleStartTime, bpm || 68);
      } else {
        cycleDuration = this._scheduleInterstellarHorizon(cycleStartTime, bpm || 84);
      }

      if (loop) {
        // Schedule next cycle slightly early so Web Audio scheduling stays sample-tight
        const leadMs = Math.max(200, (cycleDuration - 0.15) * 1000);
        const timer = setTimeout(() => {
          this._sequenceTimers.delete(timer);
          if (this._sequenceId === seqId && this._isSequencePlaying && this.ctx) {
            scheduleCycle(cycleStartTime + cycleDuration);
          }
        }, leadMs);
        this._sequenceTimers.add(timer);
      } else {
        const endTimer = setTimeout(() => {
          this._sequenceTimers.delete(endTimer);
          if (this._sequenceId === seqId) {
            this._isSequencePlaying = false;
            this._currentSequenceName = null;
          }
        }, (cycleDuration + 1.5) * 1000);
        this._sequenceTimers.add(endTimer);
      }
    };

    scheduleCycle(now + 0.06);
  }

  /**
   * stopMelodySequence(fadeSeconds)
   * Smoothly fades out any running melody sequence without muting interactive UI chimes.
   */
  stopMelodySequence(fadeSeconds = 1.0) {
    this._sequenceId++;
    this._isSequencePlaying = false;
    this._currentSequenceName = null;

    this._sequenceTimers.forEach((t) => clearTimeout(t));
    this._sequenceTimers.clear();

    if (this.sequenceBus && this.ctx) {
      const now = this.ctx.currentTime;
      this.sequenceBus.gain.cancelScheduledValues(now);
      this.sequenceBus.gain.setValueAtTime(Math.max(0.0001, this.sequenceBus.gain.value), now);
      this.sequenceBus.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.05, fadeSeconds));
    }
  }

  get isSequencePlaying() {
    return this._isSequencePlaying;
  }

  /* --- Sequence 1: "interstellar_horizon" (8 bars · 4/4) --- */
  _scheduleInterstellarHorizon(startTime, bpm = 84) {
    const beat = 60 / bpm;
    const bus = this.sequenceBus;
    const isNight = this.theme === "night";

    // 4-chord Zimmer progression (2 bars each = 8 beats per chord, 32 beats total)
    // Day: Gmaj9 -> A6 -> Bm9 -> Dmaj9  |  Night: Bbmaj7 -> C6 -> Dm9 -> Fmaj7
    const chords = isNight
      ? [
        { bass: 116.54, pad: [233.08, 349.23, 440.00], ost: [440.00, 587.33, 523.25, 587.33], crown: 880.00 },
        { bass: 130.81, pad: [261.63, 392.00, 440.00], ost: [440.00, 659.25, 523.25, 659.25], crown: 1046.50 },
        { bass: 73.42, pad: [293.66, 440.00, 523.25], ost: [440.00, 587.33, 659.25, 587.33], crown: 1174.66 },
        { bass: 87.31, pad: [349.23, 440.00, 587.33], ost: [440.00, 659.25, 698.46, 659.25], crown: 880.00 },
      ]
      : [
        { bass: 98.00, pad: [246.94, 369.99, 440.00], ost: [440.00, 587.33, 554.37, 587.33], crown: 880.00 },
        { bass: 110.00, pad: [277.18, 329.63, 440.00], ost: [440.00, 659.25, 554.37, 659.25], crown: 1108.73 },
        { bass: 123.47, pad: [246.94, 369.99, 493.88], ost: [493.88, 739.99, 659.25, 739.99], crown: 1174.66 },
        { bass: 73.42, pad: [293.66, 369.99, 440.00], ost: [440.00, 659.25, 739.99, 659.25], crown: 880.00 },
      ];

    chords.forEach((c, barGroup) => {
      const tBar = startTime + barGroup * 8 * beat;

      // 1. Deep Cathedral Organ + Cello Pedal entering smoothly on each harmonic shift
      this._synthCathedralOrgan({
        freqs: [c.bass, c.pad[0], c.pad[2]],
        startTime: tBar,
        duration: 8 * beat + 0.6,
        gain: 0.055 + barGroup * 0.01,
        brightness: 0.4 + barGroup * 0.08,
        bus,
      });

      this._synthCelloSwell({
        freq: c.bass,
        startTime: tBar + 0.1,
        duration: 7.8 * beat,
        pan: -0.18,
        gain: 0.075 + barGroup * 0.012,
        brightness: 0.36 + barGroup * 0.08,
        bus,
      });

      // 2. Hypnotic 8th-note Felt Piano & Harp Ostinato + Subtle Horological Clock
      for (let step = 0; step < 16; step++) {
        const tStep = tBar + step * (beat * 0.5);
        const note = c.ost[step % 4];
        const accent = step % 4 === 0 ? 1.15 : 0.82;

        // Soft Zimmer ticking pulse on quarter notes
        if (step % 2 === 0) {
          this._synthClockTick({
            startTime: tStep,
            pitch: step % 8 === 0 ? 1550 : 1180,
            pan: step % 4 === 0 ? -0.22 : 0.22,
            gain: step % 8 === 0 ? 0.042 : 0.026,
            bus,
          });
        }

        // Felt Piano ostinato core
        this._synthFeltPiano({
          freq: note,
          startTime: tStep,
          pan: -0.28 + (step % 4) * 0.18,
          gain: 0.088 * accent,
          decay: 1.5,
          warmth: 0.48 + barGroup * 0.08,
          bus,
        });

        // Harp counter-shimmer enters on bars 3–8
        if (barGroup >= 1 && step % 2 === 1) {
          this._synthHarp({
            freq: note * (barGroup >= 2 ? 2 : 1),
            startTime: tStep,
            pan: 0.42 - (step % 4) * 0.22,
            gain: 0.058,
            decay: 2.1,
            brightness: 0.68,
            bus,
          });
        }
      }

      // 3. Handpan heartbeat on beat 1 & 5
      this._synthHandpan({
        freq: c.pad[0],
        startTime: tBar,
        pan: -0.35,
        gain: 0.16,
        decay: 2.9,
        bus,
      });
      this._synthHandpan({
        freq: c.pad[1],
        startTime: tBar + 4 * beat,
        pan: 0.35,
        gain: 0.13,
        decay: 2.5,
        bus,
      });

      // 4. Soaring Starry Celesta melody peaks
      this._synthCelesta({
        freq: c.crown,
        startTime: tBar + 2 * beat,
        pan: 0.48,
        gain: 0.075,
        decay: 2.8,
        bus,
      });
      this._synthCelesta({
        freq: c.pad[2] * 2,
        startTime: tBar + 6 * beat,
        pan: -0.45,
        gain: 0.068,
        decay: 2.6,
        bus,
      });
    });

    return 32 * beat;
  }

  /* --- Sequence 2: "golden_odyssey" (Cloud-Sailing Handpan, Harp & Kalimba) --- */
  _scheduleGoldenOdyssey(startTime, bpm = 76) {
    const beat = 60 / bpm;
    const bus = this.sequenceBus;
    const scale = this._getScale();

    // 4 dreamy handpan/harp phrases (4 beats each = 16 beats total)
    const phrases = [
      { root: 0, arp: [4, 7, 10, 11, 13, 11, 10, 7], kalimba: [10, 11, 13, 12] },
      { root: 2, arp: [6, 7, 10, 12, 14, 12, 10, 7], kalimba: [12, 13, 14, 11] },
      { root: 1, arp: [4, 6, 7, 11, 13, 11, 7, 6], kalimba: [11, 10, 13, 14] },
      { root: 0, arp: [4, 7, 10, 13, 15, 13, 10, 7], kalimba: [13, 12, 10, 7] },
    ];

    // Gentle Tibetan Singing Bowl halo across the whole odyssey
    this._synthSingingBowl({
      freq: scale[0],
      startTime,
      pan: 0,
      gain: 0.12,
      decay: 9 * beat,
      bus,
    });

    phrases.forEach((p, idx) => {
      const t0 = startTime + idx * 4 * beat;

      // Grounding Handpan Ding + off-beat groove
      this._synthHandpan({ freq: scale[p.root], startTime: t0, pan: -0.15, gain: 0.20, decay: 3.4, bus });
      this._synthHandpan({ freq: scale[p.root + 4], startTime: t0 + 1.5 * beat, pan: 0.28, gain: 0.14, decay: 2.4, bus });
      this._synthHandpan({ freq: scale[p.root + 5], startTime: t0 + 3.0 * beat, pan: -0.25, gain: 0.13, decay: 2.2, bus });

      // Flowing Stereo Concert Harp 8th-note cloud arpeggios
      p.arp.forEach((sIdx, i) => {
        const freq = scale[Math.min(scale.length - 1, sIdx)];
        this._synthHarp({
          freq,
          startTime: t0 + i * 0.5 * beat,
          pan: -0.62 + (i / 7) * 1.24,
          gain: 0.095,
          decay: 2.4,
          brightness: 0.62 + (i % 4) * 0.07,
          bus,
        });
      });

      // Playful Kalimba counter-melody on syncopated beats
      p.kalimba.forEach((sIdx, i) => {
        const freq = scale[Math.min(scale.length - 1, sIdx)];
        this._synthKalimba({
          freq,
          startTime: t0 + (i + 0.75) * beat,
          pan: i % 2 === 0 ? 0.5 : -0.5,
          gain: 0.105,
          decay: 1.4,
          bus,
        });
      });

      // Breeze crystal shimmer on phrase transitions
      if (idx === 1 || idx === 3) {
        this._synthCrystalChime({
          freq: scale[14],
          startTime: t0 + 2 * beat,
          pan: idx === 1 ? -0.65 : 0.65,
          gain: 0.052,
          decay: 3.0,
          shimmer: true,
          breezeLfo: true,
          bus,
        });
      }
    });

    // Angelic breath lifting the second half
    this._synthAngelPadBloom({
      freqs: [scale[4], scale[7], scale[11]],
      startTime: startTime + 8 * beat,
      duration: 8 * beat,
      gain: 0.048,
      bus,
    });

    return 16 * beat;
  }

  /* --- Sequence 3: "nocturne_nebula" (Deep Meditative Midnight Score) --- */
  _scheduleNocturneNebula(startTime, bpm = 62) {
    const beat = 60 / bpm;
    const bus = this.sequenceBus;

    const chords = [
      { bass: 73.42, bowl: 146.83, notes: [293.66, 440.00, 523.25, 659.25] }, // Dm9
      { bass: 116.54, bowl: 233.08, notes: [349.23, 440.00, 587.33, 698.46] }, // Bbmaj7
      { bass: 87.31, bowl: 174.61, notes: [349.23, 523.25, 659.25, 880.00] }, // Fmaj7
      { bass: 110.00, bowl: 220.00, notes: [329.63, 440.00, 587.33, 659.25] }, // Asus4 -> Am7
    ];

    chords.forEach((c, i) => {
      const t0 = startTime + i * 6 * beat;

      // Deep Cello Pedal
      this._synthCelloSwell({
        freq: c.bass,
        startTime: t0,
        duration: 6.2 * beat,
        pan: 0,
        gain: 0.085,
        brightness: 0.28,
        bus,
      });

      // Beating Tibetan Singing Bowl on alternating cycles
      if (i % 2 === 0) {
        this._synthSingingBowl({
          freq: c.bowl,
          startTime: t0 + 0.1,
          pan: i === 0 ? -0.3 : 0.3,
          gain: 0.13,
          decay: 6.5 * beat,
          bus,
        });
      }

      // Sparse, intimate Felt Piano constellations
      c.notes.forEach((f, nIdx) => {
        this._synthFeltPiano({
          freq: f,
          startTime: t0 + nIdx * 1.15 * beat,
          pan: -0.45 + nIdx * 0.3,
          gain: 0.11,
          decay: 3.4,
          warmth: 0.42,
          bus,
        });
      });

      // Floating Starry Celesta & Crystal Wind Chimes in upper space
      this._synthCelesta({
        freq: c.notes[3] * 2,
        startTime: t0 + 3.5 * beat,
        pan: 0.62,
        gain: 0.055,
        decay: 3.2,
        bus,
      });
      this._synthCrystalChime({
        freq: c.notes[2] * 2,
        startTime: t0 + 4.75 * beat,
        pan: -0.58,
        gain: 0.044,
        decay: 3.4,
        shimmer: true,
        breezeLfo: true,
        bus,
      });
    });

    return 24 * beat;
  }

  /* --- Sequence 4: "zimmer_crescendo" ("Time"-Inspired Layered Emotional Arc) --- */
  _scheduleZimmerCrescendo(startTime, bpm = 68) {
    const beat = 60 / bpm;
    const bus = this.sequenceBus;
    const isNight = this.theme === "night";

    // Iconic 4-chord cycle played twice: Pass 1 = intimate solo; Pass 2 = full orchestra bloom
    const cycle = isNight
      ? [
        { bass: 73.42, ch: [293.66, 349.23, 440.00, 659.25] }, // Dm9
        { bass: 110.00, ch: [220.00, 329.63, 440.00, 523.25] }, // Am
        { bass: 130.81, ch: [261.63, 392.00, 523.25, 659.25] }, // C
        { bass: 98.00, ch: [293.66, 392.00, 440.00, 587.33] }, // Gsus2
      ]
      : [
        { bass: 123.47, ch: [246.94, 369.99, 440.00, 587.33] }, // Bm7
        { bass: 92.50, ch: [277.18, 369.99, 440.00, 554.37] }, // F#m
        { bass: 110.00, ch: [220.00, 329.63, 440.00, 554.37] }, // A
        { bass: 82.41, ch: [246.94, 329.63, 440.00, 659.25] }, // Em11
      ];

    // Pass 1 (Intimate Felt Piano + soft Cello whisper) & Pass 2 (Full Zimmer Swell)
    for (let pass = 0; pass < 2; pass++) {
      cycle.forEach((step, idx) => {
        const t0 = startTime + (pass * 16 + idx * 4) * beat;
        const intensity = pass === 0 ? 0.65 + idx * 0.08 : 1.0 + idx * 0.08;

        // 1. Felt Piano pulsing quarter-note chords (heart of "Time")
        for (let b = 0; b < 4; b++) {
          const tb = t0 + b * beat;
          step.ch.forEach((f, nIdx) => {
            this._synthFeltPiano({
              freq: f,
              startTime: tb + nIdx * 0.016,
              pan: -0.3 + nIdx * 0.2,
              gain: (0.068 + (b === 0 ? 0.025 : 0)) * intensity,
              decay: 2.1,
              warmth: pass === 0 ? 0.42 : 0.68,
              bus,
            });
          });
        }

        // 2. Bowed Cello enters deeply on bar 2 of pass 1 and swells fully in pass 2
        if (pass === 1 || idx >= 1) {
          this._synthCelloSwell({
            freq: step.bass,
            startTime: t0,
            duration: 4.3 * beat,
            pan: -0.2,
            gain: (pass === 0 ? 0.06 : 0.105) * intensity,
            brightness: pass === 0 ? 0.3 : 0.56,
            bus,
          });
        }

        // 3. Pass 2 Unleashes Cathedral Organ + Handpan Heartbeat + Harp + Celesta Crown
        if (pass === 1) {
          this._synthCathedralOrgan({
            freqs: [step.bass, step.ch[0], step.ch[2]],
            startTime: t0,
            duration: 4.4 * beat,
            gain: 0.065,
            brightness: 0.55 + idx * 0.08,
            bus,
          });

          this._synthHandpan({
            freq: step.ch[0],
            startTime: t0,
            pan: 0.25,
            gain: 0.17,
            decay: 3.0,
            bus,
          });

          // Sweeping upper concert harp shimmer
          step.ch.forEach((f, nIdx) => {
            this._synthHarp({
              freq: f * 2,
              startTime: t0 + 0.5 * beat + nIdx * 0.25 * beat,
              pan: -0.65 + nIdx * 0.42,
              gain: 0.082,
              decay: 2.6,
              brightness: 0.78,
              bus,
            });
          });

          // Starry Celesta top bell on beat 3
          this._synthCelesta({
            freq: step.ch[3] * 2,
            startTime: t0 + 2 * beat,
            pan: idx % 2 === 0 ? 0.55 : -0.55,
            gain: 0.075,
            decay: 3.0,
            bus,
          });
        }
      });
    }

    // Final Serene Resolution Chord (Dmaj9 / Dm9 suspended into cathedral eternity)
    const tEnd = startTime + 32 * beat;
    this._synthHandpan({ freq: 146.83, startTime: tEnd, pan: 0, gain: 0.22, decay: 4.8, bus });
    this._synthFeltPiano({ freq: 293.66, startTime: tEnd, pan: -0.2, gain: 0.12, decay: 4.5, warmth: 0.5, bus });
    this._synthCelesta({ freq: isNight ? 880.00 : 1108.73, startTime: tEnd + 0.16, pan: 0.2, gain: 0.08, decay: 4.2, bus });

    return 36 * beat;
  }

  /* ==========================================================================
     ACOUSTIC SYNTHESIS KERNELS (Private, Leak-Free Node Cleanup)
     ========================================================================== */

  /**
   * 1. Physical Handpan Tonefield Synthesizer
   */
  _synthHandpan({ freq, startTime, pan = 0, gain = 0.22, decay = 2.4, bus = null }) {
    if (!this.ctx) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);
    const f0 = this._humanize(freq, 2.0);

    const voiceBus = this.ctx.createGain();
    const panner = this._createPanner(pan);
    voiceBus.connect(panner);
    const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt: 0.82, delayAmt: 0.25, bus });

    // Fundamental Tonefield (1.0f) with strike pitch-settle
    const osc1 = this.ctx.createOscillator();
    const g1 = this.ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(this._safeFreq(f0 * 1.007), t0);
    osc1.frequency.exponentialRampToValueAtTime(f0, t0 + 0.028);

    g1.gain.setValueAtTime(0.0001, t0);
    g1.gain.linearRampToValueAtTime(gain, t0 + 0.008);
    g1.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);

    osc1.connect(g1).connect(voiceBus);
    osc1.start(t0);
    osc1.stop(t0 + decay + 0.06);

    // Octave Harmonic (2.0018f — acoustic steel shimmer)
    const osc2 = this.ctx.createOscillator();
    const g2 = this.ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(this._safeFreq(f0 * 2.0018), t0);
    const d2 = decay * 0.58;
    g2.gain.setValueAtTime(0.0001, t0);
    g2.gain.linearRampToValueAtTime(gain * 0.42, t0 + 0.014);
    g2.gain.exponentialRampToValueAtTime(0.0001, t0 + d2);
    osc2.connect(g2).connect(voiceBus);
    osc2.start(t0);
    osc2.stop(t0 + d2 + 0.05);

    // Compound Fifth Harmonic (2.997f)
    if (f0 * 3 < 9500) {
      const osc3 = this.ctx.createOscillator();
      const g3 = this.ctx.createGain();
      osc3.type = "sine";
      osc3.frequency.setValueAtTime(this._safeFreq(f0 * 2.997), t0);
      const d3 = decay * 0.3;
      g3.gain.setValueAtTime(0.0001, t0);
      g3.gain.linearRampToValueAtTime(gain * 0.16, t0 + 0.007);
      g3.gain.exponentialRampToValueAtTime(0.0001, t0 + d3);
      osc3.connect(g3).connect(voiceBus);
      osc3.start(t0);
      osc3.stop(t0 + d3 + 0.04);
    }

    // Helmholtz Cavity "Gu" Sub-Bloom (0.5f)
    if (f0 >= 140 && f0 <= 460) {
      const sub = this.ctx.createOscillator();
      const gSub = this.ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(f0 * 0.5, t0);
      const dSub = decay * 0.48;
      gSub.gain.setValueAtTime(0.0001, t0);
      gSub.gain.linearRampToValueAtTime(gain * 0.28, t0 + 0.04);
      gSub.gain.exponentialRampToValueAtTime(0.0001, t0 + dSub);
      sub.connect(gSub).connect(voiceBus);
      sub.start(t0);
      sub.stop(t0 + dSub + 0.05);
    }

    this._playFeltTransient(t0, Math.min(2200, f0 * 3.1), gain * 0.22, 0.022, voiceBus);

    osc1.onended = () => {
      try {
        voiceBus.disconnect();
        panner.disconnect();
        revSend.disconnect();
        delSend.disconnect();
      } catch { }
    };
  }

  /**
   * 2. Concert Harp Plucked String Synthesizer
   */
  _synthHarp({
    freq,
    startTime,
    pan = 0,
    gain = 0.14,
    decay = 2.4,
    brightness = 0.65,
    reverbAmt = 0.88,
    delayAmt = 0.38,
    bus = null,
  }) {
    if (!this.ctx) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);
    const f0 = this._humanize(freq, 2.8);

    const voiceBus = this.ctx.createGain();
    const panner = this._createPanner(pan);
    voiceBus.connect(panner);
    const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt, delayAmt, bus });

    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    const startCutoff = Math.min(9200, f0 * (3.6 + brightness * 4.4));
    const endCutoff = Math.max(280, f0 * 1.45);
    lp.frequency.setValueAtTime(startCutoff, t0);
    lp.frequency.exponentialRampToValueAtTime(endCutoff, t0 + 0.45);
    lp.Q.setValueAtTime(0.95, t0);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(gain, t0 + 0.005);
    env.gain.exponentialRampToValueAtTime(gain * 0.28, t0 + 0.38);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);

    const oscA = this.ctx.createOscillator();
    oscA.type = "triangle";
    oscA.frequency.setValueAtTime(f0, t0);

    const oscB = this.ctx.createOscillator();
    oscB.type = "sawtooth";
    oscB.frequency.setValueAtTime(this._safeFreq(f0 * 1.0014), t0);
    const oscBGain = this.ctx.createGain();
    oscBGain.gain.setValueAtTime(0.24, t0);

    oscA.connect(lp);
    oscB.connect(oscBGain).connect(lp);
    lp.connect(env).connect(voiceBus);

    oscA.start(t0);
    oscB.start(t0);
    oscA.stop(t0 + decay + 0.06);
    oscB.stop(t0 + decay + 0.06);

    // Sympathetic Delayed-Bloom Octave Shimmer
    if (f0 * 2 < 7500) {
      const shim = this.ctx.createOscillator();
      const shimGain = this.ctx.createGain();
      shim.type = "sine";
      shim.frequency.setValueAtTime(this._safeFreq(f0 * 2.0), t0);
      shimGain.gain.setValueAtTime(0.0001, t0);
      shimGain.gain.linearRampToValueAtTime(gain * 0.24, t0 + 0.11);
      shimGain.gain.exponentialRampToValueAtTime(0.0001, t0 + decay * 0.85);
      shim.connect(shimGain).connect(voiceBus);
      shim.start(t0);
      shim.stop(t0 + decay * 0.9 + 0.05);
    }

    this._playFeltTransient(t0, Math.min(3600, f0 * 4.2), gain * 0.14, 0.014, voiceBus);

    oscA.onended = () => {
      try {
        voiceBus.disconnect();
        panner.disconnect();
        revSend.disconnect();
        delSend.disconnect();
      } catch { }
    };
  }

  /**
   * 3. Ethereal Crystal & Rotating Wind Chime Synthesizer
   */
  _synthCrystalChime({
    freq,
    startTime,
    pan = 0,
    gain = 0.09,
    decay = 2.1,
    shimmer = true,
    breezeLfo = false,
    bus = null,
  }) {
    if (!this.ctx) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);
    const f0 = this._humanize(freq, 1.8);

    const voiceBus = this.ctx.createGain();
    const panner = this._createPanner(pan);
    voiceBus.connect(panner);
    const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt: 0.95, delayAmt: 0.45, bus });

    let modTarget = voiceBus;
    if (breezeLfo) {
      const lfoGainNode = this.ctx.createGain();
      lfoGainNode.gain.setValueAtTime(0.84, t0);
      const lfo = this.ctx.createOscillator();
      const lfoDepth = this.ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(3.6 + Math.random() * 1.8, t0);
      lfoDepth.gain.setValueAtTime(0.16, t0);
      lfo.connect(lfoDepth).connect(lfoGainNode.gain);
      lfoGainNode.connect(voiceBus);
      lfo.start(t0);
      lfo.stop(t0 + decay + 0.06);
      modTarget = lfoGainNode;
    }

    const osc1 = this.ctx.createOscillator();
    const g1 = this.ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(f0, t0);
    g1.gain.setValueAtTime(0.0001, t0);
    g1.gain.linearRampToValueAtTime(gain, t0 + 0.008);
    g1.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
    osc1.connect(g1).connect(modTarget);
    osc1.start(t0);
    osc1.stop(t0 + decay + 0.05);

    if (f0 * 2.756 < 11500) {
      const osc2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(this._safeFreq(f0 * 2.756), t0);
      const d2 = decay * 0.36;
      g2.gain.setValueAtTime(0.0001, t0);
      g2.gain.linearRampToValueAtTime(gain * 0.22, t0 + 0.005);
      g2.gain.exponentialRampToValueAtTime(0.0001, t0 + d2);
      osc2.connect(g2).connect(modTarget);
      osc2.start(t0);
      osc2.stop(t0 + d2 + 0.04);
    }

    if (shimmer && f0 * 2 < 10500) {
      const osc3 = this.ctx.createOscillator();
      const g3 = this.ctx.createGain();
      osc3.type = "sine";
      osc3.frequency.setValueAtTime(this._safeFreq(f0 * 2.0), t0);
      const d3 = decay * 0.72;
      g3.gain.setValueAtTime(0.0001, t0);
      g3.gain.linearRampToValueAtTime(gain * 0.18, t0 + 0.045);
      g3.gain.exponentialRampToValueAtTime(0.0001, t0 + d3);
      osc3.connect(g3).connect(modTarget);
      osc3.start(t0);
      osc3.stop(t0 + d3 + 0.04);
    }

    osc1.onended = () => {
      try {
        voiceBus.disconnect();
        panner.disconnect();
        revSend.disconnect();
        delSend.disconnect();
      } catch { }
    };
  }

  /**
   * 4. Angelic Glass-Harmonica / Cloud Pad Swell
   */
  _synthAngelPadBloom({ freqs = [293.66, 440.00], startTime, duration = 2.6, gain = 0.042, bus = null }) {
    if (!this.ctx || !freqs.length) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);
    const attack = duration * 0.34;
    const perVoiceGain = gain / Math.sqrt(freqs.length);

    freqs.forEach((freq, idx) => {
      const pan = freqs.length === 1 ? 0 : -0.45 + (idx / (freqs.length - 1)) * 0.9;
      const panner = this._createPanner(pan);
      const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt: 1.0, delayAmt: 0.15, bus });

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1850, t0);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(perVoiceGain, t0 + attack);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      const oscA = this.ctx.createOscillator();
      const oscB = this.ctx.createOscillator();
      oscA.type = "sine";
      oscB.type = "sine";
      oscA.frequency.setValueAtTime(this._safeFreq(freq * 0.9985), t0);
      oscB.frequency.setValueAtTime(this._safeFreq(freq * 1.0015), t0);

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(env).connect(panner);

      oscA.start(t0);
      oscB.start(t0);
      oscA.stop(t0 + duration + 0.08);
      oscB.stop(t0 + duration + 0.08);

      oscA.onended = () => {
        try {
          panner.disconnect();
          revSend.disconnect();
          delSend.disconnect();
        } catch { }
      };
    });
  }

  /**
   * 5. [NEW] Intimate Felt Piano Synthesizer (Nils Frahm / Hans Zimmer "Time")
   * Soft felt hammer thud + warm heavily-damped triple-string body.
   */
  _synthFeltPiano({ freq, startTime, pan = 0, gain = 0.14, decay = 2.6, warmth = 0.55, bus = null }) {
    if (!this.ctx) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);
    const f0 = this._humanize(freq, 1.6);

    const voiceBus = this.ctx.createGain();
    const panner = this._createPanner(pan);
    voiceBus.connect(panner);
    const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt: 0.78, delayAmt: 0.24, bus });

    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    const peakCut = Math.min(4800, f0 * (2.6 + warmth * 3.8));
    lp.frequency.setValueAtTime(peakCut, t0);
    lp.frequency.exponentialRampToValueAtTime(Math.max(220, f0 * 1.35), t0 + 0.65);
    lp.Q.setValueAtTime(0.65, t0);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(gain, t0 + 0.011); // Felt softens the hammer strike
    env.gain.exponentialRampToValueAtTime(gain * 0.36, t0 + 0.42);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);

    // Detuned piano unison strings (triangle core + muted sawtooth overtone)
    const osc1 = this.ctx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(f0, t0);

    const osc2 = this.ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(this._safeFreq(f0 * 2.0008), t0);
    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.28, t0);

    const osc3 = this.ctx.createOscillator();
    osc3.type = "sawtooth";
    osc3.frequency.setValueAtTime(this._safeFreq(f0 * 0.9992), t0);
    const g3 = this.ctx.createGain();
    g3.gain.setValueAtTime(0.14, t0);

    osc1.connect(lp);
    osc2.connect(g2).connect(lp);
    osc3.connect(g3).connect(lp);
    lp.connect(env).connect(voiceBus);

    osc1.start(t0);
    osc2.start(t0);
    osc3.start(t0);
    osc1.stop(t0 + decay + 0.06);
    osc2.stop(t0 + decay + 0.06);
    osc3.stop(t0 + decay + 0.06);

    // Intimate low-mid felt hammer mechanical thump
    this._playFeltTransient(t0, Math.min(900, f0 * 1.8), gain * 0.25, 0.028, voiceBus);

    osc1.onended = () => {
      try {
        voiceBus.disconnect();
        panner.disconnect();
        revSend.disconnect();
        delSend.disconnect();
      } catch { }
    };
  }

  /**
   * 6. [NEW] Cathedral Pipe Organ Synthesizer ("Interstellar" Organ Breath)
   * Additive pipe ranks (8', 4', 2 2/3' quint) with soft pneumatic swell and air chiff.
   */
  _synthCathedralOrgan({ freqs = [146.83, 220.00], startTime, duration = 3.6, gain = 0.068, brightness = 0.45, bus = null }) {
    if (!this.ctx || !freqs.length) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);
    const attack = Math.min(0.85, duration * 0.26);
    const release = Math.min(1.4, duration * 0.35);
    const perNote = gain / Math.sqrt(freqs.length);

    // Organ pipe harmonic ranks: [ratio, weight]
    const ranks = [
      [1.0, 1.0],
      [2.0, 0.48],
      [3.0, 0.16 * brightness],
      [4.0, 0.10 * brightness],
    ];

    freqs.forEach((baseFreq, idx) => {
      const pan = freqs.length === 1 ? 0 : -0.4 + (idx / (freqs.length - 1)) * 0.8;
      const panner = this._createPanner(pan);
      const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt: 0.96, delayAmt: 0.12, bus });

      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1100 + brightness * 2400, t0);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(perNote, t0 + attack);
      env.gain.setValueAtTime(perNote * 0.92, Math.max(t0 + attack + 0.05, t0 + duration - release));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      lp.connect(env).connect(panner);

      let masterOsc = null;
      ranks.forEach(([ratio, weight], rIdx) => {
        const f = this._safeFreq(baseFreq * ratio * (1 + (rIdx % 2 === 0 ? -0.0008 : 0.0008)));
        const osc = this.ctx.createOscillator();
        const rGain = this.ctx.createGain();
        osc.type = rIdx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(f, t0);
        rGain.gain.setValueAtTime(weight, t0);
        osc.connect(rGain).connect(lp);
        osc.start(t0);
        osc.stop(t0 + duration + 0.08);
        if (rIdx === 0) masterOsc = osc;
      });

      // Soft pneumatic air chiff on pipe speech
      this._playFeltTransient(t0 + 0.02, Math.min(2800, baseFreq * 4), perNote * 0.14, 0.075, lp);

      if (masterOsc) {
        masterOsc.onended = () => {
          try {
            panner.disconnect();
            revSend.disconnect();
            delSend.disconnect();
          } catch { }
        };
      }
    });
  }

  /**
   * 7. [NEW] Starry Celesta Synthesizer
   * Pure felt-struck metal bar with crystalline 3.98x overtone and shimmering tail.
   */
  _synthCelesta({ freq, startTime, pan = 0, gain = 0.09, decay = 2.4, bus = null }) {
    if (!this.ctx) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);
    const f0 = this._humanize(freq, 1.5);

    const voiceBus = this.ctx.createGain();
    const panner = this._createPanner(pan);
    voiceBus.connect(panner);
    const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt: 0.92, delayAmt: 0.48, bus });

    // Pure Fundamental
    const osc1 = this.ctx.createOscillator();
    const g1 = this.ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(f0, t0);
    g1.gain.setValueAtTime(0.0001, t0);
    g1.gain.linearRampToValueAtTime(gain, t0 + 0.004);
    g1.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
    osc1.connect(g1).connect(voiceBus);
    osc1.start(t0);
    osc1.stop(t0 + decay + 0.05);

    // Celesta Bell Bar Partial (~3.98x, quick silvery flash)
    if (f0 * 3.98 < 13000) {
      const osc2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(this._safeFreq(f0 * 3.985), t0);
      const d2 = decay * 0.24;
      g2.gain.setValueAtTime(0.0001, t0);
      g2.gain.linearRampToValueAtTime(gain * 0.28, t0 + 0.003);
      g2.gain.exponentialRampToValueAtTime(0.0001, t0 + d2);
      osc2.connect(g2).connect(voiceBus);
      osc2.start(t0);
      osc2.stop(t0 + d2 + 0.04);
    }

    // Soft Octave Ring (2.0x)
    if (f0 * 2 < 12000) {
      const osc3 = this.ctx.createOscillator();
      const g3 = this.ctx.createGain();
      osc3.type = "sine";
      osc3.frequency.setValueAtTime(this._safeFreq(f0 * 2.001), t0);
      const d3 = decay * 0.55;
      g3.gain.setValueAtTime(0.0001, t0);
      g3.gain.linearRampToValueAtTime(gain * 0.16, t0 + 0.008);
      g3.gain.exponentialRampToValueAtTime(0.0001, t0 + d3);
      osc3.connect(g3).connect(voiceBus);
      osc3.start(t0);
      osc3.stop(t0 + d3 + 0.04);
    }

    this._playFeltTransient(t0, Math.min(4800, f0 * 3.5), gain * 0.12, 0.012, voiceBus);

    osc1.onended = () => {
      try {
        voiceBus.disconnect();
        panner.disconnect();
        revSend.disconnect();
        delSend.disconnect();
      } catch { }
    };
  }

  /**
   * 8. [NEW] Cinematic Bowed Cello Swell
   * Warm dual-detuned sawtooth oscillators sculpted through resonant cello wood formants + vibrato.
   */
  _synthCelloSwell({ freq, startTime, duration = 3.2, pan = 0, gain = 0.09, brightness = 0.4, bus = null }) {
    if (!this.ctx) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);
    const f0 = this._humanize(freq, 1.5);
    const attack = Math.min(0.95, duration * 0.32);
    const release = Math.min(1.2, duration * 0.34);

    const panner = this._createPanner(pan);
    const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt: 0.86, delayAmt: 0.14, bus });

    // Sweeping Expressive Bow Filter
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    const startCut = Math.max(220, f0 * 2.2);
    const peakCut = Math.min(2600, f0 * (4.0 + brightness * 6.0));
    lp.frequency.setValueAtTime(startCut, t0);
    lp.frequency.linearRampToValueAtTime(peakCut, t0 + attack * 1.1);
    lp.frequency.exponentialRampToValueAtTime(startCut, t0 + duration);
    lp.Q.setValueAtTime(0.9, t0);

    // Resonant Cello Wood-Body Formant (~235Hz warmth)
    const body = this.ctx.createBiquadFilter();
    body.type = "peaking";
    body.frequency.setValueAtTime(235, t0);
    body.Q.setValueAtTime(1.4, t0);
    body.gain.setValueAtTime(3.2, t0);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(gain, t0 + attack);
    env.gain.setValueAtTime(gain * 0.88, Math.max(t0 + attack + 0.05, t0 + duration - release));
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    const oscA = this.ctx.createOscillator();
    const oscB = this.ctx.createOscillator();
    oscA.type = "sawtooth";
    oscB.type = "sawtooth";
    oscA.frequency.setValueAtTime(this._safeFreq(f0 * 0.9975), t0);
    oscB.frequency.setValueAtTime(this._safeFreq(f0 * 1.0025), t0);

    // Subtle Human Bow Vibrato (4.8 Hz)
    const vib = this.ctx.createOscillator();
    const vibDepth = this.ctx.createGain();
    vib.type = "sine";
    vib.frequency.setValueAtTime(4.8, t0);
    vibDepth.gain.setValueAtTime(0.0001, t0);
    vibDepth.gain.linearRampToValueAtTime(f0 * 0.0055, t0 + attack * 1.2);
    vib.connect(vibDepth);
    vibDepth.connect(oscA.frequency);
    vibDepth.connect(oscB.frequency);

    oscA.connect(lp);
    oscB.connect(lp);
    lp.connect(body).connect(env).connect(panner);

    oscA.start(t0);
    oscB.start(t0);
    vib.start(t0);
    oscA.stop(t0 + duration + 0.08);
    oscB.stop(t0 + duration + 0.08);
    vib.stop(t0 + duration + 0.08);

    oscA.onended = () => {
      try {
        panner.disconnect();
        revSend.disconnect();
        delSend.disconnect();
      } catch { }
    };
  }

  /**
   * 9. [NEW] Woody Kalimba / Thumb-Piano Synthesizer
   * Resonant fundamental + crisp metallic tine transient (6.25x) + hollow wood tap.
   */
  _synthKalimba({ freq, startTime, pan = 0, gain = 0.16, decay = 1.45, bus = null }) {
    if (!this.ctx) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);
    const f0 = this._humanize(freq, 2.2);

    const voiceBus = this.ctx.createGain();
    const panner = this._createPanner(pan);
    voiceBus.connect(panner);
    const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt: 0.72, delayAmt: 0.34, bus });

    // Warm resonant tine fundamental
    const osc1 = this.ctx.createOscillator();
    const g1 = this.ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(this._safeFreq(f0 * 1.005), t0);
    osc1.frequency.exponentialRampToValueAtTime(f0, t0 + 0.018);

    g1.gain.setValueAtTime(0.0001, t0);
    g1.gain.linearRampToValueAtTime(gain, t0 + 0.004);
    g1.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);

    osc1.connect(g1).connect(voiceBus);
    osc1.start(t0);
    osc1.stop(t0 + decay + 0.05);

    // Characteristic clamped-bar metallic tine "plink" (6.25x, very short 75ms ring)
    if (f0 * 6.25 < 14000) {
      const tine = this.ctx.createOscillator();
      const gTine = this.ctx.createGain();
      tine.type = "sine";
      tine.frequency.setValueAtTime(this._safeFreq(f0 * 6.25), t0);
      gTine.gain.setValueAtTime(0.0001, t0);
      gTine.gain.linearRampToValueAtTime(gain * 0.24, t0 + 0.002);
      gTine.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.085);
      tine.connect(gTine).connect(voiceBus);
      tine.start(t0);
      tine.stop(t0 + 0.1);
    }

    // Hollow wooden soundbox transient
    this._playFeltTransient(t0, Math.min(1800, f0 * 2.2), gain * 0.28, 0.015, voiceBus);

    osc1.onended = () => {
      try {
        voiceBus.disconnect();
        panner.disconnect();
        revSend.disconnect();
        delSend.disconnect();
      } catch { }
    };
  }

  /**
   * 10. [NEW] Tibetan Singing Bowl Synthesizer
   * Authentic beating modal pairs (1.0f/1.0035f and 2.71f/2.715f) with long singing bloom.
   */
  _synthSingingBowl({ freq, startTime, pan = 0, gain = 0.18, decay = 5.0, bus = null }) {
    if (!this.ctx) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);
    const f0 = this._humanize(freq, 1.2);

    const voiceBus = this.ctx.createGain();
    const panner = this._createPanner(pan);
    voiceBus.connect(panner);
    const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt: 0.94, delayAmt: 0.22, bus });

    // Beating modal partials of cast bronze
    const partials = [
      { ratio: 1.0, amp: 0.62, dur: decay, atk: 0.035 },
      { ratio: 1.0038, amp: 0.56, dur: decay * 0.96, atk: 0.055 },
      { ratio: 2.71, amp: 0.22, dur: decay * 0.62, atk: 0.018 },
      { ratio: 2.716, amp: 0.18, dur: decay * 0.58, atk: 0.025 },
      { ratio: 5.15, amp: 0.07, dur: decay * 0.30, atk: 0.010 },
    ];

    let masterOsc = null;
    partials.forEach((p, idx) => {
      const f = f0 * p.ratio;
      if (f > 11500) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(this._safeFreq(f), t0);

      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gain * p.amp, t0 + p.atk);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + p.dur);

      osc.connect(g).connect(voiceBus);
      osc.start(t0);
      osc.stop(t0 + p.dur + 0.06);
      if (idx === 0) masterOsc = osc;
    });

    // Soft suede mallet contact
    this._playFeltTransient(t0, Math.min(1100, f0 * 2.4), gain * 0.22, 0.032, voiceBus);

    if (masterOsc) {
      masterOsc.onended = () => {
        try {
          voiceBus.disconnect();
          panner.disconnect();
          revSend.disconnect();
          delSend.disconnect();
        } catch { }
      };
    }
  }

  /**
   * 11. [NEW] Horological Clock Pulse ("Interstellar" Precision Tick)
   */
  _synthClockTick({ startTime, pitch = 1400, pan = 0, gain = 0.05, bus = null }) {
    if (!this.ctx) return;
    const t0 = Math.max(this.ctx.currentTime, startTime);

    const panner = this._createPanner(pan);
    const { revSend, delSend } = this._routeVoice(panner, t0, { reverbAmt: 0.35, delayAmt: 0.18, bus });

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(this._safeFreq(pitch), t0);
    osc.frequency.exponentialRampToValueAtTime(this._safeFreq(pitch * 0.55), t0 + 0.018);

    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(gain, t0 + 0.0015);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.026);

    osc.connect(env).connect(panner);
    osc.start(t0);
    osc.stop(t0 + 0.035);

    this._playFeltTransient(t0, pitch * 1.4, gain * 0.55, 0.01, panner);

    osc.onended = () => {
      try {
        panner.disconnect();
        revSend.disconnect();
        delSend.disconnect();
      } catch { }
    };
  }

  /**
   * 12. Organic Felt-Mallet / Fingertip Noise Transient
   */
  _playFeltTransient(time, centerFreq = 1600, maxGain = 0.06, duration = 0.018, dest = null) {
    if (!this.ctx || !this.noiseBuffer) return;
    const t0 = Math.max(this.ctx.currentTime, time);

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(this._safeFreq(centerFreq), t0);
    filter.Q.setValueAtTime(2.6, t0);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(maxGain, t0 + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    src.connect(filter).connect(gain).connect(dest || this.dryGain);
    src.start(t0);
    src.stop(t0 + duration + 0.012);
  }
}

// Global singleton instance
export const cozyAudio = new CozyAudioEngine();