// ============================================================
// BELLA & DANIEL — Multi-Season Creative Site + Live Pencil Engine
// ============================================================

const SEASON_CONFIGS = {
  natal: {
    headline: "Histórias feitas à mão,<br />para o seu <em>Natal</em>.",
    lead: "Peças artesanais desenhadas e criadas à mão em Portugal, pensadas para oferecer com alma.",
    caption: "Feito à mão em Portugal • Edição de Natal",
    particleMode: "snow",
    // Drawn live in the open right sky (viewBox 1440x820) + flowing over the snowy hills!
    strokes: [
      { d: "M 1030 0 L 1030 112", color: "#b58943", width: 2, duration: 400 },
      { d: "M 1030 112 C 1002 90, 974 102, 988 122 C 998 134, 1020 120, 1030 114", color: "#8b2626", width: 2.4, duration: 440 },
      { d: "M 1030 112 C 1058 90, 1086 102, 1072 122 C 1062 134, 1040 120, 1030 114", color: "#8b2626", width: 2.4, duration: 440 },
      { d: "M 1030 126 L 1054 190 L 1122 194 L 1068 236 L 1086 302 L 1030 264 L 974 302 L 992 236 L 938 194 L 1006 190 Z", color: "#1d2c3a", width: 2.5, duration: 1200 },
      { d: "M 1030 144 L 1048 194 L 1102 198 L 1060 232 L 1074 284 L 1030 253 L 986 284 L 1000 232 L 958 198 L 1012 194 Z", color: "#b58943", width: 1.5, dash: "5 5", duration: 820 },
      { d: "M 1030 190 L 1030 248 M 1004 204 L 1056 234 M 1056 204 L 1004 234", color: "#5e564e", width: 1.5, duration: 450 },
      { d: "M 240 650 C 440 585, 620 715, 840 645 C 1040 580, 1200 635, 1380 575", color: "#b58943", width: 2.1, duration: 1100 }
    ],
    bloomSvg: `
      <circle cx="1030" cy="218" r="120" fill="url(#watercolor-glow)" />
      <polygon points="1030,126 1054,190 1122,194 1068,236 1086,302 1030,264 974,302 992,236 938,194 1006,190" fill="#8b2626" opacity="0.18" />
      <circle cx="1030" cy="219" r="6.5" fill="#fffaf2" stroke="#b58943" stroke-width="1.6" />
    `
  },

  namorados: {
    headline: "Pequenos gestos,<br />desenhados com <em>carinho</em>.",
    lead: "Corações em feltro com laços de cetim e iniciais personalizadas — criados à mão para celebrar quem mais gosta.",
    caption: "Feito à mão em Portugal • Edição Namorados",
    particleMode: "petals",
    strokes: [
      { d: "M 870 0 L 870 116", color: "#b58943", width: 1.8, duration: 380 },
      { d: "M 870 296 C 870 296 768 230 768 164 C 768 124 798 102 830 102 C 850 102 862 112 870 126 C 878 112 890 102 910 102 C 942 102 972 124 972 164 C 972 230 870 296 870 296 Z", color: "#1d2c3a", width: 2.4, duration: 1350 },
      { d: "M 870 278 C 870 278 784 220 784 166 C 784 134 808 116 832 116 C 848 116 862 126 870 138 C 878 126 892 116 908 116 C 932 116 956 134 956 166 C 956 220 870 278 870 278 Z", color: "#b58943", width: 1.4, dash: "6 5", duration: 900 },
      { d: "M 870 126 C 842 104, 816 114, 828 134 C 838 148, 858 136, 870 128", color: "#9c2b3d", width: 2.3, duration: 480 },
      { d: "M 870 126 C 898 104, 924 114, 912 134 C 902 148, 882 136, 870 128", color: "#9c2b3d", width: 2.3, duration: 480 },
      { d: "M 180 560 C 340 500, 480 620, 660 540 C 820 470, 960 555, 1140 485", color: "#9c2b3d", width: 1.8, duration: 1000 }
    ],
    bloomSvg: `
      <circle cx="870" cy="198" r="115" fill="url(#watercolor-glow)" />
      <path d="M 870 296 C 870 296 768 230 768 164 C 768 124 798 102 830 102 C 850 102 862 112 870 126 C 878 112 890 102 910 102 C 942 102 972 124 972 164 C 972 230 870 296 870 296 Z" fill="#9c2b3d" opacity="0.16" />
      <circle cx="870" cy="128" r="6" fill="#fffaf2" />
    `
  },

  eventos: {
    headline: "Lembranças botânicas<br />para celebrar <em>juntos</em>.",
    lead: "Coroas naturais, porta-guardanapos e lembranças personalizadas para casamentos, batizados e eventos.",
    caption: "Feito à mão em Portugal • Eventos & Primavera",
    particleMode: "petals",
    strokes: [
      { d: "M 870 96 A 104 104 0 1 0 870.1 96 Z", color: "#2c4f3e", width: 2.2, duration: 1050 },
      { d: "M 870 108 A 92 92 0 1 1 869.9 108 Z", color: "#b58943", width: 1.3, dash: "5 5", duration: 850 },
      { d: "M 870 304 C 844 286, 824 298, 836 314 C 846 324, 862 312, 870 306", color: "#b58943", width: 2.1, duration: 420 },
      { d: "M 870 304 C 896 286, 916 298, 904 314 C 894 324, 878 312, 870 306", color: "#b58943", width: 2.1, duration: 420 },
      { d: "M 180 560 C 340 500, 480 620, 660 540 C 820 470, 960 555, 1140 485", color: "#2c4f3e", width: 1.8, duration: 1000 }
    ],
    bloomSvg: `
      <circle cx="870" cy="200" r="115" fill="url(#watercolor-glow)" />
      <text x="870" y="212" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="42" fill="#183127">B&amp;D</text>
    `
  },

  atelier: {
    headline: "Do fio dourado<br />à peça feita <em>por medida</em>.",
    lead: "Unimos o rigor do corte artesanal à delicadeza dos pequenos objetos feitos à mão em Portugal.",
    caption: "Feito à mão em Portugal • Atelier Clássico",
    particleMode: "gold",
    strokes: [
      { d: "M 740 260 C 785 170, 855 290, 895 190 C 930 100, 1005 170, 970 230 C 945 270, 900 240, 922 208", color: "#b58943", width: 2.4, duration: 1250 },
      { d: "M 795 112 L 948 265", color: "#1d2c3a", width: 2.4, duration: 600 },
      { d: "M 180 560 C 340 500, 480 620, 660 540 C 820 470, 960 555, 1140 485", color: "#b58943", width: 1.8, duration: 1000 }
    ],
    bloomSvg: `
      <circle cx="870" cy="195" r="115" fill="url(#watercolor-glow)" />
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
    title: "Corações com Laço de Cetim",
    cat: "Decoração",
    tag: "Assinatura • Todo o Ano",
    price: "14 € (Pack 4)",
    desc: "Corações macios feitos à mão com laço em cetim e pérola central. Perfeitos para Natal, Dia dos Namorados e presentes.",
    featured: false,
    orderOption: "Pack 4 Corações com Laço (14 €)",
    svg: `<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg">
      <rect width="420" height="340" fill="#efe6da"/>
      <line x1="150" y1="0" x2="150" y2="90" stroke="#b58943" stroke-width="1.5"/>
      <path d="M150 230 C150 230 85 186 85 140 C85 114 104 96 126 96 C138 96 146 102 150 110 C154 102 162 96 174 96 C196 96 215 114 215 140 C215 186 150 230 150 230 Z" fill="#8b2626" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 4"/>
      <path d="M150 108 C134 96, 118 100, 122 114 C125 124, 144 118, 150 112 Z" fill="#e8dcc9"/>
      <path d="M150 108 C166 96, 182 100, 178 114 C175 124, 156 118, 150 112 Z" fill="#e8dcc9"/>
      <circle cx="150" cy="111" r="4.5" fill="#fffaf2"/>
      <line x1="275" y1="0" x2="275" y2="128" stroke="#b58943" stroke-width="1.5"/>
      <path d="M275 256 C275 256 222 220 222 182 C222 160 238 146 256 146 C265 146 272 151 275 157 C278 151 285 146 294 146 C312 146 328 160 328 182 C328 220 275 256 275 256 Z" fill="#d9c4a6" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="275" cy="162" r="4.5" fill="#b58943"/>
    </svg>`
  },
  {
    id: "coroa",
    title: "Coroa Botânica de Porta",
    cat: "Decoração",
    tag: "Peça de Destaque",
    price: "25 €",
    desc: "Guirlanda artesanal com raminhos botânicos, apliques em madeira natural e laço de cetim personalizável.",
    featured: false,
    orderOption: "Coroa Botânica de Porta (25 €)",
    svg: `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="280" fill="#ece4d8"/>
      <circle cx="180" cy="138" r="72" fill="none" stroke="#183127" stroke-width="22" stroke-dasharray="18 7"/>
      <circle cx="180" cy="138" r="72" fill="none" stroke="#2d5544" stroke-width="10" stroke-dasharray="10 12"/>
      <circle cx="180" cy="68" r="7" fill="#b58943"/>
      <circle cx="235" cy="108" r="6" fill="#fffaf2"/>
      <circle cx="128" cy="176" r="6" fill="#fffaf2"/>
      <path d="M164 202 L180 232 L196 202 Z" fill="#8b2626"/>
    </svg>`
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

  function onScroll() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (path) path.style.strokeDashoffset = pathLen * (1 - progress);
    if (header) header.classList.toggle("scrolled", scrollY > 30);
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

function initSwatches() {
  const stageCard = document.getElementById("stage-card");
  const heart = document.getElementById("stage-heart");
  const bowL = document.getElementById("stage-bow-l");
  const bowR = document.getElementById("stage-bow-r");
  const title = document.getElementById("stage-title");
  const desc = document.getElementById("stage-desc");

  document.querySelectorAll("[data-swatch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sw = SWATCHES[btn.dataset.swatch];
      if (!sw) return;

      activePaletteName = sw.name;
      document.querySelectorAll("[data-swatch]").forEach((b) => b.classList.toggle("active", b === btn));
      heart.setAttribute("fill", sw.heart);
      bowL.setAttribute("fill", sw.bow);
      bowR.setAttribute("fill", sw.bow);
      title.textContent = sw.name;
      desc.textContent = sw.desc;
      stageCard.classList.toggle("dark-theme", sw.dark);
    });
  });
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
  document.getElementById("btn-order-swatch").addEventListener("click", () => openDrawer("Pack 4 Corações com Laço (14 €)"));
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

// Choreographed Layer-by-Layer Reveal (Layers 1 -> 5, then Layer 6 Pencil Sketch!)
function playLayeredEntrance(seasonKey) {
  const layers = document.querySelectorAll(".scene-layer");
  const statusEl = document.getElementById("sketch-status");
  if (statusEl) statusEl.textContent = "● A revelar cenário...";

  layers.forEach((l) => l.classList.remove("in"));
  // Reset pencil strokes immediately
  const strokesLayer = document.getElementById("sketch-strokes-layer");
  const bloomLayer = document.getElementById("sketch-bloom-layer");
  if (strokesLayer) strokesLayer.innerHTML = "";
  if (bloomLayer) bloomLayer.classList.remove("bloomed");

  const delays = [80, 420, 780, 1160, 1540, 1920];
  layers.forEach((layer, idx) => {
    setTimeout(() => {
      layer.classList.add("in");
      if (idx === layers.length - 1) {
        runPencilSketch(seasonKey);
      }
    }, delays[idx] || idx * 350);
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
