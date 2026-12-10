// ============================================================
// BELLA & DANIEL — Multi-Season Creative Site + Live Pencil Engine
// ============================================================

const SEASON_CONFIGS = {
  natal: {
    headline: "Histórias feitas à mão,<br />para o seu <em>Natal</em>.",
    lead: "Peças artesanais desenhadas e criadas à mão em Portugal, pensadas para oferecer com alma.",
    caption: "Feito à mão em Portugal • Edição de Natal",
    particleMode: "snow",
    // Graceful golden pencil flourishes in the open sky (never clipped by navbar, never crossing the cottage!)
    strokes: [
      { d: "M 760 220 C 830 165, 920 265, 1020 195 C 1075 158, 1135 178, 1175 162", color: "#b58943", width: 2, duration: 1150 },
      { d: "M 835 155 L 835 193 M 816 174 L 854 174 M 822 161 L 848 187 M 848 161 L 822 187", color: "#b58943", width: 1.7, duration: 540 },
      { d: "M 975 268 L 975 294 M 962 281 L 988 281", color: "#b58943", width: 1.5, duration: 360 }
    ],
    bloomSvg: `
      <circle cx="835" cy="174" r="42" fill="url(#watercolor-glow)" />
    `
  },

  namorados: {
    headline: "Pequenos gestos,<br />desenhados com <em>carinho</em>.",
    lead: "Corações em feltro com laços de cetim e iniciais personalizadas — criados à mão para celebrar quem mais gosta.",
    caption: "Feito à mão em Portugal • Edição Namorados",
    particleMode: "petals",
    // Positioned safely BELOW the navbar (y: 165..360) in the clean open right sky!
    strokes: [
      { d: "M 1030 105 L 1030 185", color: "#b58943", width: 1.8, duration: 320 },
      { d: "M 1030 348 C 1030 348 936 286 936 226 C 936 188 964 168 994 168 C 1012 168 1023 177 1030 190 C 1037 177 1048 168 1066 168 C 1096 168 1124 188 1124 226 C 1124 286 1030 348 1030 348 Z", color: "#1d2c3a", width: 2.3, duration: 1250 },
      { d: "M 1030 330 C 1030 330 950 276 950 228 C 950 198 972 182 996 182 C 1011 182 1023 190 1030 202 C 1037 190 1049 182 1064 182 C 1088 182 1110 198 1110 228 C 1110 276 1030 330 1030 330 Z", color: "#b58943", width: 1.4, dash: "6 5", duration: 850 },
      { d: "M 1030 190 C 1004 170, 980 180, 991 198 C 1000 210, 1019 199, 1030 192", color: "#9c2b3d", width: 2.2, duration: 420 },
      { d: "M 1030 190 C 1056 170, 1080 180, 1069 198 C 1060 210, 1041 199, 1030 192", color: "#9c2b3d", width: 2.2, duration: 420 }
    ],
    bloomSvg: `
      <circle cx="1030" cy="255" r="105" fill="url(#watercolor-glow)" />
      <path d="M 1030 348 C 1030 348 936 286 936 226 C 936 188 964 168 994 168 C 1012 168 1023 177 1030 190 C 1037 177 1048 168 1066 168 C 1096 168 1124 188 1124 226 C 1124 286 1030 348 1030 348 Z" fill="#9c2b3d" opacity="0.16" />
      <circle cx="1030" cy="192" r="5.5" fill="#fffaf2" />
    `
  },

  eventos: {
    headline: "Lembranças botânicas<br />para celebrar <em>juntos</em>.",
    lead: "Coroas naturais, porta-guardanapos e lembranças personalizadas para casamentos, batizados e eventos.",
    caption: "Feito à mão em Portugal • Eventos & Primavera",
    particleMode: "petals",
    strokes: [
      { d: "M 1030 155 A 95 95 0 1 0 1030.1 155 Z", color: "#2c4f3e", width: 2.2, duration: 1000 },
      { d: "M 1030 167 A 83 83 0 1 1 1029.9 167 Z", color: "#b58943", width: 1.3, dash: "5 5", duration: 800 },
      { d: "M 1030 346 C 1004 328, 984 340, 996 356 C 1006 366, 1022 354, 1030 348", color: "#b58943", width: 2.1, duration: 400 },
      { d: "M 1030 346 C 1056 328, 1076 340, 1064 356 C 1054 366, 1038 354, 1030 348", color: "#b58943", width: 2.1, duration: 400 }
    ],
    bloomSvg: `
      <circle cx="1030" cy="250" r="105" fill="url(#watercolor-glow)" />
      <text x="1030" y="262" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="40" fill="#183127">B&amp;D</text>
    `
  },

  atelier: {
    headline: "Do fio dourado<br />à peça feita <em>por medida</em>.",
    lead: "Unimos o rigor do corte artesanal à delicadeza dos pequenos objetos feitos à mão em Portugal.",
    caption: "Feito à mão em Portugal • Atelier Clássico",
    particleMode: "gold",
    strokes: [
      { d: "M 890 295 C 940 200, 1015 320, 1055 225 C 1090 140, 1165 205, 1130 265 C 1105 305, 1060 275, 1082 242", color: "#b58943", width: 2.4, duration: 1200 },
      { d: "M 950 158 L 1105 312", color: "#1d2c3a", width: 2.4, duration: 580 }
    ],
    bloomSvg: `
      <circle cx="1030" cy="240" r="105" fill="url(#watercolor-glow)" />
    `
  }
};

// Collection pieces
const PIECES = [
  {
    id: "estrela",
    title: "Estrela de Natal c/ Pérola",
    cat: "Sazonal",
    tag: "Edição de Natal",
    price: "15 € (Pack 4)",
    desc: "Peça artesanal com floco de neve, pérola central luminosa e contorno suave — feita à mão no nosso atelier.",
    featured: true,
    orderOption: "Pack 4 Estrelas de Natal c/ Pérola (15 €)",
    image: "assets/estrela.jpg"
  },
  {
    id: "coracoes",
    title: "Estrela Bordada c/ Laço de Cetim",
    cat: "Decoração",
    tag: "Assinatura • Edição Especial",
    price: "16 € (Pack 4)",
    desc: "Peças em feltro bordadas a fio dourado com laço em cetim vermelho e raminho de pinheiro — acabamento de atelier.",
    featured: false,
    orderOption: "Pack 4 Corações com Laço (14 €)",
    image: "assets/layer-ornament.png"
  },
  {
    id: "coroa",
    title: "Arranjo Botânico & Pinha",
    cat: "Decoração",
    tag: "Peça de Destaque",
    price: "25 €",
    desc: "Composição natalícia artesanal com azevinho, pinha natural, bagas vermelhas e bola pintada a ouro.",
    featured: false,
    orderOption: "Coroa Botânica de Porta (25 €)",
    image: "assets/layer-holly.png"
  },
  {
    id: "porta-chaves",
    title: "Porta-Chaves Personalizado",
    cat: "Acessórios",
    tag: "Com Iniciais",
    price: "6 €",
    desc: "Pequeno talismã artesanal em feltro com argola dourada, laço e inicial personalizada — ideal para lembranças.",
    featured: false,
    orderOption: "Porta-Chaves Coração c/ Laço (6 €)",
    svg: `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="280" fill="#f1e9dd"/>
      <circle cx="180" cy="66" r="22" fill="none" stroke="#b58943" stroke-width="5"/>
      <line x1="180" y1="88" x2="180" y2="112" stroke="#b58943" stroke-width="3.5"/>
      <path d="M180 218 C180 218 124 180 124 144 C124 122 140 108 158 108 C169 108 176 114 180 121 C184 114 191 108 202 108 C220 108 236 122 236 144 C236 180 180 218 180 218 Z" fill="#181614" stroke="#b58943" stroke-width="2.5" stroke-dasharray="5 4"/>
      <text x="180" y="164" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="#d7b273">B&amp;D</text>
    </svg>`
  },
  {
    id: "alfaiataria",
    title: "Linha de Alfaiataria Por Medida",
    cat: "Futuro",
    tag: "Em Preparação • 2026",
    price: "Sob Consulta",
    desc: "O próximo capítulo do atelier Bella & Daniel: calças clássicas, camisas e peças intemporais cortadas à medida em Portugal.",
    featured: false,
    orderOption: "Encomenda para Evento (20+ unidades)",
    svg: `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="280" fill="#1b1a18"/>
      <rect x="26" y="26" width="308" height="228" fill="none" stroke="#b58943" stroke-width="1" opacity="0.6"/>
      <text x="180" y="132" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="38" fill="#d7b273">Atelier</text>
      <text x="180" y="166" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" letter-spacing="4" fill="#cfc6b9">ALFAIATARIA • EM BREVE</text>
    </svg>`
  }
];

const SWATCHES = {
  crimson: {
    name: "Vermelho Natal & Pérola",
    desc: "Feltro vermelho profundo, laço creme em cetim e pérola central — pensado para Natal, Dia dos Namorados e presentes com emoção.",
    heart: "#8b2626",
    bow: "#e8dcc9",
    dark: false
  },
  forest: {
    name: "Verde Pinheiro & Ouro",
    desc: "Verde pinheiro elegante com fita dourada e apontamentos naturais — ideal para Natal e decoração botânica.",
    heart: "#183127",
    bow: "#b58943",
    dark: false
  },
  linen: {
    name: "Linho Cru & Dourado",
    desc: "Feltro bege natural, laço em cetim dourado e pérola central — intemporal para oferecer em qualquer estação.",
    heart: "#d8c3a5",
    bow: "#b58943",
    dark: false
  },
  noir: {
    name: "Preto Atelier & Ouro",
    desc: "Minimalismo contemporâneo em preto mate com fita dourada — assinatura sofisticada Bella & Daniel.",
    heart: "#2b2926",
    bow: "#d7b273",
    dark: true
  }
};

