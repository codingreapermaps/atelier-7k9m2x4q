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
      <text x="1030" y="262" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="40" fill="#183127">B&amp;D</text>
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

  statusEl.textContent = "● A desenhar traço...";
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
      statusEl.textContent = "✓ Esboço concluído";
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
  const captionEl = document.getElementById("sheet-caption");
  if (headlineEl) headlineEl.innerHTML = cfg.headline;
  if (leadEl) leadEl.textContent = cfg.lead;
  if (captionEl) captionEl.textContent = cfg.caption;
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
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

function renderCollection(filter = "all") {
  const grid = document.getElementById("editorial-grid");
  const items = PIECES.filter((p) => filter === "all" || p.cat === filter);

  grid.innerHTML = items
    .map(
      (p) => `
      <article class="piece-card ${p.featured && filter === "all" ? "featured" : ""}" data-cursor="VER">
        <div class="piece-media">
          ${p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />` : p.svg}
          <span class="piece-tag">${p.tag}</span>
        </div>
        <div class="piece-body">
          <div>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
          </div>
          <div class="piece-foot">
            <span class="piece-price">${p.price}</span>
            <button class="btn-ghost" data-order-piece="${p.orderOption}" data-cursor="CRIAR">Encomendar →</button>
          </div>
        </div>
      </article>`
    )
    .join("");
}

// ============================================================
// ADVANCED INTERACTIVE PRODUCT CUSTOMIZER STUDIO
// ============================================================
const customState = {
  shape: "heart",
  shapeLabel: "Coração c/ Laço",
  baseHex: "#8b2626",
  baseName: "Vermelho Natal",
  ribbonHex: "#e8dcc9",
  ribbonName: "Creme",
  finish: "pearl",
  finishLabel: "Pérola Central",
  text: "",
  qty: 4,
  giftbox: true
};

const SHAPE_BASE_PRICES = {
  heart: 3.5,
  star: 3.75,
  keychain: 5.5,
  wreath: 22
};

function renderCustomizer() {
  const svg = document.getElementById("customizer-svg");
  if (!svg) return;

  const { shape, baseHex, ribbonHex, finish, text, qty, giftbox } = customState;
  const isLightBase = baseHex === "#f3eee6" || baseHex === "#d8c3a5";
  const stitchStroke = finish === "goldstitch" ? "#c99b49" : isLightBase ? "#8f7d69" : "#fffaf2";
  const textFill = isLightBase ? "#1d2c3a" : "#fffaf2";
  const safeText = (text || "").replace(/[<>&"]/g, "").slice(0, 14);

  let shapeSvg = "";
  if (shape === "heart") {
    shapeSvg = `
      <line x1="130" y1="6" x2="130" y2="66" stroke="#b58943" stroke-width="2" />
      <path d="M130 225 C130 225 42 168 42 108 C42 74 68 50 98 50 C115 50 125 59 130 70 C135 59 145 50 162 50 C192 50 218 74 218 108 C218 168 130 225 130 225 Z" fill="${baseHex}" stroke="${stitchStroke}" stroke-width="${finish === "goldstitch" ? 3.5 : 2.2}" ${finish === "minimal" ? "" : 'stroke-dasharray="7 5"'} />
      <path d="M130 72 C106 54, 82 62, 92 79 C100 92, 120 82, 130 75 Z" fill="${ribbonHex}" />
      <path d="M130 72 C154 54, 178 62, 168 79 C160 92, 140 82, 130 75 Z" fill="${ribbonHex}" />
    `;
  } else if (shape === "star") {
    shapeSvg = `
      <line x1="130" y1="4" x2="130" y2="48" stroke="#b58943" stroke-width="2" />
      <polygon points="130,42 156,108 228,112 172,156 192,226 130,185 68,226 88,156 32,112 104,108" fill="${baseHex}" stroke="${stitchStroke}" stroke-width="${finish === "goldstitch" ? 3.5 : 2.2}" ${finish === "minimal" ? "" : 'stroke-dasharray="7 5"'} />
      <path d="M130 48 C108 32, 86 40, 96 55 C103 66, 120 57, 130 51 Z" fill="${ribbonHex}" />
      <path d="M130 48 C152 32, 174 40, 164 55 C157 66, 140 57, 130 51 Z" fill="${ribbonHex}" />
    `;
  } else if (shape === "keychain") {
    shapeSvg = `
      <circle cx="130" cy="36" r="20" fill="none" stroke="#b58943" stroke-width="5" />
      <line x1="130" y1="56" x2="130" y2="82" stroke="#b58943" stroke-width="4" />
      <path d="M130 226 C130 226 62 182 62 136 C62 108 82 90 104 90 C118 90 126 98 130 107 C134 98 142 90 156 90 C178 90 198 108 198 136 C198 182 130 226 130 226 Z" fill="${baseHex}" stroke="${stitchStroke}" stroke-width="${finish === "goldstitch" ? 3.5 : 2.2}" ${finish === "minimal" ? "" : 'stroke-dasharray="6 4"'} />
      <path d="M130 98 C112 85, 96 92, 103 105 C109 114, 122 106, 130 101 Z" fill="${ribbonHex}" />
      <path d="M130 98 C148 85, 164 92, 157 105 C151 114, 138 106, 130 101 Z" fill="${ribbonHex}" />
    `;
  } else {
    shapeSvg = `
      <circle cx="130" cy="130" r="82" fill="none" stroke="${baseHex}" stroke-width="26" stroke-dasharray="18 6" />
      <circle cx="130" cy="130" r="82" fill="none" stroke="${stitchStroke}" stroke-width="3" opacity="0.5" stroke-dasharray="6 8" />
      <path d="M130 206 C100 186, 76 198, 88 216 C98 228, 120 216, 130 209 Z" fill="${ribbonHex}" />
      <path d="M130 206 C160 186, 184 198, 172 216 C162 228, 140 216, 130 209 Z" fill="${ribbonHex}" />
    `;
  }

  let finishSvg = "";
  if (finish === "pearl") {
    const py = shape === "wreath" ? 208 : shape === "star" ? 50 : shape === "keychain" ? 100 : 74;
    finishSvg = `<circle cx="130" cy="${py}" r="7.5" fill="#fffaf2" stroke="#b58943" stroke-width="2" />`;
  } else if (finish === "wood") {
    const wy = shape === "wreath" ? 50 : 128;
    finishSvg = `<polygon points="130,${wy - 14} 134,${wy - 4} 145,${wy - 4} 136,${wy + 3} 139,${wy + 13} 130,${wy + 7} 121,${wy + 13} 124,${wy + 3} 115,${wy - 4} 126,${wy - 4}" fill="#d8b589" stroke="#8a673e" stroke-width="1.2" />`;
  }

  const textY = shape === "wreath" ? 138 : shape === "keychain" ? 162 : 148;
  const textSvg = safeText
    ? `<text x="130" y="${textY}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="22" font-weight="600" fill="${shape === "wreath" ? "#1d2c3a" : textFill}">${safeText}</text>`
    : "";

  svg.innerHTML = shapeSvg + finishSvg + textSvg;

  // Calculate live price
  const baseUnit = SHAPE_BASE_PRICES[shape] || 4;
  const extraPers = safeText ? 1.5 : 0;
  let subtotal = (baseUnit + extraPers) * qty;
  let discountNote = "";
  if (qty >= 40) {
    subtotal *= 0.8;
    discountNote = "Desconto evento −20% aplicado";
  } else if (qty >= 20) {
    subtotal *= 0.85;
    discountNote = "Desconto evento −15% aplicado";
  }
  const boxExtra = giftbox ? 2.5 : 0;
  const total = subtotal + boxExtra;

  document.getElementById("stage-title").textContent = `${customState.shapeLabel} • ${qty === 1 ? "1 un" : `${qty} un`}`;
  document.getElementById("stage-summary-line").textContent = `${customState.baseName} • Laço ${customState.ribbonName} • ${customState.finishLabel}${safeText ? ` • "${safeText}"` : ""}`;
  document.getElementById("cust-total-price").textContent = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" }).format(total);
  document.getElementById("cust-unit-note").textContent = [
    discountNote,
    giftbox ? "Inclui Caixa de Presente B&D" : "Inclui Saco de Atelier"
  ]
    .filter(Boolean)
    .join(" • ");
}

