/**
 * ============================================================================
 *  AUDIO ENGINE — CUSTOM MP3 THEME SONG + WEB AUDIO DRAGON SOUND EFFECTS
 * ============================================================================
 */

window.DragonAudio = (() => {
  let ctx = null;
  let sfxMuted = false;
  let musicEnabled = true;
  let themeAudio = null;
  let purrNodes = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function ensureThemeAudio() {
    if (!themeAudio) {
      themeAudio = new Audio("theme-song.mp3");
      themeAudio.loop = true;
      themeAudio.preload = "auto";
      themeAudio.volume = 0.72;
    }
    return themeAudio;
  }

  function startThemeMusic() {
    if (!musicEnabled) return;
    const audio = ensureThemeAudio();
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }

  function stopThemeMusic() {
    if (themeAudio) {
      themeAudio.pause();
    }
  }

  function toggleMusic() {
    musicEnabled = !musicEnabled;
    if (musicEnabled) {
      startThemeMusic();
    } else {
      stopThemeMusic();
    }
    return musicEnabled;
  }

  function isMusicEnabled() {
    return musicEnabled;
  }

  // ---- SOUND EFFECTS ----
  function toggleSfx() {
    sfxMuted = !sfxMuted;
    if (sfxMuted) stopPurr();
    else playClick();
    return sfxMuted;
  }

  function isSfxMuted() {
    return sfxMuted;
  }

  function playClick() {
    if (sfxMuted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.055);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.075);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  function startPurr() {
    if (sfxMuted) return;
    const c = ensureContext();
    if (!c || purrNodes) return;
    const now = c.currentTime;

    const osc1 = c.createOscillator();
    const osc2 = c.createOscillator();
    const filter = c.createBiquadFilter();
    const masterGain = c.createGain();

    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(74, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(111, now);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(280, now);

    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.08, now + 0.22);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(c.destination);

    osc1.start(now);
    osc2.start(now);
    purrNodes = { osc1, osc2, masterGain };
  }

  function stopPurr() {
    if (!purrNodes || !ctx) {
      purrNodes = null;
      return;
    }
    const nodes = purrNodes;
    purrNodes = null;
    const now = ctx.currentTime;
    try {
      nodes.masterGain.gain.setValueAtTime(nodes.masterGain.gain.value, now);
      nodes.masterGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.14);
      nodes.osc1.stop(now + 0.16);
      nodes.osc2.stop(now + 0.16);
    } catch (_) {}
  }

  function playEggHatchBoom() {
    if (sfxMuted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;

    const sub = c.createOscillator();
    const subGain = c.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(135, now);
    sub.frequency.exponentialRampToValueAtTime(38, now + 0.45);
    subGain.gain.setValueAtTime(0.2, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    sub.connect(subGain);
    subGain.connect(c.destination);
    sub.start(now);
    sub.stop(now + 0.52);

    [587.33, 739.99, 880, 1174.66].forEach((freq, idx) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      const t = now + 0.14 + idx * 0.08;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.6);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.65);
    });
  }

  function playDragonBond(dragonId) {
    if (sfxMuted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const profiles = {
      nightshadow: [587.33, 880, 1174.66],
      emberwing: [392.0, 493.88, 783.99],
      skyglide: [523.25, 659.25, 1046.5],
      boulderhorn: [196.0, 293.66, 392.0]
    };
    const notes = profiles[dragonId] || profiles.nightshadow;
    notes.forEach((freq, i) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      const t = now + i * 0.065;
      osc.type = dragonId === "boulderhorn" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.5);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.55);
    });
  }

  function playCandleLight(candleIdx) {
    if (sfxMuted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const scale = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 739.99];
    const freq = scale[Math.max(0, Math.min(6, candleIdx))];

    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.55);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.58);
  }

  function playConfettiFanfare() {
    if (sfxMuted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    [392.0, 493.88, 587.33, 783.99].forEach((freq, i) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      const t = now + i * 0.075;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.1, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.55);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.6);
    });
  }

  return {
    startThemeMusic,
    stopThemeMusic,
    toggleMusic,
    isMusicEnabled,
    toggleSfx,
    isSfxMuted,
    playClick,
    startPurr,
    stopPurr,
    playEggHatchBoom,
    playDragonBond,
    playCandleLight,
    playConfettiFanfare
  };
})();