let currentSeason = "natal";
let activePaletteName = "Vermelho Natal & Pérola";
let sketchRunId = 0;

// ============================================================
// 1. ADVANCED TANGENT-TRACKING PENCIL SKETCH ENGINE
// ============================================================
function runPencilSketch(seasonKey) {
  const cfg = SEASON_CONFIGS[seasonKey] || SEASON_CONFIGS.natal;
  const runId = ++sketchRunId;

  const strokesLayer = document.getElementById("sketch-strokes-layer");
  const bloomLayer = document.getElementById("sketch-bloom-layer");
  const dustLayer = document.getElementById("graphite-dust-layer");
  const pencil = document.getElementById("artisan-pencil");
  const statusEl = document.getElementById("sketch-status");

  strokesLayer.innerHTML = "";
  dustLayer.innerHTML = "";
  bloomLayer.innerHTML = cfg.bloomSvg;
  bloomLayer.classList.remove("bloomed");

  if (statusEl) statusEl.textContent = "● A desenhar traço...";
  pencil.setAttribute("opacity", "1");

  const SVG_NS = "http://www.w3.org/2000/svg";
  const pathNodes = cfg.strokes.map((st) => {
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", st.d);
    p.setAttribute("fill", "none");
    p.setAttribute("stroke", st.color || "#2b2724");
    p.setAttribute("stroke-width", String(st.width || 2));
    p.setAttribute("stroke-linecap", "round");
    p.setAttribute("stroke-linejoin", "round");
    strokesLayer.appendChild(p);
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = `${len}`;
    return { el: p, len, meta: st };
  });

  function spawnDust(x, y) {
    if (Math.random() > 0.35) return;
    const c = document.createElementNS(SVG_NS, "circle");
    c.setAttribute("cx", (x + (Math.random() - 0.5) * 6).toFixed(1));
    c.setAttribute("cy", (y + (Math.random() - 0.5) * 6).toFixed(1));
    c.setAttribute("r", (0.6 + Math.random() * 1.1).toFixed(2));
    c.setAttribute("fill", "#635c53");
    c.setAttribute("opacity", "0.45");
    dustLayer.appendChild(c);
    setTimeout(() => c.remove(), 700);
  }

  function animateStroke(index) {
    if (runId !== sketchRunId) return;
    if (index >= pathNodes.length) {
      // Finished drawing! Lift pencil gently & bloom watercolor!
      pencil.setAttribute("opacity", "0");
      bloomLayer.classList.add("bloomed");
      if (statusEl) statusEl.textContent = "✓ Esboço concluído";
      return;
    }

    const { el, len, meta } = pathNodes[index];
    const duration = meta.duration || 600;
    const start = performance.now();

    function step(now) {
      if (runId !== sketchRunId) return;
      const t = Math.min(1, (now - start) / duration);
      // Smooth easeInOutSine for natural hand cadence
      const eased = -(Math.cos(Math.PI * t) - 1) / 2;
      const drawn = len * eased;

      el.style.strokeDashoffset = `${len - drawn}`;

      const pt = el.getPointAtLength(drawn);
      const ptNext = el.getPointAtLength(Math.min(len, drawn + 2));
      const wobble = Math.sin(now * 0.04) * 1.4;
      const dx = ptNext.x - pt.x;
      const dy = ptNext.y - pt.y;
      const microTilt = Math.max(-8, Math.min(8, Math.atan2(dy, dx) * 4));

      pencil.setAttribute(
        "transform",
        `translate(${pt.x.toFixed(1)}, ${(pt.y + wobble * 0.3).toFixed(1)}) rotate(${microTilt.toFixed(1)})`
      );
      spawnDust(pt.x, pt.y);

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        // Restore decorative dash pattern after drawing if specified
        if (meta.dash) {
          el.style.strokeDasharray = meta.dash;
          el.style.strokeDashoffset = "0";
        }
        setTimeout(() => animateStroke(index + 1), 65);
      }
    }

    requestAnimationFrame(step);
  }

  animateStroke(0);
}

// ============================================================
// 2. SEASONAL THEME SWITCHER (Natal, Namorados, Eventos, Atelier)
// ============================================================
function applySeason(seasonKey) {
  currentSeason = seasonKey;
  const cfg = SEASON_CONFIGS[seasonKey];
  if (!cfg) return;

  document.documentElement.setAttribute("data-season", seasonKey);
  document.querySelectorAll("[data-season-btn]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.seasonBtn === seasonKey);
  });

  const headlineEl = document.getElementById("hero-headline");
  const leadEl = document.getElementById("hero-lead");
  if (headlineEl) headlineEl.innerHTML = cfg.headline;
  if (leadEl) leadEl.textContent = cfg.lead;
}

