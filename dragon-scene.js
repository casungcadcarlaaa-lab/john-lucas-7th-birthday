/**
 * ============================================================================
 *  AMBIENT SKY CANVAS & PLASMA CONFETTI PHYSICS ENGINE
 * ============================================================================
 *  Renders Nordic stars, subtle aurora borealis waves, rising embers,
 *  cursor trail sparks, and celebratory plasma-fire confetti bursts.
 */

window.DragonSky = (() => {
  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let rafId = null;
  let reducedMotion = false;
  let currentTheme = "plasma";

  const stars = [];
  const embers = [];
  const particles = [];

  const THEME_PALETTES = {
    nightshadow: {
      aurora1: "rgba(56, 189, 248, 0.14)",
      aurora2: "rgba(129, 140, 248, 0.12)",
      spark: "#38bdf8",
      confetti: ["#38bdf8", "#818cf8", "#e879f9", "#fbbf24", "#34d399", "#f8fafc"]
    },
    emberwing: {
      aurora1: "rgba(245, 158, 11, 0.16)",
      aurora2: "rgba(249, 115, 22, 0.13)",
      spark: "#fbbf24",
      confetti: ["#fbbf24", "#f97316", "#ef4444", "#fde68a", "#fb923c", "#fffbeb"]
    },
    skyglide: {
      aurora1: "rgba(34, 211, 238, 0.16)",
      aurora2: "rgba(2, 132, 199, 0.14)",
      spark: "#22d3ee",
      confetti: ["#22d3ee", "#38bdf8", "#67e8f9", "#0284c7", "#fbbf24", "#f8fafc"]
    },
    boulderhorn: {
      aurora1: "rgba(52, 211, 153, 0.16)",
      aurora2: "rgba(16, 185, 129, 0.13)",
      spark: "#34d399",
      confetti: ["#34d399", "#10b981", "#6ee7b7", "#fbbf24", "#22d3ee", "#f8fafc"]
    }
  };
  currentTheme = "nightshadow";

  function seedEnvironment() {
    stars.length = 0;
    embers.length = 0;
    const starCount = Math.min(130, Math.floor((width * height) / 11000));
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.78,
        r: 0.6 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.02
      });
    }
    const emberCount = reducedMotion ? 10 : 34;
    for (let i = 0; i < emberCount; i++) {
      embers.push(createEmber(true));
    }
  }

  function createEmber(randomY) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10 + Math.random() * 40,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(0.35 + Math.random() * 0.85),
      r: 1.1 + Math.random() * 2.1,
      alpha: 0.25 + Math.random() * 0.55,
      hue: Math.random() > 0.35 ? 36 : 198,
      wobble: Math.random() * Math.PI * 2
    };
  }

  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedEnvironment();
  }

  function spawnSpark(x, y, color) {
    if (reducedMotion || particles.length > 260) return;
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 1.6,
      vy: -0.4 - Math.random() * 1.3,
      size: 2 + Math.random() * 2.5,
      alpha: 0.85,
      decay: 0.026 + Math.random() * 0.018,
      gravity: 0.015,
      color: color || "#38bdf8",
      shape: "spark",
      rot: 0,
      vRot: 0
    });
  }

  function burstConfetti(originX, originY, count = 90) {
    const palette = (THEME_PALETTES[currentTheme] || THEME_PALETTES.plasma).confetti;
    const cx = originX ?? width / 2;
    const cy = originY ?? height * 0.45;
    const actualCount = reducedMotion ? Math.min(28, count) : count;

    for (let i = 0; i < actualCount; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.75;
      const speed = 4 + Math.random() * 10.5;
      const shapes = ["ribbon", "diamond", "spark"];
      particles.push({
        x: cx + (Math.random() - 0.5) * 26,
        y: cy + (Math.random() - 0.5) * 26,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 4 + Math.random() * 6,
        alpha: 1,
        decay: 0.0075 + Math.random() * 0.008,
        gravity: 0.16 + Math.random() * 0.06,
        drag: 0.988,
        color: palette[Math.floor(Math.random() * palette.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22
      });
    }
  }

  function drawAurora(time) {
    const pal = THEME_PALETTES[currentTheme] || THEME_PALETTES.plasma;
    const bands = [
      { color: pal.aurora1, yBase: height * 0.22, amp: 34, freq: 0.0028, speed: 0.0005 },
      { color: pal.aurora2, yBase: height * 0.34, amp: 44, freq: 0.0022, speed: -0.00038 }
    ];

    bands.forEach((b) => {
      ctx.save();
      const grad = ctx.createLinearGradient(0, b.yBase - 90, 0, b.yBase + 110);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(0.5, b.color);
      grad.addColorStop(1, "transparent");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, b.yBase + 110);
      for (let x = 0; x <= width + 40; x += 40) {
        const y =
          b.yBase +
          Math.sin(x * b.freq + time * b.speed) * b.amp +
          Math.cos(x * b.freq * 1.7 - time * b.speed * 1.4) * (b.amp * 0.45);
        ctx.lineTo(x, y - 60);
      }
      ctx.lineTo(width, b.yBase + 130);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  function frame(time) {
    ctx.clearRect(0, 0, width, height);

    // 1. Aurora
    drawAurora(reducedMotion ? 0 : time);

    // 2. Twinkling stars
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = reducedMotion ? 0.6 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase + time * s.speed * 0.06));
      ctx.fillStyle = `rgba(226, 232, 240, ${twinkle.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Rising embers
    for (let i = 0; i < embers.length; i++) {
      const e = embers[i];
      if (!reducedMotion) {
        e.wobble += 0.025;
        e.x += e.vx + Math.sin(e.wobble) * 0.25;
        e.y += e.vy;
        if (e.y < -20) {
          embers[i] = createEmber(false);
          continue;
        }
      }
      const color = e.hue === 36 ? `rgba(251, 191, 36, ${e.alpha})` : `rgba(56, 189, 248, ${e.alpha * 0.9})`;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Active burst particles & cursor sparks
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      if (p.drag) {
        p.vx *= p.drag;
        p.vy *= p.drag;
      }
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0.02 || p.y > height + 40) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === "diamond") {
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.65, 0);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size * 0.65, 0);
        ctx.closePath();
        ctx.fill();
      } else if (p.shape === "ribbon") {
        ctx.fillRect(-p.size * 0.6, -p.size * 0.28, p.size * 1.2, p.size * 0.56);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    rafId = requestAnimationFrame(frame);
  }

  function init(canvasEl) {
    canvas = canvasEl;
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resize();
    window.addEventListener("resize", resize);

    let lastSpark = 0;
    window.addEventListener(
      "pointermove",
      (e) => {
        const now = performance.now();
        if (now - lastSpark > 42) {
          lastSpark = now;
          const color = (THEME_PALETTES[currentTheme] || THEME_PALETTES.nightshadow).spark;
          spawnSpark(e.clientX, e.clientY, color);
        }
      },
      { passive: true }
    );

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(frame);
  }

  function setTheme(theme) {
    if (THEME_PALETTES[theme]) {
      currentTheme = theme;
    }
  }

  return {
    init,
    setTheme,
    burstConfetti,
    spawnSpark
  };
})();