function initSwatches() {
  document.querySelectorAll("[data-cust-shape]").forEach((btn) => {
    btn.addEventListener("click", () => {
      customState.shape = btn.dataset.custShape;
      customState.shapeLabel = btn.textContent.trim();
      document.querySelectorAll("[data-cust-shape]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCustomizer();
    });
  });

  document.querySelectorAll("[data-base-hex]").forEach((btn) => {
    btn.addEventListener("click", () => {
      customState.baseHex = btn.dataset.baseHex;
      customState.baseName = btn.dataset.baseName;
      document.getElementById("lbl-base-color").textContent = customState.baseName;
      document.querySelectorAll("[data-base-hex]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCustomizer();
    });
  });

  document.querySelectorAll("[data-ribbon-hex]").forEach((btn) => {
    btn.addEventListener("click", () => {
      customState.ribbonHex = btn.dataset.ribbonHex;
      customState.ribbonName = btn.dataset.ribbonName;
      document.getElementById("lbl-ribbon-color").textContent = customState.ribbonName;
      document.querySelectorAll("[data-ribbon-hex]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCustomizer();
    });
  });

  document.querySelectorAll("[data-cust-finish]").forEach((btn) => {
    btn.addEventListener("click", () => {
      customState.finish = btn.dataset.custFinish;
      customState.finishLabel = btn.textContent.trim();
      document.querySelectorAll("[data-cust-finish]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCustomizer();
    });
  });

  const textInp = document.getElementById("cust-text");
  if (textInp) {
    textInp.addEventListener("input", () => {
      customState.text = textInp.value.trim();
      renderCustomizer();
    });
  }

  const packSel = document.getElementById("cust-pack");
  if (packSel) {
    packSel.addEventListener("change", () => {
      customState.qty = Number(packSel.value) || 1;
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

  const orderCustomBtn = document.getElementById("btn-order-custom-studio");
  if (orderCustomBtn) {
    orderCustomBtn.addEventListener("click", () => {
      const totalStr = document.getElementById("cust-total-price").textContent;
      const msg = [
        "Olá Bella & Daniel! Criei esta peça no vosso Estúdio de Personalização:",
        `• Peça: ${customState.shapeLabel} (${customState.qty} un)`,
        `• Cor Base: ${customState.baseName}`,
        `• Laço de Cetim: ${customState.ribbonName}`,
        `• Acabamento: ${customState.finishLabel}`,
        customState.text ? `• Personalização: "${customState.text}"` : null,
        `• Embalagem: ${customState.giftbox ? "Caixa de Presente B&D" : "Saco de Atelier"}`,
        `• Estimativa: ${totalStr}`
      ]
        .filter(Boolean)
        .join("\n");
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });
  }

  renderCustomizer();
}

function initOrderDrawer() {
  const drawer = document.getElementById("order-drawer");
  const prodSelect = document.getElementById("ord-product");
  const palSelect = document.getElementById("ord-palette");

  function openDrawer(pieceOption) {
    if (pieceOption) prodSelect.value = pieceOption;
    palSelect.value = activePaletteName;
    drawer.classList.remove("hidden");
  }

  document.getElementById("btn-header-order").addEventListener("click", () => openDrawer());
  document.getElementById("btn-events-order").addEventListener("click", () => openDrawer("Encomenda para Evento (20+ unidades)"));

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-order-piece]");
    if (btn) openDrawer(btn.dataset.orderPiece);
  });

  document.getElementById("btn-close-drawer").addEventListener("click", () => drawer.classList.add("hidden"));
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) drawer.classList.add("hidden");
  });

  document.getElementById("order-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const piece = prodSelect.value;
    const palette = palSelect.value;
    const custom = document.getElementById("ord-custom").value.trim();
    const name = document.getElementById("ord-name").value.trim();

    const msg = `Olá Bella & Daniel! Chamo-me ${name} e gostaria de encomendar:\n• Peça: ${piece}\n• Paleta: ${palette}${custom ? `\n• Personalização: ${custom}` : ""}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    drawer.classList.add("hidden");
  });
}

function initFilters() {
  document.querySelectorAll("#collection-filters .fpill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#collection-filters .fpill").forEach((b) => b.classList.toggle("active", b === btn));
      renderCollection(btn.dataset.cat);
    });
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

document.addEventListener("DOMContentLoaded", () => {
  initCursor();
  initScrollEffects();
  initAtmosphere();
  initSketchTrail();
  renderCollection("all");
  initFilters();
  initSwatches();
  initOrderDrawer();

  document.querySelectorAll("[data-season-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applySeason(btn.dataset.seasonBtn);
      playLayeredEntrance(btn.dataset.seasonBtn);
    });
  });

  document.getElementById("btn-replay-sketch").addEventListener("click", () => {
    playLayeredEntrance(currentSeason);
  });
});