// ============================================================
// 3. SUBTLE SEASONAL ATMOSPHERE (Snow / Petals / Gold Dust)
// ============================================================
function initAtmosphere() {
  const canvas = document.getElementById("atmosphere-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.3 + Math.random() * 2.4,
    vx: (Math.random() - 0.5) * 0.4,
    vy: 0.35 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    const mode = (SEASON_CONFIGS[currentSeason] || SEASON_CONFIGS.natal).particleMode;

    particles.forEach((p) => {
      p.phase += 0.015;
      p.x += p.vx + Math.sin(p.phase) * 0.35;
      p.y += p.vy;

      if (p.y > h + 10) {
        p.y = -10;
        p.x = Math.random() * w;
      }
      if (p.x > w + 10) p.x = -10;
      if (p.x < -10) p.x = w + 10;

      ctx.beginPath();
      if (mode === "snow") {
        ctx.fillStyle = "rgba(181, 137, 67, 0.24)";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === "petals") {
        ctx.fillStyle = "rgba(156, 43, 61, 0.16)";
        ctx.ellipse(p.x, p.y, p.r * 1.5, p.r * 0.8, p.phase, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "rgba(181, 137, 67, 0.2)";
        ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    requestAnimationFrame(tick);
  }
  tick();
}

// ============================================================
// 4. INTERACTIVE GRAPHITE SKETCH TRAIL ON MOUSE MOVE (HERO)
// ============================================================
function initSketchTrail() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const canvas = document.getElementById("sketch-trail-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const points = [];
  document.addEventListener("mousemove", (e) => {
    if (window.scrollY > window.innerHeight * 0.9) return;
    points.push({ x: e.clientX, y: e.clientY, alpha: 0.45 });
    if (points.length > 28) points.shift();
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      curr.alpha *= 0.94;
      if (curr.alpha < 0.02) continue;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
      ctx.strokeStyle = `rgba(181, 137, 67, ${curr.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.lineCap = "round";
      ctx.stroke();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// ============================================================
// 5. CURSOR, SCROLL, COLLECTION, SWATCHES & DRAWER
// ============================================================
function initCursor() {
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const label = document.getElementById("cursor-label");
  if (!dot || !ring) return;

  let mx = -100, my = -100, rx = -100, ry = -100;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + "px";
    dot.style.top = my + "px";
  });

  function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
    requestAnimationFrame(loop);
  }
  loop();

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("[data-cursor]");
    if (target) {
      ring.classList.add("active");
      label.textContent = target.dataset.cursor;
    } else {
      ring.classList.remove("active");
      label.textContent = "";
    }
  });
}

function initScrollEffects() {
  const path = document.getElementById("golden-thread-path");
  const header = document.getElementById("site-header");
  const parallaxEls = document.querySelectorAll("[data-parallax]");

  let pathLen = 0;
  if (path) {
    pathLen = path.getTotalLength();
    path.style.strokeDasharray = pathLen;
    path.style.strokeDashoffset = pathLen;
  }

  const bttBtn = document.getElementById("btn-back-top");
  const bttRing = document.getElementById("btt-ring");
  const bttCircumference = 2 * Math.PI * 24;
  if (bttRing) {
    bttRing.style.strokeDasharray = `${bttCircumference}`;
    bttRing.style.strokeDashoffset = `${bttCircumference}`;
  }
  if (bttBtn) {
    bttBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function onScroll() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (path) path.style.strokeDashoffset = pathLen * (1 - progress);
    if (header) header.classList.toggle("scrolled", scrollY > 30);
    if (bttBtn) bttBtn.classList.toggle("visible", scrollY > 320);
    if (bttRing) bttRing.style.strokeDashoffset = `${bttCircumference * (1 - progress)}`;
    parallaxEls.forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0;
      el.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -48px 0px" }
  );

  // Subtle living parallax on hero layers while scrolling down
  const heroOrnament = document.getElementById("layer-ornament");
  const heroHolly = document.getElementById("layer-holly");
  const heroCopy = document.querySelector(".hero-copy");
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (y < 950) {
        if (heroOrnament) heroOrnament.style.transform = `translateY(${(y * 0.14).toFixed(1)}px)`;
        if (heroHolly) heroHolly.style.transform = `translateY(${(y * -0.07).toFixed(1)}px)`;
        if (heroCopy) {
          heroCopy.style.transform = `translateY(${(y * 0.12).toFixed(1)}px)`;
          heroCopy.style.opacity = `${Math.max(0.15, 1 - y / 620).toFixed(3)}`;
        }
      }
    },
    { passive: true }
  );

  function registerStaggerGroup(selector, variant, stepMs) {
    document.querySelectorAll(selector).forEach((el, idx) => {
      if (el.dataset.scrollBound) return;
      el.dataset.scrollBound = "1";
      el.classList.add("reveal", variant);
      el.style.setProperty("--reveal-delay", `${Math.min(idx * stepMs, 420)}ms`);
      obs.observe(el);
    });
  }

  window.observeScrollReveals = function observeScrollReveals() {
    document.querySelectorAll(".reveal").forEach((el) => {
      if (!el.dataset.scrollBound) {
        el.dataset.scrollBound = "1";
        obs.observe(el);
      }
    });

    // Choreographed progressive reveals as the visitor scrolls down
    registerStaggerGroup(".band-side-intro", "reveal-left", 0);
    registerStaggerGroup(".arch-card", "reveal-up-scale", 110);
    registerStaggerGroup(".feat-card", "reveal-up-scale", 95);
    registerStaggerGroup(".cust-group, .studio-step-card, .studio-upgrade-card", "reveal-up", 75);
    registerStaggerGroup(".stage-card", "reveal-right", 140);
    registerStaggerGroup(".process-card", "reveal-up-scale", 140);
    registerStaggerGroup(".events-banner", "reveal-zoom", 0);
    registerStaggerGroup(".site-footer .footer-inner", "reveal-up", 0);
  };

  window.observeScrollReveals();
}

const savedFavs = new Set();
let activePieces = [...PIECES];
let showAllPieces = false;
let currentCatFilter = "all";

function fallbackImageForCat(cat, idx) {
  const c = String(cat || "").toLowerCase();
  if (c.includes("sazonal") || c.includes("festiv")) return "assets/layer-holly.png";
  if (c.includes("decor")) return idx % 2 === 0 ? "assets/estrela.jpg" : "assets/layer-ornament.png";
  return "assets/logo.jpg";
}

function renderCollection(filter = "all", expandAll = showAllPieces) {
  const grid = document.getElementById("editorial-grid");
  if (!grid) return;
  currentCatFilter = filter;

  const filtered = activePieces.filter((p) => {
    if (filter === "all") return true;
    if (filter === "Casa & Acessórios") {
      return p.cat === "Acessórios" || p.cat === "Casa & Têxtil" || p.cat === "Casa & Acessórios";
    }
    return p.cat === filter;
  });

  const items = expandAll ? filtered : filtered.slice(0, 4);
  if (!items.length) {
    grid.innerHTML = `<p class="muted" style="grid-column:1/-1;padding:20px 0;">Ainda não existem peças nesta categoria.</p>`;
    return;
  }

  grid.innerHTML = items
    .map((p) => {
      const isPadded = p.image && p.image.endsWith(".png");
      const isFav = savedFavs.has(p.id);
      return `
        <article class="feat-card" data-order-piece="${p.orderOption}">
          <div class="feat-media ${isPadded ? "feat-padded" : ""}">
            ${p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />` : p.svg}
            <button type="button" class="feat-fav ${isFav ? "saved" : ""}" data-fav-id="${p.id}" aria-label="Guardar favorito">
              ${isFav ? "♥" : "♡"}
            </button>
          </div>
          <div class="feat-title">${p.title}</div>
          <div class="feat-bottom-row">
            <div class="feat-price">${p.price}</div>
            <button type="button" class="feat-add-btn" data-quick-add-id="${p.id}">+ Adicionar</button>
          </div>
        </article>`;
    })
    .join("");
  if (window.observeScrollReveals) window.observeScrollReveals();
}

async function loadPublicCatalog() {
  try {
    const res = await fetch(`${PUBLIC_SUPABASE_URL}/rest/v1/rpc/get_public_catalog`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: PUBLIC_SUPABASE_KEY,
        Authorization: `Bearer ${PUBLIC_SUPABASE_KEY}`
      },
      body: "{}"
    });
    if (!res.ok) return;
    const rows = await res.json();
    if (!Array.isArray(rows) || !rows.length) return;

    activePieces = rows.map((r, idx) => {
      const numPrice = Number(r.price) || 0;
      const priceLabel = formatEur(numPrice);
      const orderOpt = `${r.name} (${priceLabel})`;
      QUICK_PRICES[orderOpt] = numPrice;
      return {
        id: r.id,
        title: r.name,
        cat: r.cat || "Decoração",
        priceNum: numPrice,
        price: priceLabel,
        image: r.image && r.image.trim() ? r.image.trim() : fallbackImageForCat(r.cat, idx),
        hasRealPhoto: Boolean(r.image && r.image.trim()),
        materials: r.materials || "",
        orderOption: orderOpt
      };
    });

    // Update Arch collection card thumbnails dynamically when real Backoffice photos exist
    document.querySelectorAll("#arch-grid .arch-card").forEach((card) => {
      const pick = card.dataset.catPick;
      const match = activePieces.find((p) => {
        if (!p.hasRealPhoto) return false;
        if (pick === "all") return true;
        if (pick === "Casa & Acessórios") return p.cat === "Acessórios" || p.cat === "Casa & Têxtil";
        return p.cat === pick;
      });
      if (match) {
        const img = card.querySelector("img");
        const media = card.querySelector(".arch-media");
        if (img) img.src = match.image;
        if (media) media.classList.remove("arch-padded");
      }
    });

    // Sync Quick Order dropdown with live Backoffice products
    const prodSelect = document.getElementById("ord-product");
    if (prodSelect) {
      const optionsHtml = activePieces
        .map((p) => `<option value="${p.orderOption.replace(/"/g, "&quot;")}">${p.title} — ${p.price}</option>`)
        .join("");
      prodSelect.innerHTML =
        optionsHtml + `<option value="Encomenda para Evento (20+ unidades)">Encomenda para Evento (20+ unidades)</option>`;
      prodSelect.dispatchEvent(new Event("change"));
    }

    renderCollection(currentCatFilter, showAllPieces);
  } catch {
    // Keep static fallback gracefully if offline
  }
}

// ============================================================
// ADVANCED INTERACTIVE PRODUCT CUSTOMIZER STUDIO + SMART BAG
// ============================================================
const BAG_STORAGE_KEY = "bd_atelier_bag_v1";
const PUBLIC_SUPABASE_URL = "https://trqrqpclbxtnjzpljpay.supabase.co";
const PUBLIC_SUPABASE_KEY = "sb_publishable_wQ8_L_BFNSx2knpkDC8lBA_bv8XfVr7";

let publicStoreSettings = {
  whatsapp_phone: "",
  mbway_phone: "",
  mbway_enabled: true,
  ifthenpay_enabled: false,
  shipping_note: "Envio CTT Registado para todo o país (3–5 dias úteis)"
};

function buildWhatsAppUrl(message) {
  const digits = String(publicStoreSettings.whatsapp_phone || "").replace(/\D+/g, "");
  const phone = digits.length === 9 ? "351" + digits : digits;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

async function loadPublicStoreSettings() {
  try {
    const res = await fetch(`${PUBLIC_SUPABASE_URL}/rest/v1/store_settings?id=eq.1&select=*`, {
      headers: {
        apikey: PUBLIC_SUPABASE_KEY,
        Authorization: `Bearer ${PUBLIC_SUPABASE_KEY}`
      }
    });
    if (!res.ok) return;
    const rows = await res.json();
    if (Array.isArray(rows) && rows[0]) {
      publicStoreSettings = { ...publicStoreSettings, ...rows[0] };
      const mbwayToggleBtn = document.getElementById("btn-toggle-mbway");
      if (mbwayToggleBtn) {
        mbwayToggleBtn.style.display = publicStoreSettings.mbway_enabled === false ? "none" : "";
      }
      const shipEl = document.getElementById("mbway-shipping-note");
      if (shipEl && publicStoreSettings.shipping_note) {
        shipEl.textContent = publicStoreSettings.shipping_note;
      }

      // Apply live seasonal theme & optional custom hero text from Backoffice!
      const targetSeason = publicStoreSettings.active_season || "natal";
      if (targetSeason !== currentSeason && SEASON_CONFIGS[targetSeason]) {
        applySeason(targetSeason);
        if (document.getElementById("pencil-svg")) {
          playLayeredEntrance(targetSeason);
        }
      }
      const headlineEl = document.getElementById("hero-headline");
      const leadEl = document.getElementById("hero-lead");
      const ctaEl = document.querySelector(".hero-actions .btn-hero-dark");
      if (headlineEl && publicStoreSettings.hero_title) {
        headlineEl.textContent = publicStoreSettings.hero_title;
      }
      if (leadEl && publicStoreSettings.hero_subtitle) {
        leadEl.textContent = publicStoreSettings.hero_subtitle;
      }
      if (ctaEl && publicStoreSettings.hero_cta_text) {
        ctaEl.textContent = publicStoreSettings.hero_cta_text;
      }

      // Apply custom Hero background image from Backoffice (overrides seasonal backdrop)
      const heroBgImg = document.querySelector(".hero-bg-img");
      const layerBg = document.getElementById("layer-bg");
      if (heroBgImg && publicStoreSettings.hero_image_url) {
        heroBgImg.src = publicStoreSettings.hero_image_url;
        if (layerBg) layerBg.classList.add("custom-hero-bg");
      }

      // Apply dynamic Customizer Studio configuration from Backoffice
      if (publicStoreSettings.customizer_config) {
        applyDynamicCustomizerConfig(publicStoreSettings.customizer_config);
      }

      renderFooterSocials();
    }
  } catch {
    renderFooterSocials();
  }
}

function normalizeSocialUrl(raw, baseUrl) {
  const v = String(raw || "").trim();
  if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;
  const handle = v.replace(/^@+/, "");
  return `${baseUrl}${handle}`;
}

function renderFooterSocials() {
  const wrap = document.getElementById("footer-socials");
  if (!wrap) return;

  const igUrl = normalizeSocialUrl(publicStoreSettings.instagram_url, "https://instagram.com/");
  const ttUrl = normalizeSocialUrl(publicStoreSettings.tiktok_url, "https://www.tiktok.com/@");
  const fbUrl = normalizeSocialUrl(publicStoreSettings.facebook_url, "https://facebook.com/");
  const waUrl = publicStoreSettings.whatsapp_phone
    ? buildWhatsAppUrl("Olá Bella & Daniel! Gostaria de saber mais sobre as vossas peças artesanais.")
    : "";

  const links = [];
  if (igUrl) {
    links.push(`
      <a class="social-pill" href="${igUrl}" target="_blank" rel="noopener noreferrer" aria-label="Instagram Bella & Daniel">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
        <span>Instagram</span>
      </a>`);
  }
  if (ttUrl) {
    links.push(`
      <a class="social-pill" href="${ttUrl}" target="_blank" rel="noopener noreferrer" aria-label="TikTok Bella & Daniel">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
        <span>TikTok</span>
      </a>`);
  }
  if (fbUrl) {
    links.push(`
      <a class="social-pill" href="${fbUrl}" target="_blank" rel="noopener noreferrer" aria-label="Facebook Bella & Daniel">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
        <span>Facebook</span>
      </a>`);
  }
  if (waUrl) {
    links.push(`
      <a class="social-pill" href="${waUrl}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Bella & Daniel">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span>WhatsApp</span>
      </a>`);
  }

  wrap.innerHTML = links.join("");
}

function formatEur(val) {
  return new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" }).format(val || 0);
}

function loadOrderBag() {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

let orderBag = loadOrderBag();

function saveOrderBag() {
  try {
    localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(orderBag));
  } catch {
    // ignore storage quota errors
  }
  updateHeaderBagBadge();
  renderBagDrawer();
}

function updateHeaderBagBadge() {
  const btn = document.getElementById("btn-header-order");
  if (!btn) return;
  const count = orderBag.length;
  btn.innerHTML = count > 0 ? `Encomendar <span class="order-badge">${count}</span>` : "Encomendar";
}

function addToOrderBag(item) {
  orderBag.push({ id: Date.now() + Math.random(), ...item });
  saveOrderBag();
}

function removeFromOrderBag(idx) {
  orderBag.splice(idx, 1);
  saveOrderBag();
}

const customState = {
  shape: "heart",
  visual: "heart",
  shapeLabel: "Coração c/ Laço",
  baseHex: "#8b2626",
  baseName: "Vermelho Natal",
  pattern: "solid",
  patternName: "Liso Clássico",
  stitchHex: "#d4a853",
  stitchName: "Ponto Dourado",
  ribbonHex: "#e8dcc9",
  ribbonName: "Creme Pérola",
  finish: "pearl",
  finishLabel: "Pérola Natural",
  names: [],
  activeNameIdx: 0,
  qty: 4,
  giftbox: true,
  note: ""
};

const SHAPE_BASE_PRICES = {
  heart: 3.5,
  star: 3.75,
  keychain: 5.5,
  wreath: 22,
  stocking: 12
};

let dynamicNameFee = 1.5;
let dynamicGiftboxFee = 2.5;

function applyDynamicCustomizerConfig(cfg) {
  if (!cfg || typeof cfg !== "object") return;
  if (typeof cfg.nameFee === "number") dynamicNameFee = cfg.nameFee;
  if (typeof cfg.giftboxFee === "number") dynamicGiftboxFee = cfg.giftboxFee;

  if (Array.isArray(cfg.shapes) && cfg.shapes.length) {
    const enabledShapes = cfg.shapes.filter((s) => s.enabled !== false);
    const shapeGroup = document.getElementById("cust-shape-group");
    if (enabledShapes.length) {
      enabledShapes.forEach((s) => {
        SHAPE_BASE_PRICES[s.id] = Number(s.price) || 0;
      });
      if (shapeGroup) {
        shapeGroup.innerHTML = enabledShapes
          .map(
            (s, i) =>
              `<button type="button" class="cpill ${i === 0 ? "active" : ""}" data-cust-shape="${s.id}" data-cust-visual="${s.visual || s.id}">${s.label}</button>`
          )
          .join("");
      }
      customState.shape = enabledShapes[0].id;
      customState.visual = enabledShapes[0].visual || enabledShapes[0].id;
      customState.shapeLabel = enabledShapes[0].label;
    }
  }

  if (Array.isArray(cfg.baseColors) && cfg.baseColors.length) {
    const baseGroup = document.getElementById("cust-base-group");
    if (baseGroup) {
      baseGroup.innerHTML = cfg.baseColors
        .map(
          (c, i) =>
            `<button type="button" class="cdot ${i === 0 ? "active" : ""}" data-base-hex="${c.hex}" data-base-name="${c.name}" style="background:${c.hex};" title="${c.name}"></button>`
        )
        .join("");
      customState.baseHex = cfg.baseColors[0].hex;
      customState.baseName = cfg.baseColors[0].name;
      const lbl = document.getElementById("lbl-base-color");
      if (lbl) lbl.textContent = customState.baseName;
    }
  }

  if (Array.isArray(cfg.ribbonColors) && cfg.ribbonColors.length) {
    const ribGroup = document.getElementById("cust-ribbon-group");
    if (ribGroup) {
      ribGroup.innerHTML = cfg.ribbonColors
        .map(
          (c, i) =>
            `<button type="button" class="cdot ${i === 0 ? "active" : ""}" data-ribbon-hex="${c.hex}" data-ribbon-name="${c.name}" style="background:${c.hex};" title="${c.name}"></button>`
        )
        .join("");
      customState.ribbonHex = cfg.ribbonColors[0].hex;
      customState.ribbonName = cfg.ribbonColors[0].name;
      const lbl = document.getElementById("lbl-ribbon-color");
      if (lbl) lbl.textContent = customState.ribbonName;
    }
  }

  if (Array.isArray(cfg.finishes) && cfg.finishes.length) {
    const enabledFin = cfg.finishes.filter((f) => f.enabled !== false);
    const finGroup = document.getElementById("cust-finish-group");
    if (finGroup && enabledFin.length) {
      finGroup.innerHTML = enabledFin
        .map(
          (f, i) =>
            `<button type="button" class="cpill ${i === 0 ? "active" : ""}" data-cust-finish="${f.id}">${f.label}</button>`
        )
        .join("");
      customState.finish = enabledFin[0].id;
      customState.finishLabel = enabledFin[0].label;
    }
  }

  renderCustomizer();
}

function calculateCustomPrice() {
  const { shape, qty, names, giftbox } = customState;
  const baseUnit = SHAPE_BASE_PRICES[shape] ?? 4;
  const personalizedCount = Math.min(qty, names.length);
  let subtotal = baseUnit * qty + personalizedCount * dynamicNameFee;
  let discountNote = "";
  if (qty >= 40) {
    subtotal *= 0.8;
    discountNote = "Desconto evento −20%";
  } else if (qty >= 20) {
    subtotal *= 0.85;
    discountNote = "Desconto evento −15%";
  } else if (qty >= 10) {
    subtotal *= 0.9;
    discountNote = "Desconto pack −10%";
  }
  const boxExtra = giftbox ? dynamicGiftboxFee : 0;
  return { total: subtotal + boxExtra, discountNote };
}

function renderNameChips() {
  const wrap = document.getElementById("name-chips");
  const counter = document.getElementById("names-counter");
  const hint = document.getElementById("names-hint");
  if (!wrap) return;

  if (counter) counter.textContent = `${customState.names.length} / ${customState.qty} peças`;
  if (!customState.names.length) {
    wrap.innerHTML = "";
    if (hint) hint.textContent = "Opcional: adicione 1 nome por cada peça que quiser personalizar.";
    return;
  }

  if (hint) hint.textContent = "Clique num nome para o pré-visualizar ao vivo na peça.";
  wrap.innerHTML = customState.names
    .map(
      (n, idx) => `
      <span class="name-chip ${idx === customState.activeNameIdx ? "active" : ""}" data-preview-name="${idx}">
        <span>${n.replace(/[<>&"]/g, "")}</span>
        <button type="button" data-remove-name="${idx}" aria-label="Remover ${n.replace(/[<>&"]/g, "")}">✕</button>
      </span>`
    )
    .join("");
}

function buildPatternDefs(pattern, isLightBase) {
  const ink = isLightBase ? "rgba(24,22,20,0.14)" : "rgba(255,250,242,0.22)";
  const accent = isLightBase ? "rgba(139,38,38,0.18)" : "rgba(212,168,83,0.28)";
  if (pattern === "tartan") {
    return `
      <pattern id="fabric-pattern" width="28" height="28" patternUnits="userSpaceOnUse">
        <rect width="28" height="6" y="4" fill="${ink}" />
        <rect width="6" height="28" x="4" fill="${ink}" />
        <line x1="0" y1="20" x2="28" y2="20" stroke="${accent}" stroke-width="1.5" />
        <line x1="20" y1="0" x2="20" y2="28" stroke="${accent}" stroke-width="1.5" />
      </pattern>`;
  }
  if (pattern === "stripes") {
    return `
      <pattern id="fabric-pattern" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
        <line x1="0" y1="0" x2="0" y2="14" stroke="${ink}" stroke-width="3.2" />
        <line x1="7" y1="0" x2="7" y2="14" stroke="${accent}" stroke-width="1" />
      </pattern>`;
  }
  if (pattern === "stars") {
    return `
      <pattern id="fabric-pattern" width="26" height="26" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="7" r="1.4" fill="${accent}" />
        <path d="M19 14 L20.2 17 L23 18 L20.2 19 L19 22 L17.8 19 L15 18 L17.8 17 Z" fill="${ink}" />
      </pattern>`;
  }
  if (pattern === "botanical") {
    return `
      <pattern id="fabric-pattern" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M6 22 Q12 12 20 8 M12 15 Q9 10 13 7 M14 14 Q19 14 21 18" fill="none" stroke="${ink}" stroke-width="1.4" stroke-linecap="round" />
        <circle cx="23" cy="23" r="1.6" fill="${accent}" />
      </pattern>`;
  }
  return "";
}

function renderCustomizer() {
  const svg = document.getElementById("customizer-svg");
  if (!svg) return;

  const { baseHex, pattern, stitchHex, ribbonHex, finish, names, activeNameIdx, qty, giftbox } = customState;
  const shape = customState.visual || customState.shape;
  const isLightBase = baseHex === "#f3eee6" || baseHex === "#d8c3a5" || baseHex === "#efe4d2";
  const hasStitch = stitchHex !== "none";
  const stitchStroke = hasStitch ? stitchHex : "transparent";
  const textFill = isLightBase ? "#1d2c3a" : "#fffaf2";
  const activeRaw = names.length ? names[Math.min(activeNameIdx, names.length - 1)] : "";
  const safeText = activeRaw.replace(/[<>&"]/g, "").slice(0, 16);
  const patternDef = buildPatternDefs(pattern, isLightBase);
  const hasPattern = pattern !== "solid";

  const defs = `
    <defs>
      <filter id="piece-shadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#181614" flood-opacity="0.18"/>
      </filter>
      <radialGradient id="felt-sheen" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0.14"/>
      </radialGradient>
      ${patternDef}
    </defs>
  `;

  let shapeSvg = "";
  if (shape === "heart") {
    const heartPath = "M140 242 C140 242 44 180 44 114 C44 76 72 52 104 52 C123 52 134 62 140 74 C146 62 157 52 176 52 C208 52 236 76 236 114 C236 180 140 242 140 242 Z";
    shapeSvg = `
      <line x1="140" y1="6" x2="140" y2="70" stroke="#b58943" stroke-width="2" />
      <g filter="url(#piece-shadow)">
        <path d="${heartPath}" fill="${baseHex}" />
        ${hasPattern ? `<path d="${heartPath}" fill="url(#fabric-pattern)" />` : ""}
        <path d="${heartPath}" fill="url(#felt-sheen)" />
        <path d="M140 230 C140 230 55 174 55 116 C55 85 78 64 106 64 C122 64 134 73 140 84 C146 73 158 64 174 64 C202 64 225 85 225 116 C225 174 140 230 140 230 Z" fill="none" stroke="${stitchStroke}" stroke-width="2.4" stroke-dasharray="6 5" ${hasStitch ? "" : 'opacity="0"'} />
        <path d="M138 78 C126 100, 118 118, 114 134" stroke="${ribbonHex}" stroke-width="7" stroke-linecap="round" fill="none" opacity="0.94" />
        <path d="M142 78 C154 100, 162 118, 166 134" stroke="${ribbonHex}" stroke-width="7" stroke-linecap="round" fill="none" opacity="0.94" />
        <path d="M140 76 C112 54, 82 64, 94 84 C104 98, 128 86, 140 79 Z" fill="${ribbonHex}" />
        <path d="M140 76 C168 54, 198 64, 186 84 C176 98, 152 86, 140 79 Z" fill="${ribbonHex}" />
      </g>
    `;
  } else if (shape === "star") {
    const starPts = "140,42 169,114 246,118 186,166 208,242 140,198 72,242 94,166 34,118 111,114";
    shapeSvg = `
      <line x1="140" y1="4" x2="140" y2="50" stroke="#b58943" stroke-width="2" />
      <g filter="url(#piece-shadow)">
        <polygon points="${starPts}" fill="${baseHex}" />
        ${hasPattern ? `<polygon points="${starPts}" fill="url(#fabric-pattern)" />` : ""}
        <polygon points="${starPts}" fill="url(#felt-sheen)" />
        <polygon points="140,58 163,118 228,121 178,162 196,224 140,187 84,224 102,162 52,121 117,118" fill="none" stroke="${stitchStroke}" stroke-width="2.4" stroke-dasharray="6 5" ${hasStitch ? "" : 'opacity="0"'} />
        <path d="M140 50 C115 32, 90 42, 102 58 C110 70, 128 60, 140 54 Z" fill="${ribbonHex}" />
        <path d="M140 50 C165 32, 190 42, 178 58 C170 70, 152 60, 140 54 Z" fill="${ribbonHex}" />
      </g>
    `;
  } else if (shape === "keychain") {
    const keyPath = "M140 242 C140 242 66 194 66 144 C66 114 88 94 112 94 C127 94 135 102 140 112 C145 102 153 94 168 94 C192 94 214 114 214 144 C214 194 140 242 140 242 Z";
    shapeSvg = `
      <g filter="url(#piece-shadow)">
        <circle cx="140" cy="38" r="22" fill="none" stroke="#c79b4b" stroke-width="5.5" />
        <line x1="140" y1="60" x2="140" y2="88" stroke="#c79b4b" stroke-width="4.5" />
        <path d="${keyPath}" fill="${baseHex}" />
        ${hasPattern ? `<path d="${keyPath}" fill="url(#fabric-pattern)" />` : ""}
        <path d="${keyPath}" fill="url(#felt-sheen)" />
        <path d="M140 230 C140 230 76 188 76 145 C76 121 94 104 114 104 C126 104 135 111 140 120 C145 111 154 104 166 104 C186 104 204 121 204 145 C204 188 140 230 140 230 Z" fill="none" stroke="${stitchStroke}" stroke-width="2.2" stroke-dasharray="5 4" ${hasStitch ? "" : 'opacity="0"'} />
        <path d="M140 104 C120 88, 100 96, 109 111 C116 121, 131 112, 140 107 Z" fill="${ribbonHex}" />
        <path d="M140 104 C160 88, 180 96, 171 111 C164 121, 149 112, 140 107 Z" fill="${ribbonHex}" />
      </g>
    `;
  } else if (shape === "stocking") {
    const sockPath = "M104 72 L182 72 L182 178 C182 214 156 238 114 238 C80 238 66 218 68 194 C70 174 88 164 104 160 Z";
    shapeSvg = `
      <path d="M174 52 C192 42, 198 60, 182 72" fill="none" stroke="#b58943" stroke-width="3.2" stroke-linecap="round" />
      <g filter="url(#piece-shadow)">
        <path d="${sockPath}" fill="${baseHex}" />
        ${hasPattern ? `<path d="${sockPath}" fill="url(#fabric-pattern)" />` : ""}
        <path d="${sockPath}" fill="url(#felt-sheen)" />
        <path d="M112 84 L174 84 L174 178 C174 208 152 228 115 228 C88 228 77 212 79 194 C81 178 96 170 112 167 Z" fill="none" stroke="${stitchStroke}" stroke-width="2.2" stroke-dasharray="5 4" ${hasStitch ? "" : 'opacity="0"'} />
        <!-- Soft cream cuff -->
        <rect x="96" y="54" width="94" height="36" rx="10" fill="#f5ede1" stroke="${stitchStroke}" stroke-width="1.6" />
        <!-- Satin bow on cuff -->
        <path d="M168 92 C152 76, 134 84, 142 96 C149 105, 161 98, 168 94 Z" fill="${ribbonHex}" />
        <path d="M168 92 C184 76, 202 84, 194 96 C187 105, 175 98, 168 94 Z" fill="${ribbonHex}" />
      </g>
    `;
  } else {
    shapeSvg = `
      <g filter="url(#piece-shadow)">
        <circle cx="140" cy="140" r="88" fill="none" stroke="${baseHex}" stroke-width="20" opacity="0.88" />
        <circle cx="140" cy="140" r="88" fill="none" stroke="${hasStitch ? stitchStroke : "#183127"}" stroke-width="4" stroke-dasharray="10 7" opacity="0.72" />
        <image href="assets/layer-holly.png" x="12" y="10" width="132" height="118" transform="rotate(-24 78 69)" />
        <image href="assets/layer-holly.png" x="136" y="10" width="132" height="118" transform="rotate(62 202 69)" />
        <image href="assets/layer-holly.png" x="136" y="142" width="132" height="118" transform="rotate(155 202 201)" />
        <image href="assets/layer-holly.png" x="12" y="142" width="132" height="118" transform="rotate(-118 78 201)" />
        ${safeText ? `<rect x="74" y="122" width="132" height="36" rx="18" fill="#faf4e4" stroke="#b58943" stroke-width="1.6" />` : ""}
        <path d="M138 226 C126 248, 118 262, 114 274" stroke="${ribbonHex}" stroke-width="8" stroke-linecap="round" fill="none" />
        <path d="M142 226 C154 248, 162 262, 166 274" stroke="${ribbonHex}" stroke-width="8" stroke-linecap="round" fill="none" />
        <path d="M140 222 C108 198, 78 210, 92 230 C102 244, 126 232, 140 225 Z" fill="${ribbonHex}" />
        <path d="M140 222 C172 198, 202 210, 188 230 C178 244, 154 232, 140 225 Z" fill="${ribbonHex}" />
      </g>
    `;
  }

  // Live Appliqué / Center Detail
  const bowX = shape === "stocking" ? 168 : 140;
  const bowY = shape === "wreath" ? 224 : shape === "star" ? 53 : shape === "keychain" ? 106 : shape === "stocking" ? 94 : 78;
  let finishSvg = "";
  if (finish === "pearl") {
    finishSvg = `<circle cx="${bowX}" cy="${bowY}" r="7.5" fill="#fffaf2" stroke="#b58943" stroke-width="2" />`;
  } else if (finish === "wood") {
    finishSvg = `
      <g transform="translate(${bowX}, ${bowY})">
        <circle cx="0" cy="0" r="9.5" fill="#cfa678" stroke="#8a6239" stroke-width="1.6" />
        <circle cx="-2.8" cy="-2.2" r="1.2" fill="#6f4c2a" />
        <circle cx="2.8" cy="-2.2" r="1.2" fill="#6f4c2a" />
        <circle cx="-2.8" cy="2.6" r="1.2" fill="#6f4c2a" />
        <circle cx="2.8" cy="2.6" r="1.2" fill="#6f4c2a" />
      </g>`;
  } else if (finish === "bell") {
    finishSvg = `
      <g transform="translate(${bowX}, ${bowY + 4})">
        <circle cx="0" cy="4" r="8.5" fill="#d4a853" stroke="#8c6825" stroke-width="1.4" />
        <path d="M-5 5 L5 5" stroke="#6f4c12" stroke-width="1.4" stroke-linecap="round" />
        <circle cx="0" cy="5" r="2.2" fill="#6f4c12" />
      </g>`;
  } else if (finish === "holly") {
    finishSvg = `
      <g transform="translate(${bowX}, ${bowY})">
        <path d="M0 0 C-10 -8, -18 -2, -16 6 C-10 4, -5 6, 0 0 Z" fill="#1f4a38" />
        <path d="M0 0 C10 -8, 18 -2, 16 6 C10 4, 5 6, 0 0 Z" fill="#275c46" />
        <circle cx="-3" cy="2" r="3" fill="#a82020" />
        <circle cx="3" cy="2" r="3" fill="#a82020" />
        <circle cx="0" cy="-2" r="3" fill="#c22929" />
      </g>`;
  } else if (finish === "goldstar") {
    finishSvg = `
      <g transform="translate(${bowX}, ${bowY})">
        <polygon points="0,-11 3,-3 11,-3 5,2 7,10 0,5 -7,10 -5,2 -11,-3 -3,-3" fill="#e0b865" stroke="#9b7328" stroke-width="1.1" />
      </g>`;
  }

  const textX = shape === "stocking" ? 143 : 140;
  const textY = shape === "wreath" ? 146 : shape === "keychain" ? 174 : shape === "stocking" ? 78 : 160;
  const textColor = shape === "wreath" || shape === "stocking" ? "#1d2c3a" : textFill;
  const textSvg = safeText
    ? `<text x="${textX}" y="${textY}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="${shape === "stocking" ? 18 : 22}" font-weight="600" fill="${textColor}">${safeText}</text>`
    : "";

  svg.innerHTML = defs + shapeSvg + finishSvg + textSvg;

  const { total, discountNote } = calculateCustomPrice();

  const titleEl = document.getElementById("stage-title");
  const sumEl = document.getElementById("stage-summary-line");
  const priceEl = document.getElementById("cust-total-price");
  const unitEl = document.getElementById("cust-unit-note");
  const specsEl = document.getElementById("stage-spec-pills");

  if (titleEl) titleEl.textContent = `${customState.shapeLabel} • ${qty === 1 ? "1 un" : `${qty} un`}`;
  if (sumEl) {
    sumEl.textContent = `${customState.baseName} • ${customState.patternName} • ${customState.stitchName} • Laço ${customState.ribbonName}`;
  }
  if (specsEl) {
    specsEl.innerHTML = [
      customState.baseName,
      customState.patternName,
      customState.stitchName,
      `Laço ${customState.ribbonName}`,
      customState.finishLabel
    ]
      .map((s) => `<span>${s}</span>`)
      .join("");
  }
  if (priceEl) priceEl.textContent = formatEur(total);
  if (unitEl) {
    unitEl.textContent = [discountNote, giftbox ? "Inclui Caixa de Presente B&D" : "Inclui Saco de Atelier"]
      .filter(Boolean)
      .join(" • ");
  }

  renderNameChips();
}

function buildCustomBagItem() {
  const { total } = calculateCustomPrice();
  return {
    title: customState.shapeLabel,
    qty: customState.qty,
    baseName: customState.baseName,
    baseHex: customState.baseHex,
    patternName: customState.patternName,
    stitchName: customState.stitchName,
    ribbonName: customState.ribbonName,
    finishLabel: customState.finishLabel,
    names: [...customState.names],
    giftbox: customState.giftbox,
    note: customState.note,
    total
  };
}

function initSwatches() {
  document.addEventListener("click", (e) => {
    const shapeBtn = e.target.closest("[data-cust-shape]");
    if (shapeBtn) {
      customState.shape = shapeBtn.dataset.custShape;
      customState.visual = shapeBtn.dataset.custVisual || shapeBtn.dataset.custShape;
      customState.shapeLabel = shapeBtn.textContent.trim();
      document.querySelectorAll("[data-cust-shape]").forEach((b) => b.classList.toggle("active", b === shapeBtn));
      renderCustomizer();
      return;
    }

    const baseBtn = e.target.closest("[data-base-hex]");
    if (baseBtn) {
      customState.baseHex = baseBtn.dataset.baseHex;
      customState.baseName = baseBtn.dataset.baseName;
      const lbl = document.getElementById("lbl-base-color");
      if (lbl) lbl.textContent = customState.baseName;
      document.querySelectorAll("[data-base-hex]").forEach((b) => b.classList.toggle("active", b === baseBtn));
      renderCustomizer();
      return;
    }

    const patBtn = e.target.closest("[data-cust-pattern]");
    if (patBtn) {
      customState.pattern = patBtn.dataset.custPattern;
      customState.patternName = patBtn.textContent.trim();
      document.querySelectorAll("[data-cust-pattern]").forEach((b) => b.classList.toggle("active", b === patBtn));
      renderCustomizer();
      return;
    }

    const stBtn = e.target.closest("[data-stitch-hex]");
    if (stBtn) {
      customState.stitchHex = stBtn.dataset.stitchHex;
      customState.stitchName = stBtn.dataset.stitchName;
      const lbl = document.getElementById("lbl-stitch-color");
      if (lbl) lbl.textContent = customState.stitchName;
      document.querySelectorAll("[data-stitch-hex]").forEach((b) => b.classList.toggle("active", b === stBtn));
      renderCustomizer();
      return;
    }

    const ribBtn = e.target.closest("[data-ribbon-hex]");
    if (ribBtn) {
      customState.ribbonHex = ribBtn.dataset.ribbonHex;
      customState.ribbonName = ribBtn.dataset.ribbonName;
      const lbl = document.getElementById("lbl-ribbon-color");
      if (lbl) lbl.textContent = customState.ribbonName;
      document.querySelectorAll("[data-ribbon-hex]").forEach((b) => b.classList.toggle("active", b === ribBtn));
      renderCustomizer();
      return;
    }

    const finBtn = e.target.closest("[data-cust-finish]");
    if (finBtn) {
      customState.finish = finBtn.dataset.custFinish;
      customState.finishLabel = finBtn.textContent.trim();
      document.querySelectorAll("[data-cust-finish]").forEach((b) => b.classList.toggle("active", b === finBtn));
      renderCustomizer();
    }
  });

  // Visual Multi-Name Chip Builder
  const textInp = document.getElementById("cust-text");
  const addNameBtn = document.getElementById("btn-add-name");

  function addCurrentName() {
    if (!textInp) return;
    const raw = textInp.value.trim();
    if (!raw) return;
    const parts = raw.split(/[,;/\n]+/).map((s) => s.trim()).filter(Boolean);
    parts.forEach((p) => {
      if (customState.names.length < customState.qty) {
        customState.names.push(p.slice(0, 16));
      }
    });
    customState.activeNameIdx = Math.max(0, customState.names.length - 1);
    textInp.value = "";
    renderCustomizer();
  }

  if (addNameBtn) addNameBtn.addEventListener("click", addCurrentName);
  if (textInp) {
    textInp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        addCurrentName();
      }
    });
  }

  document.addEventListener("click", (e) => {
    const remBtn = e.target.closest("[data-remove-name]");
    if (remBtn) {
      e.stopPropagation();
      const idx = Number(remBtn.dataset.removeName);
      customState.names.splice(idx, 1);
      customState.activeNameIdx = Math.max(0, Math.min(customState.activeNameIdx, customState.names.length - 1));
      renderCustomizer();
      return;
    }

    const chip = e.target.closest("[data-preview-name]");
    if (chip) {
      customState.activeNameIdx = Number(chip.dataset.previewName);
      renderCustomizer();
    }
  });

  const packSel = document.getElementById("cust-pack");
  if (packSel) {
    packSel.addEventListener("change", () => {
      customState.qty = Number(packSel.value) || 1;
      if (customState.names.length > customState.qty) {
        customState.names = customState.names.slice(0, customState.qty);
      }
      renderCustomizer();
    });
  }

  const boxChk = document.getElementById("cust-giftbox");
  if (boxChk) {
    boxChk.addEventListener("change", () => {
      customState.giftbox = boxChk.checked;
      renderCustomizer();
    });
  }

  const noteInp = document.getElementById("cust-note");
  if (noteInp) {
    noteInp.addEventListener("input", () => {
      customState.note = noteInp.value.trim();
    });
  }

  // Add configured piece directly to Smart Order Bag
  const addBagBtn = document.getElementById("btn-add-custom-bag");
  if (addBagBtn) {
    addBagBtn.addEventListener("click", () => {
      addToOrderBag(buildCustomBagItem());
      if (window.openSmartDrawer) window.openSmartDrawer("bag");
    });
  }

  // Direct WhatsApp button (optional secondary action)
  const orderCustomBtn = document.getElementById("btn-order-custom-studio");
  if (orderCustomBtn) {
    orderCustomBtn.addEventListener("click", () => {
      const item = buildCustomBagItem();
      const msg = [
        "Olá Bella & Daniel! Criei esta peça no vosso Estúdio de Personalização:",
        `• Peça: ${item.title} (${item.qty} un)`,
        `• Tecido: ${item.baseName} (${item.patternName})`,
        `• Ponto: ${item.stitchName}`,
        `• Laço de Cetim: ${item.ribbonName}`,
        `• Aplique: ${item.finishLabel}`,
        item.names.length ? `• Nomes (${item.names.length}): ${item.names.join(" | ")}` : null,
        `• Embalagem: ${item.giftbox ? "Caixa de Presente B&D" : "Saco de Atelier"}`,
        item.note ? `• Nota: ${item.note}` : null,
        `• Estimativa: ${formatEur(item.total)}`
      ]
        .filter(Boolean)
        .join("\n");
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    });
  }

  renderCustomizer();
}

// ============================================================
// SMART ORDER BAG DRAWER (SYNCED ACROSS HOME & STUDIO PAGE)
// ============================================================
const QUICK_PRICES = {
  "Pack 4 Estrelas de Natal c/ Pérola (15 €)": 15,
  "Pack 4 Corações com Laço (14 €)": 14,
  "Pack 4 Peças Personalizadas c/ Nome (20 €)": 20,
  "Coroa Botânica de Porta (25 €)": 25,
  "Porta-Chaves Coração c/ Laço (6 €)": 6,
  "Encomenda para Evento (20+ unidades)": 0
};

function renderBagDrawer() {
  const listEl = document.getElementById("bag-items-list");
  const emptyEl = document.getElementById("bag-empty-state");
  const footerEl = document.getElementById("bag-checkout-footer");
  const totalEl = document.getElementById("bag-total-value");
  const tabCountEl = document.getElementById("drawer-tab-bag-count");

  if (tabCountEl) tabCountEl.textContent = orderBag.length;
  if (!listEl) return;

  if (!orderBag.length) {
    listEl.innerHTML = "";
    if (emptyEl) emptyEl.classList.remove("hidden");
    if (footerEl) footerEl.classList.add("hidden");
    return;
  }

  if (emptyEl) emptyEl.classList.add("hidden");
  if (footerEl) footerEl.classList.remove("hidden");

  const grandTotal = orderBag.reduce((acc, item) => acc + (Number(item.total) || 0), 0);
  if (totalEl) totalEl.textContent = grandTotal > 0 ? formatEur(grandTotal) : "Sob orçamento";

  listEl.innerHTML = orderBag
    .map(
      (item, idx) => `
      <div class="bag-item">
        <span class="bag-swatch" style="background:${item.baseHex || "#8b2626"};"></span>
        <div class="bag-item-info">
          <div class="bag-item-top">
            <strong>${item.title} <small>(${item.qty} un)</small></strong>
            <button type="button" class="bag-remove" data-remove-bag="${idx}" aria-label="Remover peça">✕</button>
          </div>
          <p class="bag-meta">${[item.baseName, item.patternName, item.stitchName, item.ribbonName ? `Laço ${item.ribbonName}` : null, item.finishLabel].filter(Boolean).join(" • ")}</p>
          ${item.names && item.names.length ? `<p class="bag-names">Nomes: ${item.names.join(", ")}</p>` : ""}
          ${item.note ? `<p class="bag-names">Nota: ${item.note}</p>` : ""}
          <div class="bag-item-bottom">
            <span>${item.giftbox ? "Caixa Presente B&D" : "Saco de Atelier"}</span>
            <strong>${item.total > 0 ? formatEur(item.total) : "Sob orçamento"}</strong>
          </div>
        </div>
      </div>`
    )
    .join("");
}

function initOrderDrawer() {
  const drawer = document.getElementById("order-drawer");
  if (!drawer) return;

  const prodSelect = document.getElementById("ord-product");
  const quickPriceEl = document.getElementById("quick-price-preview");
  const tabBagBtn = document.getElementById("drawer-tab-bag");
  const tabQuickBtn = document.getElementById("drawer-tab-quick");
  const paneBag = document.getElementById("drawer-pane-bag");
  const paneQuick = document.getElementById("drawer-pane-quick");
  let quickColor = { hex: "#8b2626", name: "Vermelho Natal" };

  function switchTab(tab) {
    const isBag = tab === "bag";
    if (tabBagBtn) tabBagBtn.classList.toggle("active", isBag);
    if (tabQuickBtn) tabQuickBtn.classList.toggle("active", !isBag);
    if (paneBag) paneBag.classList.toggle("hidden", !isBag);
    if (paneQuick) paneQuick.classList.toggle("hidden", isBag);
  }

  function openDrawer(tabOrPiece) {
    if (tabOrPiece === "bag" || tabOrPiece === "quick") {
      switchTab(tabOrPiece);
    } else if (typeof tabOrPiece === "string" && tabOrPiece.length > 0 && prodSelect) {
      prodSelect.value = tabOrPiece;
      updateQuickPrice();
      switchTab("quick");
    } else {
      switchTab("bag");
    }
    renderBagDrawer();
    drawer.classList.remove("hidden");
  }

  window.openSmartDrawer = openDrawer;

  function updateQuickPrice() {
    if (!prodSelect || !quickPriceEl) return;
    const price = QUICK_PRICES[prodSelect.value] || 0;
    quickPriceEl.textContent = price > 0 ? formatEur(price) : "Sob orçamento";
  }

  if (prodSelect) {
    prodSelect.addEventListener("change", updateQuickPrice);
    updateQuickPrice();
  }

  if (tabBagBtn) tabBagBtn.addEventListener("click", () => switchTab("bag"));
  if (tabQuickBtn) tabQuickBtn.addEventListener("click", () => switchTab("quick"));

  const switchQuickLink = document.getElementById("btn-empty-quick");
  if (switchQuickLink) switchQuickLink.addEventListener("click", () => switchTab("quick"));

  document.querySelectorAll("[data-quick-hex]").forEach((dot) => {
    dot.addEventListener("click", () => {
      quickColor = { hex: dot.dataset.quickHex, name: dot.dataset.quickName };
      const lbl = document.getElementById("quick-color-label");
      if (lbl) lbl.textContent = quickColor.name;
      document.querySelectorAll("[data-quick-hex]").forEach((d) => d.classList.toggle("active", d === dot));
    });
  });

  const headerBtn = document.getElementById("btn-header-order");
  if (headerBtn) headerBtn.addEventListener("click", () => openDrawer("bag"));

  const eventsBtn = document.getElementById("btn-events-order");
  if (eventsBtn) eventsBtn.addEventListener("click", () => openDrawer("Encomenda para Evento (20+ unidades)"));

  document.addEventListener("click", (e) => {
    const pieceBtn = e.target.closest("[data-order-piece]");
    if (pieceBtn) {
      openDrawer(pieceBtn.dataset.orderPiece);
      return;
    }
    const remBag = e.target.closest("[data-remove-bag]");
    if (remBag) {
      removeFromOrderBag(Number(remBag.dataset.removeBag));
    }
  });

  const closeBtn = document.getElementById("btn-close-drawer");
  if (closeBtn) closeBtn.addEventListener("click", () => drawer.classList.add("hidden"));
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) drawer.classList.add("hidden");
  });

  // Quick order form -> Adds item directly into Smart Bag so user can combine pieces
  const quickForm = document.getElementById("order-form");
  if (quickForm) {
    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const piece = prodSelect.value;
      const custom = document.getElementById("ord-custom").value.trim();
      const price = QUICK_PRICES[piece] || 0;
      addToOrderBag({
        title: piece.replace(/\s*\([^)]*\)/, ""),
        qty: piece.includes("4 ") ? 4 : piece.includes("20+") ? 20 : 1,
        baseName: quickColor.name,
        baseHex: quickColor.hex,
        patternName: "Liso Clássico",
        stitchName: "Ponto Dourado",
        ribbonName: "Creme Pérola",
        finishLabel: "Pérola Natural",
        names: custom ? custom.split(/[,;/]+/).map((s) => s.trim()).filter(Boolean) : [],
        giftbox: false,
        note: "",
        total: price
      });
      document.getElementById("ord-custom").value = "";
      switchTab("bag");
    });
  }

  // Send entire Smart Bag via WhatsApp
  const bagSendBtn = document.getElementById("btn-bag-whatsapp");
  if (bagSendBtn) {
    bagSendBtn.addEventListener("click", () => {
      if (!orderBag.length) return;
      const customerInp = document.getElementById("bag-customer-name");
      const customerName = customerInp ? customerInp.value.trim() : "";
      const grandTotal = orderBag.reduce((acc, i) => acc + (Number(i.total) || 0), 0);

      const lines = [
        `Olá Bella & Daniel!${customerName ? ` Chamo-me ${customerName} e` : ""} gostaria de encomendar:`,
        ""
      ];
      orderBag.forEach((item, i) => {
        lines.push(`${i + 1}. ${item.title} (${item.qty} un) — ${item.total > 0 ? formatEur(item.total) : "Sob orçamento"}`);
        lines.push(`   • ${[item.baseName, item.patternName, item.stitchName, item.ribbonName ? `Laço ${item.ribbonName}` : null, item.finishLabel].filter(Boolean).join(" | ")}`);
        if (item.names && item.names.length) lines.push(`   • Nomes: ${item.names.join(", ")}`);
        if (item.giftbox) lines.push("   • Caixa de Presente B&D");
        if (item.note) lines.push(`   • Nota: ${item.note}`);
      });
      lines.push("");
      lines.push(`Total estimado: ${grandTotal > 0 ? formatEur(grandTotal) : "Sob orçamento"}`);

      window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
    });
  }

  // Toggle inline MB WAY pending order form
  const toggleMbwayBtn = document.getElementById("btn-toggle-mbway");
  const mbwayForm = document.getElementById("mbway-checkout-form");
  const mbwaySuccess = document.getElementById("mbway-success-box");

  if (toggleMbwayBtn && mbwayForm) {
    toggleMbwayBtn.addEventListener("click", () => {
      mbwayForm.classList.toggle("hidden");
      if (!mbwayForm.classList.contains("hidden")) {
        const nameFromBag = document.getElementById("bag-customer-name");
        const mbName = document.getElementById("mbway-name");
        if (nameFromBag && mbName && !mbName.value && nameFromBag.value) {
          mbName.value = nameFromBag.value;
        }
        mbwayForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  if (mbwayForm) {
    mbwayForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!orderBag.length) return;

      const submitBtn = document.getElementById("btn-submit-mbway");
      const errEl = document.getElementById("mbway-error");
      if (errEl) errEl.classList.add("hidden");

      const custName = document.getElementById("mbway-name").value.trim();
      const custPhone = document.getElementById("mbway-phone").value.trim();
      const custEmail = document.getElementById("mbway-email").value.trim();
      const custAddress = document.getElementById("mbway-address").value.trim();
      const grandTotal = orderBag.reduce((acc, i) => acc + (Number(i.total) || 0), 0);
      const orderCode = `BD-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "A registar encomenda...";
      }

      try {
        const res = await fetch(`${PUBLIC_SUPABASE_URL}/rest/v1/web_orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: PUBLIC_SUPABASE_KEY,
            Authorization: `Bearer ${PUBLIC_SUPABASE_KEY}`,
            Prefer: "return=minimal"
          },
          body: JSON.stringify({
            order_code: orderCode,
            status: "pendente",
            payment_method: "mbway",
            payment_provider: publicStoreSettings.ifthenpay_enabled ? "ifthenpay" : "mbway_manual",
            customer_name: custName,
            customer_phone: custPhone,
            customer_email: custEmail || null,
            shipping_address: custAddress || null,
            items: orderBag,
            total: Number(grandTotal.toFixed(2)),
            notes: orderBag.map((i) => i.note).filter(Boolean).join(" | ") || null
          })
        });

        if (!res.ok) {
          throw new Error("Não foi possível registar a encomenda. Tente novamente ou use o WhatsApp.");
        }

        const mbwayNum = publicStoreSettings.mbway_phone || "Confirmar por WhatsApp";
        const confirmWaMsg = `Olá Bella & Daniel! Acabei de registar a encomenda ${orderCode} (${formatEur(grandTotal)}) no site para pagamento via MB WAY.`;

        if (mbwaySuccess) {
          mbwaySuccess.innerHTML = `
            <div class="mbway-confirm-badge">✓ Encomenda Pendente Registada</div>
            <h4>Referência: <strong>${orderCode}</strong></h4>
            <p>A sua encomenda entrou diretamente no nosso atelier. Para confirmar e iniciar a produção:</p>
            <div class="mbway-pay-details">
              <div><span>Valor a pagar</span><strong>${grandTotal > 0 ? formatEur(grandTotal) : "Sob orçamento"}</strong></div>
              <div><span>MB WAY Bella &amp; Daniel</span><strong>${mbwayNum}</strong></div>
              <div><span>Descrição MB WAY</span><strong>${orderCode}</strong></div>
            </div>
            <p class="tiny-hint">${publicStoreSettings.shipping_note || ""}</p>
            <a class="btn-editorial full" href="${buildWhatsAppUrl(confirmWaMsg)}" target="_blank" rel="noopener noreferrer">
              <span>Enviar Comprovativo por WhatsApp</span>
              <span>→</span>
            </a>
          `;
          mbwaySuccess.classList.remove("hidden");
        }

        orderBag = [];
        saveOrderBag();
        mbwayForm.reset();
        mbwayForm.classList.add("hidden");
      } catch (err) {
        if (errEl) {
          errEl.textContent = err.message || "Erro ao submeter encomenda.";
          errEl.classList.remove("hidden");
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Confirmar Encomenda Pendente (MB WAY) →";
        }
      }
    });
  }

  loadPublicStoreSettings();
  updateHeaderBagBadge();
  renderBagDrawer();
}

