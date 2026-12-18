/**
 * ============================================================================
 *  JOHN LUCAS'S 7TH BIRTHDAY — MAIN APPLICATION CONTROLLER
 * ============================================================================
 */

(() => {
  const STORAGE_WISHES_KEY = "john_lucas_dragon_wishes_v1";

  const DEFAULT_WISHES = [
    {
      author: "Shadowbolt the Dragon",
      tag: "Partner Dragon",
      text: "Happy 7th Birthday, John Lucas! Ready to soar high over Sto. Domingo!"
    },
    {
      author: "Dragon Council",
      tag: "Level 7 Blessing",
      text: "Wishing you courage, laughter, and endless adventures on January 7!"
    }
  ];

  const config = window.PARTY_CONFIG || {};
  let unlocked = false;
  let isHatching = false;
  let bondedDragonId = "nightshadow";
  let candlesLit = [true, true, true, true, true, true, true];
  let wishes = [];
  let toastTimeout = null;

  const el = {};

  function cacheElements() {
    const ids = [
      "sky-canvas",
      "hud-brand-text",
      "btn-music-toggle",
      "btn-sound-toggle",
      "btn-replay-intro",
      "gate-section",
      "gate-dragon-mount",
      "btn-awaken-dragon",
      "btn-skip-intro",
      "invite-section",
      "hero-dragon-mount",
      "countdown-label",
      "countdown-grid",
      "countdown-live-msg",
      "cd-days",
      "cd-hours",
      "cd-mins",
      "cd-secs",
      "dragon-cards-grid",
      "lucas-gallery-grid",
      "link-google-calendar",
      "link-open-maps",
      "btn-copy-address",
      "map-embed-iframe",
      "seven-traditions-grid",
      "cake-svg-mount",
      "candles-counter-tag",
      "cake-status-text",
      "btn-make-wish",
      "btn-relight-candles",
      "wish-form",
      "wish-sender-name",
      "wish-message-text",
      "blessing-chips",
      "wish-wall-list",
      "toast-banner"
    ];
    ids.forEach((id) => {
      el[id] = document.getElementById(id);
    });
  }

  function showToast(message) {
    if (!el["toast-banner"]) return;
    el["toast-banner"].textContent = message;
    el["toast-banner"].classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el["toast-banner"].classList.add("hidden");
    }, 3200);
  }

  // ========================================================================
  // APPLY PARTY CONFIG, ACCURATE MAP & REAL CALENDAR LINKS
  // ========================================================================
  function applyConfig() {
    const name = config.nephewName || "John Lucas";
    const age = Number(config.turningAge) || 7;

    const initialTheme = bondedDragonId || config.accentTheme || "nightshadow";
    document.documentElement.setAttribute("data-theme", initialTheme);
    window.DragonSky.setTheme(initialTheme);
    document.title = `${name}'s ${age}th Birthday — Dragon Rider Summons`;

    if (el["hud-brand-text"]) {
      el["hud-brand-text"].textContent = `${name.toUpperCase()} • LEVEL ${age}`;
    }

    document.querySelectorAll("[data-bind]").forEach((node) => {
      const key = node.getAttribute("data-bind");
      if (key && Object.prototype.hasOwnProperty.call(config, key)) {
        node.textContent = config[key];
      }
    });

    // Accurate House Location Pin (13.704618, 123.175167 — Zone 5, Sto. Domingo, Calabanga, Camarines Sur)
    const fullAddress = config.venueFullAddress || `${config.venueName}, ${config.venueAddress}`;
    const lat = config.mapLatitude || 13.704618;
    const lng = config.mapLongitude || 123.175167;
    const directMapUrl = config.mapDirectUrl || `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

    if (el["link-open-maps"]) {
      el["link-open-maps"].href = directMapUrl;
    }
    if (el["map-embed-iframe"]) {
      el["map-embed-iframe"].src = `https://maps.google.com/maps?q=${lat},${lng}&t=&z=17&ie=UTF8&iwloc=A&output=embed`;
    }

    // Truly Working "Add to Google Calendar" URL (Jan 7, 2027 2:00 PM - 5:00 PM PHT -> UTC 06:00 - 09:00)
    if (el["link-google-calendar"]) {
      const start = new Date(config.partyDateISO || "2027-01-07T14:00:00+08:00");
      const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
      const datesParam = `${formatUTCCompact(start)}/${formatUTCCompact(end)}`;
      const title = encodeURIComponent(`${name}'s ${age}th Birthday — Dragon Rider Party`);
      const location = encodeURIComponent(fullAddress);
      const details = encodeURIComponent(
        `🔔 Today is ${name}'s ${age}th Birthday Celebration!\nDate: ${config.partyDateDisplay}\nTime: ${config.partyTimeDisplay} (Philippine Time)\nDress Code: ${config.dressCode}\nLocation: ${fullAddress}\nGoogle Maps Pin: ${directMapUrl}`
      );
      el["link-google-calendar"].href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${datesParam}&location=${location}&details=${details}&ctz=Asia/Manila&crm=AVAILABLE&trp=true`;
    }

    updateCountdown();
  }

  function formatUTCCompact(dateObj) {
    return dateObj.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  }

  // ========================================================================
  // ACT I: DRAGON AWAKENING + RIDERS OF BERK THEME SONG START
  // ========================================================================
  function mountDragons() {
    if (el["gate-dragon-mount"]) {
      el["gate-dragon-mount"].innerHTML = window.DragonArt.getGateDragonSVG();
      const eggGroup = document.getElementById("dragon-egg-group");
      if (eggGroup) {
        eggGroup.addEventListener("click", triggerDragonAwaken);
      }
    }

    if (el["hero-dragon-mount"]) {
      el["hero-dragon-mount"].innerHTML = window.DragonArt.getHeroDragonSVG();
      const heroSvg = document.getElementById("hero-dragon-svg");
      if (heroSvg) {
        heroSvg.addEventListener("click", fireHeroPlasmaBlast);
        heroSvg.addEventListener("keydown", (e) => {
          if (e.code === "Enter" || e.code === "Space") {
            e.preventDefault();
            fireHeroPlasmaBlast();
          }
        });
      }
    }
  }

  function setupEyeTracking() {
    window.addEventListener(
      "pointermove",
      (e) => {
        if (unlocked) return;
        const svg = document.getElementById("gate-dragon-svg");
        const eyeL = document.getElementById("dragon-eye-l");
        const eyeR = document.getElementById("dragon-eye-r");
        if (!svg || !eyeL || !eyeR) return;

        const rect = svg.getBoundingClientRect();
        if (!rect.width) return;

        const headX = rect.left + rect.width * 0.5;
        const headY = rect.top + rect.height * 0.3;
        const dx = (e.clientX - headX) / (rect.width * 0.6);
        const dy = (e.clientY - headY) / (rect.height * 0.6);
        const clamp = (v, lim) => Math.max(-lim, Math.min(lim, v));

        const ox = clamp(dx * 6, 6);
        const oy = clamp(dy * 4, 4);
        eyeL.setAttribute("transform", `translate(${ox.toFixed(2)}, ${oy.toFixed(2)})`);
        eyeR.setAttribute("transform", `translate(${ox.toFixed(2)}, ${oy.toFixed(2)})`);
      },
      { passive: true }
    );
  }

  function syncMusicButtonUI() {
    const playing = window.DragonAudio.isMusicEnabled();
    if (!el["btn-music-toggle"]) return;
    el["btn-music-toggle"].setAttribute("aria-pressed", String(playing));
    el["btn-music-toggle"].classList.toggle("active", playing);
    el["btn-music-toggle"].querySelector(".btn-icon").textContent = playing ? "🎵" : "🔇";
    el["btn-music-toggle"].querySelector(".btn-label").textContent = playing ? "Music On" : "Music Off";
  }

  function triggerDragonAwaken() {
    if (isHatching || unlocked) return;
    isHatching = true;

    // Start the Riders-of-Berk-inspired theme song on user gesture
    window.DragonAudio.startThemeMusic();
    syncMusicButtonUI();

    const btn = el["btn-awaken-dragon"];
    if (btn) {
      btn.disabled = true;
      btn.textContent = "⚡ Hatching Dragon Egg...";
    }

    const eggGroup = document.getElementById("dragon-egg-group");
    if (eggGroup) {
      eggGroup.classList.add("egg-charging");
    }

    const pupilL = document.getElementById("dragon-pupil-l");
    const pupilR = document.getElementById("dragon-pupil-r");
    if (pupilL && pupilR) {
      pupilL.setAttribute("rx", "8.5");
      pupilR.setAttribute("rx", "8.5");
    }
    window.DragonAudio.startPurr();

    setTimeout(() => {
      window.DragonAudio.stopPurr();
      window.DragonAudio.playEggHatchBoom();

      const hatchedReveal = document.getElementById("egg-hatched-reveal");
      if (eggGroup) {
        eggGroup.classList.remove("egg-charging");
        eggGroup.setAttribute("opacity", "0");
      }
      if (hatchedReveal) {
        hatchedReveal.setAttribute("opacity", "1");
      }
      if (btn) {
        btn.textContent = "🐉 Dragon Awakened!";
      }

      const stageRect = el["gate-dragon-mount"].getBoundingClientRect();
      window.DragonSky.burstConfetti(stageRect.left + stageRect.width / 2, stageRect.top + stageRect.height * 0.55, 120);

      setTimeout(() => {
        openInvitationView(true);
      }, 900);
    }, 600);
  }

  function openInvitationView(scrollToTop) {
    unlocked = true;
    isHatching = false;
    el["gate-section"].classList.add("hidden");
    el["invite-section"].classList.remove("hidden");
    el["btn-replay-intro"].classList.remove("hidden");
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function replayIntro() {
    unlocked = false;
    isHatching = false;
    mountDragons();
    applyConfig();

    const btn = el["btn-awaken-dragon"];
    if (btn) {
      btn.disabled = false;
      btn.textContent = "🔥 Tap to Hatch Dragon Egg";
    }

    el["invite-section"].classList.add("hidden");
    el["gate-section"].classList.remove("hidden");
    el["btn-replay-intro"].classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function fireHeroPlasmaBlast() {
    window.DragonAudio.playConfettiFanfare();
    const burst = document.getElementById("hero-plasma-burst");
    if (burst) {
      burst.classList.remove("firing");
      void burst.offsetWidth;
      burst.classList.add("firing");
    }
    const heroSvg = document.getElementById("hero-dragon-svg");
    if (heroSvg) {
      const rect = heroSvg.getBoundingClientRect();
      window.DragonSky.burstConfetti(rect.left + rect.width / 2, rect.top + rect.height * 0.28, 70);
    }
  }

  // ========================================================================
  // LIVE COUNTDOWN (EXACT PHILIPPINE TIME + SECOND-SYNCED TICK)
  // ========================================================================
  function isPartyDayPHT(nowMs, targetMs) {
    const PHT_OFFSET_MS = 8 * 60 * 60 * 1000;
    const nowPht = new Date(nowMs + PHT_OFFSET_MS);
    const targetPht = new Date(targetMs + PHT_OFFSET_MS);
    return (
      nowPht.getUTCFullYear() === targetPht.getUTCFullYear() &&
      nowPht.getUTCMonth() === targetPht.getUTCMonth() &&
      nowPht.getUTCDate() === targetPht.getUTCDate()
    );
  }

  function updateCountdown() {
    const target = new Date(config.partyDateISO || "2027-01-07T14:00:00+08:00");
    if (Number.isNaN(target.getTime())) return;

    const nowMs = Date.now();
    const diffMs = target.getTime() - nowMs;
    const partyDurationMs = 3 * 60 * 60 * 1000;

    if (diffMs <= 0) {
      if (el["countdown-label"]) el["countdown-label"].classList.add("hidden");
      el["countdown-grid"].classList.add("hidden");
      el["countdown-live-msg"].classList.remove("hidden");
      el["countdown-live-msg"].textContent =
        diffMs > -partyDurationMs
          ? `🔥 IT'S PARTY TIME! ${(config.nephewName || "John Lucas").toUpperCase()} TURNS ${config.turningAge || 7} TODAY!`
          : `🏆 ${(config.nephewName || "John Lucas").toUpperCase()}'S ${config.turningAge || 7}TH BIRTHDAY CELEBRATION!`;
      return;
    }

    el["countdown-grid"].classList.remove("hidden");
    el["countdown-live-msg"].classList.add("hidden");

    if (el["countdown-label"]) {
      el["countdown-label"].classList.remove("hidden");
      el["countdown-label"].textContent = isPartyDayPHT(nowMs, target.getTime())
        ? "🎉 TODAY IS JAN 7, 2027 • PARTY STARTS IN:"
        : "COUNTDOWN TO JAN 7, 2027 • 2:00 PM (PHT)";
    }

    const totalSec = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    el["cd-days"].textContent = String(days).padStart(2, "0");
    el["cd-hours"].textContent = String(hours).padStart(2, "0");
    el["cd-mins"].textContent = String(mins).padStart(2, "0");
    el["cd-secs"].textContent = String(secs).padStart(2, "0");
  }

  function startCountdownLoop() {
    updateCountdown();
    const delay = 1000 - (Date.now() % 1000) + 10;
    setTimeout(() => {
      startCountdownLoop();
    }, delay);
  }

  // ========================================================================
  // DRAGON WINGMATE PICKER
  // ========================================================================
  function initDragonPicker() {
    const grid = el["dragon-cards-grid"];
    const dragons = window.DragonArt.DRAGONS;
    if (!grid) return;

    grid.innerHTML = "";
    dragons.forEach((d) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `dragon-choice-card${d.id === bondedDragonId ? " selected" : ""}`;
      card.style.setProperty("--card-accent", d.powerColor);
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", String(d.id === bondedDragonId));
      card.dataset.dragonId = d.id;

      const art = document.createElement("div");
      art.className = "dragon-card-art";
      art.innerHTML = d.svg;

      const cls = document.createElement("span");
      cls.className = "dragon-card-class";
      cls.textContent = d.dragonClass;

      const title = document.createElement("h3");
      title.className = "dragon-card-name";
      title.textContent = d.name;

      const tag = document.createElement("p");
      tag.className = "dragon-card-tagline";
      tag.textContent = d.tagline;

      const pill = document.createElement("span");
      pill.className = "dragon-select-pill";
      pill.textContent = d.id === bondedDragonId ? "✅ Selected Wingmate" : "Tap to Choose";

      card.append(art, cls, title, tag, pill);
      card.addEventListener("click", () => selectBondedDragon(d.id, card));
      grid.appendChild(card);
    });
  }

  function selectBondedDragon(dragonId, sourceCard) {
    bondedDragonId = dragonId;
    const d = window.DragonArt.DRAGONS.find((item) => item.id === dragonId) || window.DragonArt.DRAGONS[0];

    // Switch accent theme & sky aurora/confetti palette to match the chosen dragon
    // while keeping the dark invitation background unchanged.
    document.documentElement.setAttribute("data-theme", dragonId);
    window.DragonSky.setTheme(dragonId);

    document.querySelectorAll(".dragon-choice-card").forEach((card) => {
      const isSelected = card.dataset.dragonId === dragonId;
      card.classList.toggle("selected", isSelected);
      card.setAttribute("aria-checked", String(isSelected));
      const pill = card.querySelector(".dragon-select-pill");
      if (pill) {
        pill.textContent = isSelected ? "✅ Selected Wingmate" : "Tap to Choose";
      }
    });

    window.DragonAudio.playDragonBond(dragonId);
    if (sourceCard) {
      const rect = sourceCard.getBoundingClientRect();
      window.DragonSky.burstConfetti(rect.left + rect.width / 2, rect.top + 30, 26);
    }
    showToast(`${d.name} theme active!`);
  }

  // ========================================================================
  // 5-PICTURE GALLERY FOR JOHN LUCAS
  // ========================================================================
  function renderLucasGallery() {
    const grid = el["lucas-gallery-grid"];
    if (!grid) return;
    grid.innerHTML = "";

    const photos = (config.lucasPhotos || []).slice(0, 5);
    photos.forEach((photo, idx) => {
      const frame = document.createElement("figure");
      frame.className = `photo-frame${idx === 0 ? " photo-frame-featured" : ""}`;
      frame.style.margin = "0";

      if (photo.src) {
        const img = document.createElement("img");
        img.className = "photo-frame-img";
        img.src = photo.src;
        img.alt = photo.caption || `John Lucas Photo ${idx + 1}`;
        img.loading = "lazy";
        frame.appendChild(img);
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "photo-frame-placeholder";

        const crest = document.createElement("span");
        crest.className = "photo-placeholder-crest";
        crest.setAttribute("aria-hidden", "true");
        crest.textContent = idx === 0 ? "📸" : "🐉";

        const title = document.createElement("div");
        title.className = "photo-placeholder-title";
        title.textContent = photo.label || `Frame ${idx + 1}`;

        const sub = document.createElement("div");
        sub.className = "photo-placeholder-sub";
        sub.textContent = "Ready for John Lucas's photo";

        placeholder.append(crest, title, sub);
        frame.appendChild(placeholder);
      }

      const bar = document.createElement("figcaption");
      bar.className = "photo-frame-bar";

      const badge = document.createElement("span");
      badge.className = "photo-frame-badge";
      badge.textContent = `PHOTO ${idx + 1}`;
      bar.appendChild(badge);

      if (photo.caption) {
        const cap = document.createElement("span");
        cap.className = "photo-frame-caption";
        cap.textContent = photo.caption;
        bar.appendChild(cap);
      }

      frame.appendChild(bar);
      grid.appendChild(frame);
    });
  }

  // ========================================================================
  // THE 7 BALLOONS, 7 FLOWERS, 7 GIFTS & 7 BILLS
  // ========================================================================
  function renderSevenTraditions() {
    const grid = el["seven-traditions-grid"];
    if (!grid) return;
    grid.innerHTML = "";

    (config.sevenTraditions || []).forEach((group) => {
      const card = document.createElement("article");
      card.className = "dragon-panel tradition-card";

      const header = document.createElement("div");
      header.className = "tradition-header";

      const icon = document.createElement("span");
      icon.className = "tradition-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = group.icon;

      const titleWrap = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "tradition-title";
      title.textContent = group.title;

      const sub = document.createElement("p");
      sub.className = "tradition-sub";
      sub.textContent = group.subtitle;

      titleWrap.append(title, sub);
      header.append(icon, titleWrap);
      card.appendChild(header);

      if (group.note) {
        const note = document.createElement("div");
        note.className = "tradition-note-banner";
        note.textContent = group.note;
        card.appendChild(note);
      }

      const list = document.createElement("ol");
      list.className = "tradition-list";
      (group.names || []).forEach((personName, idx) => {
        const li = document.createElement("li");
        li.className = "tradition-item";

        const badge = document.createElement("span");
        badge.className = "tradition-num";
        badge.textContent = String(idx + 1);

        const label = document.createElement("span");
        label.textContent = personName;

        li.append(badge, label);
        list.appendChild(li);
      });

      card.appendChild(list);
      grid.appendChild(card);
    });
  }

  // ========================================================================
  // INTERACTIVE 7 DRAGON CANDLES CAKE & BIRTHDAY WISHES WALL
  // ========================================================================
  function initDragonCake() {
    if (!el["cake-svg-mount"]) return;
    el["cake-svg-mount"].innerHTML = window.DragonArt.getDragonCakeSVG();

    document.querySelectorAll(".cake-candle").forEach((candle) => {
      const idx = Number(candle.dataset.candleIndex);
      const toggle = () => {
        candlesLit[idx] = !candlesLit[idx];
        candle.classList.toggle("extinguished", !candlesLit[idx]);
        if (candlesLit[idx]) {
          window.DragonAudio.playCandleLight(idx);
        } else {
          window.DragonAudio.playClick();
        }
        updateCandleStatusUI();
      };
      candle.addEventListener("click", toggle);
      candle.addEventListener("keydown", (e) => {
        if (e.code === "Enter" || e.code === "Space") {
          e.preventDefault();
          toggle();
        }
      });
    });

    updateCandleStatusUI();
  }

  function updateCandleStatusUI() {
    const litCount = candlesLit.filter(Boolean).length;
    if (el["candles-counter-tag"]) {
      el["candles-counter-tag"].textContent = `${litCount} / 7 LIT`;
    }
    if (el["cake-status-text"]) {
      el["cake-status-text"].textContent =
        litCount === 0
          ? "✨ Wish sent to the sky! Happy 7th Birthday, John Lucas!"
          : `Tap any candle to toggle its dragon flame — ${litCount} flame${litCount === 1 ? "" : "s"} glowing!`;
    }
  }

  function makeBirthdayWish() {
    candlesLit = [false, false, false, false, false, false, false];
    document.querySelectorAll(".cake-candle").forEach((c) => c.classList.add("extinguished"));
    updateCandleStatusUI();
    window.DragonAudio.playConfettiFanfare();

    const rect = el["cake-svg-mount"].getBoundingClientRect();
    window.DragonSky.burstConfetti(rect.left + rect.width / 2, rect.top + rect.height * 0.4, 110);
    showToast("🎂 Wish made for John Lucas! Happy 7th Birthday!");
  }

  function relightAllCandles() {
    candlesLit = [true, true, true, true, true, true, true];
    document.querySelectorAll(".cake-candle").forEach((c) => c.classList.remove("extinguished"));
    window.DragonAudio.playCandleLight(6);
    updateCandleStatusUI();
  }

  function loadWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_WISHES_KEY);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          wishes = parsed;
          renderWishes();
          return;
        }
      }
    } catch (_) {}
    wishes = [...DEFAULT_WISHES];
    renderWishes();
  }

  function deleteWish(index) {
    wishes.splice(index, 1);
    try {
      localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(wishes));
    } catch (_) {}
    window.DragonAudio.playClick();
    renderWishes();
    showToast("Wish deleted.");
  }

  function renderWishes() {
    const list = el["wish-wall-list"];
    if (!list) return;
    list.innerHTML = "";

    if (wishes.length === 0) {
      const empty = document.createElement("p");
      empty.className = "wish-empty-msg";
      empty.textContent = "No wishes yet — be the first to write a birthday wish for John Lucas!";
      list.appendChild(empty);
      return;
    }

    wishes.forEach((w, idx) => {
      const card = document.createElement("div");
      card.className = "wish-card";

      const top = document.createElement("div");
      top.className = "wish-card-top";

      const author = document.createElement("span");
      author.className = "wish-author";
      author.textContent = w.author;

      const meta = document.createElement("div");
      meta.className = "wish-card-meta";

      const tag = document.createElement("span");
      tag.className = "wish-tag";
      tag.textContent = w.tag || "Dragon Blessing";

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "wish-delete-btn";
      delBtn.setAttribute("aria-label", `Delete wish from ${w.author}`);
      delBtn.title = "Delete wish";
      delBtn.textContent = "🗑";
      delBtn.addEventListener("click", () => deleteWish(idx));

      meta.append(tag, delBtn);

      const text = document.createElement("p");
      text.className = "wish-text";
      text.textContent = w.text;

      top.append(author, meta);
      card.append(top, text);
      list.appendChild(card);
    });
  }

  function handleWishSubmit(e) {
    e.preventDefault();
    const author = el["wish-sender-name"].value.trim();
    const text = el["wish-message-text"].value.trim();

    if (!author) {
      showToast("Please enter your name first!");
      el["wish-sender-name"].focus();
      return;
    }
    if (!text) {
      showToast("Please write a birthday wish for John Lucas!");
      el["wish-message-text"].focus();
      return;
    }

    const dragon = window.DragonArt.DRAGONS.find((d) => d.id === bondedDragonId) || window.DragonArt.DRAGONS[0];
    const newWish = {
      author,
      tag: `Team ${dragon.name}`,
      text
    };

    wishes.unshift(newWish);
    wishes = wishes.slice(0, 12);
    try {
      localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(wishes));
    } catch (_) {}

    renderWishes();
    window.DragonAudio.playConfettiFanfare();
    const rect = el["wish-form"].getBoundingClientRect();
    window.DragonSky.burstConfetti(rect.left + rect.width / 2, rect.top + 60, 75);

    const shareMessage = `🐉 Birthday Wish for John Lucas's 7th Birthday from ${author}:\n"${text}"`;
    copyOrShareText(
      `Birthday Wish for John Lucas`,
      shareMessage,
      "Wish posted & copied! You can paste it in Messenger too!"
    );

    el["wish-message-text"].value = "";
  }

  // ========================================================================
  // CLIPBOARD HELPERS
  // ========================================================================
  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_) {
      showToast("Copy failed — please copy manually.");
    }
    document.body.removeChild(ta);
  }

  function copyOrShareText(title, text, fallbackToast) {
    if (navigator.share) {
      navigator
        .share({ title, text })
        .then(() => showToast("Shared!"))
        .catch((err) => {
          if (err && err.name !== "AbortError") {
            copyText(text, fallbackToast);
          }
        });
    } else {
      copyText(text, fallbackToast);
    }
  }

  // ========================================================================
  // EVENT WIRING & BOOTSTRAP
  // ========================================================================
  function wireEvents() {
    el["btn-music-toggle"].addEventListener("click", () => {
      window.DragonAudio.toggleMusic();
      syncMusicButtonUI();
    });

    el["btn-sound-toggle"].addEventListener("click", () => {
      const muted = window.DragonAudio.toggleSfx();
      el["btn-sound-toggle"].setAttribute("aria-pressed", String(muted));
      el["btn-sound-toggle"].querySelector(".btn-icon").textContent = muted ? "🔇" : "🔊";
      el["btn-sound-toggle"].querySelector(".btn-label").textContent = muted ? "Muted" : "SFX";
    });

    el["btn-awaken-dragon"].addEventListener("click", triggerDragonAwaken);

    el["btn-skip-intro"].addEventListener("click", () => {
      window.DragonAudio.startThemeMusic();
      syncMusicButtonUI();
      window.DragonAudio.playClick();
      openInvitationView(true);
    });

    el["btn-replay-intro"].addEventListener("click", () => {
      window.DragonAudio.playClick();
      replayIntro();
    });

    el["btn-copy-address"].addEventListener("click", () => {
      window.DragonAudio.playClick();
      copyText(config.venueFullAddress || `${config.venueName}, ${config.venueAddress}`, "House address copied!");
    });

    el["btn-make-wish"].addEventListener("click", makeBirthdayWish);
    el["btn-relight-candles"].addEventListener("click", relightAllCandles);

    if (el["blessing-chips"]) {
      el["blessing-chips"].querySelectorAll(".blessing-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          window.DragonAudio.playClick();
          el["wish-message-text"].value = chip.dataset.msg || "";
          el["wish-message-text"].focus();
        });
      });
    }

    el["wish-form"].addEventListener("submit", handleWishSubmit);
  }

  function bootstrap() {
    cacheElements();
    window.DragonSky.init(el["sky-canvas"]);
    mountDragons();
    setupEyeTracking();
    initDragonPicker();
    renderLucasGallery();
    renderSevenTraditions();
    initDragonCake();
    loadWishes();
    applyConfig();
    wireEvents();

    startCountdownLoop();

    const params = new URLSearchParams(window.location.search);
    if (params.get("unlocked") === "1" || params.get("skip") === "1") {
      openInvitationView(false);
    }
  }

  document.addEventListener("DOMContentLoaded", bootstrap);
})();
