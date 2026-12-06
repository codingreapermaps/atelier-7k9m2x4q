// Dados editoriais da coleção Bella & Daniel (Protótipo Criativo)
const PIECES = [
  {
    id: "coracoes",
    title: "Corações com Laço de Cetim",
    cat: "Decoração",
    tag: "Assinatura • Todo o Ano",
    price: "14 € (Pack 4)",
    desc: "Corações macios feitos à mão com laço em cetim e pérola central. Perfeitos para oferecer, decorar quartos ou celebrar momentos especiais.",
    featured: true,
    orderOption: "Pack 4 Corações com Laço (14 €)",
    svg: `<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg">
      <rect width="420" height="340" fill="#efe6da"/>
      <line x1="150" y1="0" x2="150" y2="90" stroke="#b58943" stroke-width="1.5"/>
      <path d="M150 230 C150 230 85 186 85 140 C85 114 104 96 126 96 C138 96 146 102 150 110 C154 102 162 96 174 96 C196 96 215 114 215 140 C215 186 150 230 150 230 Z" fill="#d9c4a6" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 4"/>
      <path d="M150 108 C134 96, 118 100, 122 114 C125 124, 144 118, 150 112 Z" fill="#b58943"/>
      <path d="M150 108 C166 96, 182 100, 178 114 C175 124, 156 118, 150 112 Z" fill="#b58943"/>
      <circle cx="150" cy="111" r="4.5" fill="#fffaf2"/>
      <line x1="275" y1="0" x2="275" y2="128" stroke="#b58943" stroke-width="1.5"/>
      <path d="M275 256 C275 256 222 220 222 182 C222 160 238 146 256 146 C265 146 272 151 275 157 C278 151 285 146 294 146 C312 146 328 160 328 182 C328 220 275 256 275 256 Z" fill="#8f2b2b" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="275" cy="162" r="4.5" fill="#f4d9a6"/>
    </svg>`
  },
  {
    id: "estrela",
    title: "Estrela Clássica c/ Pérola",
    cat: "Sazonal",
    tag: "Edição Festiva",
    price: "15 € (Pack 4)",
    desc: "Peça artesanal com floco de neve, pérola central luminosa e contorno suave — feita à mão no nosso atelier.",
    featured: false,
    orderOption: "Pack 4 Estrelas Artesanais (15 €)",
    image: "assets/estrela.jpg"
  },
  {
    id: "coroa",
    title: "Coroa Botânica de Porta",
    cat: "Decoração",
    tag: "Peça de Destaque",
    price: "25 €",
    desc: "Guirlanda artesanal com raminhos botânicos, apliques em madeira natural e laço de cetim personalizável.",
    featured: false,
    orderOption: "Coroa Decorativa de Porta (25 €)",
    svg: `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="280" fill="#ece4d8"/>
      <circle cx="180" cy="138" r="72" fill="none" stroke="#1f382e" stroke-width="22" stroke-dasharray="18 7"/>
      <circle cx="180" cy="138" r="72" fill="none" stroke="#345a4a" stroke-width="10" stroke-dasharray="10 12"/>
      <circle cx="180" cy="68" r="7" fill="#b58943"/>
      <circle cx="235" cy="108" r="6" fill="#fffaf2"/>
      <circle cx="128" cy="176" r="6" fill="#fffaf2"/>
      <path d="M164 202 L180 232 L196 202 Z" fill="#8f2b2b"/>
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
  linen: {
    name: "Linho & Dourado",
    desc: "Feltro bege natural, laço em cetim dourado e pérola central — intemporal para oferecer em qualquer estação.",
    heart: "#d8c3a5",
    bow: "#b58943",
    dark: false
  },
  crimson: {
    name: "Vermelho Clássico & Pérola",
    desc: "Feltro vermelho profundo, laço creme e brilho subtil — pensado para Natal, Dia dos Namorados e presentes com emoção.",
    heart: "#8f2b2b",
    bow: "#e8dcc9",
    dark: false
  },
  forest: {
    name: "Verde Botânico & Madeira",
    desc: "Verde floresta elegante com detalhes naturais e ouro velho — inspirado na natureza e na estética de atelier.",
    heart: "#1f382e",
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

let activePaletteName = "Linho & Dourado";

// Preloader reveal
window.addEventListener("load", () => {
  setTimeout(() => {
    const pre = document.getElementById("preloader");
    if (pre) pre.classList.add("done");
  }, 750);
});

// Custom Magnetic Cursor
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

// Scroll-driven golden sewing thread + header shadow + parallax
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

    if (path) {
      path.style.strokeDashoffset = pathLen * (1 - progress);
    }
    if (header) {
      header.classList.toggle("scrolled", scrollY > 30);
    }
    parallaxEls.forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0;
      el.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll Reveal Observer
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

// Render Collection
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

// Swatch Studio
function initSwatches() {
  const stageCard = document.getElementById("stage-card");
  const heart = document.getElementById("stage-heart");
  const bowL = document.getElementById("stage-bow-l");
  const bowR = document.getElementById("stage-bow-r");
  const title = document.getElementById("stage-title");
  const desc = document.getElementById("stage-desc");

  document.querySelectorAll("[data-swatch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.swatch;
      const sw = SWATCHES[key];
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

// Order Drawer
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
  document.getElementById("btn-hero-custom").addEventListener("click", () => openDrawer());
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

// Filters
function initFilters() {
  document.querySelectorAll("#collection-filters .fpill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#collection-filters .fpill").forEach((b) => b.classList.toggle("active", b === btn));
      renderCollection(btn.dataset.cat);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCursor();
  initScrollEffects();
  renderCollection("all");
  initFilters();
  initSwatches();
  initOrderDrawer();
});