function initFilters() {
  // Arch collection cards filter Featured Pieces below
  document.querySelectorAll("[data-cat-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cat-pick]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCollection(btn.dataset.catPick);
    });
  });

  const viewAllBtn = document.getElementById("btn-view-all-pieces");
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      showAllPieces = !showAllPieces;
      document.querySelectorAll("[data-cat-pick]").forEach((b, i) => b.classList.toggle("active", i === 0));
      viewAllBtn.querySelector("span").textContent = showAllPieces ? "Ver Menos" : "Ver Todos os Produtos";
      renderCollection("all", showAllPieces);
    });
  }

  // Direct "+ Adicionar" button on Featured Product cards -> adds straight into Smart Order Bag!
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-quick-add-id]");
    if (!addBtn) return;
    e.stopPropagation();
    const piece = activePieces.find((p) => p.id === addBtn.dataset.quickAddId);
    if (!piece) return;
    addToOrderBag({
      title: piece.title,
      qty: 1,
      baseName: piece.cat,
      baseHex: "#8b2626",
      patternName: "Artesanal",
      stitchName: "",
      ribbonName: "",
      finishLabel: "",
      names: [],
      giftbox: false,
      note: "",
      total: Number(piece.priceNum) || QUICK_PRICES[piece.orderOption] || 0
    });
    if (window.openSmartDrawer) window.openSmartDrawer("bag");
  });

  // Horizontal arrow scroll for arch strip on smaller screens
  const archGrid = document.getElementById("arch-grid");
  const prevBtn = document.getElementById("col-prev");
  const nextBtn = document.getElementById("col-next");
  if (archGrid && prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => archGrid.scrollBy({ left: -260, behavior: "smooth" }));
    nextBtn.addEventListener("click", () => archGrid.scrollBy({ left: 260, behavior: "smooth" }));
  }

  // Heart favorite toggle (prevents opening order drawer when clicking heart)
  document.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav-id]");
    if (fav) {
      e.stopPropagation();
      const id = fav.dataset.favId;
      if (savedFavs.has(id)) {
        savedFavs.delete(id);
        fav.classList.remove("saved");
        fav.textContent = "♡";
      } else {
        savedFavs.add(id);
        fav.classList.add("saved");
        fav.textContent = "♥";
      }
    }
  });
}

// Choreographed Layer-by-Layer Fine-Art Reveal (Backdrop -> Holly -> Ornament -> Live Pencil!)
function playLayeredEntrance(seasonKey) {
  const layers = document.querySelectorAll(".art-layer");
  const statusEl = document.getElementById("sketch-status");
  if (statusEl) statusEl.textContent = "● A revelar camadas...";

  layers.forEach((l) => l.classList.remove("in"));
  const strokesLayer = document.getElementById("sketch-strokes-layer");
  const bloomLayer = document.getElementById("sketch-bloom-layer");
  if (strokesLayer) strokesLayer.innerHTML = "";
  if (bloomLayer) bloomLayer.classList.remove("bloomed");

  const delays = [120, 680, 1150, 1650];
  layers.forEach((layer, idx) => {
    setTimeout(() => {
      layer.classList.add("in");
      if (idx === layers.length - 1) {
        runPencilSketch(seasonKey);
      }
    }, delays[idx] || idx * 450);
  });
}

// Init everything
window.addEventListener("load", () => {
  setTimeout(() => {
    const pre = document.getElementById("preloader");
    if (pre) pre.classList.add("done");
    setTimeout(() => playLayeredEntrance(currentSeason), 320);
  }, 650);
});

// Clean Editorial Privacy & Essential Storage Banner (RGPD) + Consent-Gated GTM Loader
const GTM_CONTAINER_ID = "GTM-5RLGV8W5";
let gtmLoaded = false;

function loadGoogleTagManager() {
  if (gtmLoaded || !GTM_CONTAINER_ID) return;
  gtmLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;
  document.head.appendChild(s);
}

function initPrivacyBanner() {
  const CONSENT_KEY = "bd_privacy_accepted_v1";
  try {
    const choice = localStorage.getItem(CONSENT_KEY);
    if (choice === "1") {
      loadGoogleTagManager();
      return;
    }
    if (choice === "essential") return;
  } catch {
    return;
  }

  const banner = document.createElement("aside");
  banner.className = "privacy-banner";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-label", "Aviso de Privacidade e Cookies");
  banner.innerHTML = `
    <div class="privacy-banner-text">
      <strong>Privacidade &amp; Transparência</strong>
      <p>
        Usamos armazenamento essencial para o saco de encomenda e estatísticas anónimas (Google Analytics/Tag Manager) apenas com o seu consentimento.
        Consulte a nossa <a href="legal.html#privacidade">Política de Privacidade</a> e <a href="legal.html#termos">Termos e Condições</a>.
      </p>
    </div>
    <div class="privacy-banner-actions">
      <button type="button" class="privacy-btn-link" id="btn-reject-privacy" style="background:none;border:none;cursor:pointer;">Só essenciais</button>
      <button type="button" class="privacy-btn-accept" id="btn-accept-privacy">Aceitar</button>
    </div>
  `;
  document.body.appendChild(banner);

  requestAnimationFrame(() => banner.classList.add("show"));

  const acceptBtn = banner.querySelector("#btn-accept-privacy");
  if (acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      try {
        localStorage.setItem(CONSENT_KEY, "1");
      } catch {
        // ignore
      }
      loadGoogleTagManager();
      banner.classList.remove("show");
      setTimeout(() => banner.remove(), 300);
    });
  }

  const rejectBtn = banner.querySelector("#btn-reject-privacy");
  if (rejectBtn) {
    rejectBtn.addEventListener("click", () => {
      try {
        localStorage.setItem(CONSENT_KEY, "essential");
      } catch {
        // ignore
      }
      banner.classList.remove("show");
      setTimeout(() => banner.remove(), 300);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initCursor();
  initScrollEffects();
  initAtmosphere();
  initSketchTrail();
  renderCollection("all");
  loadPublicCatalog();
  initFilters();
  initSwatches();
  initOrderDrawer();
  initPrivacyBanner();

  document.querySelectorAll("[data-season-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applySeason(btn.dataset.seasonBtn);
      playLayeredEntrance(btn.dataset.seasonBtn);
    });
  });

  const replayBtn = document.getElementById("btn-replay-sketch");
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      playLayeredEntrance(currentSeason);
    });
  }
});
