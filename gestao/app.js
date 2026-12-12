const STORAGE_KEY = "bella_daniel_atelier_v5";

const TAB_META = {
  overview: {
    title: "Visão Geral",
    subtitle: "Centro de comando global — Finanças, Stock, Compras, Moldes e Legal."
  },
  orders: {
    title: "Encomendas do Site",
    subtitle: "Encomendas recebidas online (MB WAY / WhatsApp) e configuração de pagamentos da loja."
  },
  finance: {
    title: "Finanças & Despesas",
    subtitle: "Faturação, registo de despesas reais, lucro líquido e medidor de IVA (15.000 €)."
  },
  present: {
    title: "Peças & Stock",
    subtitle: "Decoração, acessórios, casa e artigos sazonais para faturar o ano todo."
  },
  checklist: {
    title: "Checklist & Plano",
    subtitle: "Passo a passo organizado desde as primeiras vendas até ao atelier de alfaiataria."
  },
  shopping: {
    title: "Lista de Compras & Orçamento",
    subtitle: "Alternem facilmente entre o kit inicial (Presente) e o atelier futuro (Alfaiataria)."
  },
  patterns: {
    title: "Futuro: Guia de Moldes",
    subtitle: "Progressão recomendada de peças de alfaiataria para quando avançarem para vestuário."
  },
  business: {
    title: "Preçário & Clientes",
    subtitle: "Calculadora de preço de peça, custos fixos mensais e fichas de clientes/medidas."
  },
  legal: {
    title: "Guia: Abrir Atividade (PT)",
    subtitle: "Passo a passo simplificado para faturar de forma legal e segura em Portugal."
  }
};

const SUPABASE_URL = "https://trqrqpclbxtnjzpljpay.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_wQ8_L_BFNSx2knpkDC8lBA_bv8XfVr7";

let state = loadState();
let shopPhaseFilter = "Presente";
let supabaseClient = null;
let currentUser = null;
let authMode = "login"; // "login" | "signup"
let saveTimer = null;

function setSaveIndicator(text) {
  const ind = document.getElementById("save-indicator");
  if (ind) ind.textContent = text;
}

async function initBackendSync() {
  if (!window.supabase || !window.supabase.createClient) {
    setSaveIndicator("● Modo offline");
    return;
  }

  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

  try {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error || !data.session) {
      showLoginScreen();
      return;
    }
    await onSupabaseSignedIn(data.session.user);
  } catch (e) {
    console.warn("Erro ao verificar sessão Supabase:", e);
    showLoginScreen();
  }
}

function showLoginScreen() {
  document.getElementById("login-overlay").classList.remove("hidden");
}

async function onSupabaseSignedIn(user) {
  // Confirmar que o utilizador pertence aos 2 membros autorizados do atelier
  const { data: member } = await supabaseClient
    .from("workspace_members")
    .select("display_name")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!member) {
    const errEl = document.getElementById("login-error");
    errEl.textContent = "Esta conta não tem permissão para aceder ao atelier Bella & Daniel.";
    errEl.classList.remove("hidden");
    await supabaseClient.auth.signOut();
    showLoginScreen();
    return;
  }

  currentUser = {
    id: user.id,
    email: user.email,
    displayName: member.display_name || user.email.split("@")[0]
  };

  document.getElementById("login-overlay").classList.add("hidden");
  const logoutBtn = document.getElementById("btn-logout");
  if (logoutBtn) logoutBtn.classList.remove("hidden");
  setSaveIndicator(`● Supabase (${currentUser.displayName})`);

  await pullFromDatabase();

  // Auto-sync ao voltar para a aba/app no telemóvel
  if (!onSupabaseSignedIn._boundVis) {
    onSupabaseSignedIn._boundVis = true;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && supabaseClient && currentUser && !saveTimer) {
        pullFromDatabase();
      }
    });
  }
}

async function pullFromDatabase() {
  if (!supabaseClient || !currentUser) return;
  try {
    const [
      productsRes,
      salesRes,
      expensesRes,
      shoppingRes,
      checklistRes,
      patternsRes,
      fixedRes,
      clientsRes,
      notesRes,
      legalRes
    ] = await Promise.all([
      supabaseClient.from("products").select("*").order("sort_order", { ascending: true }),
      supabaseClient.from("sales").select("*").order("sort_order", { ascending: true }),
      supabaseClient.from("expenses").select("*").order("sort_order", { ascending: true }),
      supabaseClient.from("shopping_items").select("*").order("sort_order", { ascending: true }),
      supabaseClient.from("checklist_items").select("*").order("sort_order", { ascending: true }),
      supabaseClient.from("patterns").select("*").order("sort_order", { ascending: true }),
      supabaseClient.from("fixed_costs").select("*").order("sort_order", { ascending: true }),
      supabaseClient.from("clients").select("*").order("sort_order", { ascending: true }),
      supabaseClient.from("notes").select("*").order("sort_order", { ascending: true }),
      supabaseClient.from("legal_steps").select("*").order("sort_order", { ascending: true })
    ]);

    const products = productsRes.data || [];
    const shopping = shoppingRes.data || [];
    const checklist = checklistRes.data || [];
    const patterns = patternsRes.data || [];

    const isEmpty = !products.length && !shopping.length && !checklist.length && !patterns.length;
    if (isEmpty) {
      // Primeira vez na BD: envia os dados iniciais para o PostgreSQL
      await pushToDatabase();
      return;
    }

    state = {
      ...structuredClone(DEFAULT_DATA),
      presentProducts: products.map((r) => ({
        id: r.id,
        name: r.name,
        cat: r.cat,
        skill: r.skill,
        cost: Number(r.cost),
        price: Number(r.price),
        stock: r.stock,
        materials: r.materials,
        image: r.image,
        tip: r.tip,
        status: r.status
      })),
      sales: (salesRes.data || []).map((r) => ({
        id: r.id,
        date: r.sale_date,
        buyer: r.buyer,
        productId: r.product_id,
        productName: r.product_name,
        qty: r.qty,
        unitCost: Number(r.unit_cost),
        total: Number(r.total),
        method: r.method,
        paid: r.paid,
        invoiced: r.invoiced
      })),
      expenses: (expensesRes.data || []).map((r) => ({
        id: r.id,
        date: r.exp_date,
        desc: r.description,
        cat: r.cat,
        amount: Number(r.amount),
        who: r.paid_by,
        nif: r.has_nif
      })),
      shopping: shopping.map((r) => ({
        id: r.id,
        phase: r.phase,
        name: r.name,
        cat: r.cat,
        tier: r.tier,
        qty: r.qty,
        price: Number(r.price),
        note: r.note,
        bought: r.bought
      })),
      checklist: checklist.map((r) => ({
        id: r.id,
        phase: r.phase,
        cat: r.cat,
        title: r.title,
        detail: r.detail,
        owner: r.owner,
        priority: r.priority,
        done: r.done
      })),
      patterns: patterns.map((r) => ({
        id: r.id,
        name: r.name,
        level: r.level,
        fabric: r.fabric,
        hours: r.hours,
        measures: r.measures,
        tip: r.tip,
        status: r.status
      })),
      fixedCosts: (fixedRes.data || []).map((r) => ({
        id: r.id,
        name: r.name,
        amount: Number(r.amount)
      })),
      clients: (clientsRes.data || []).map((r) => ({
        id: r.id,
        name: r.name,
        piece: r.piece,
        measures: r.measures,
        status: r.status,
        price: Number(r.price)
      })),
      notes: (notesRes.data || []).map((r) => ({
        id: r.id,
        text: r.text,
        author: r.author,
        date: r.note_date
      })),
      legalSteps: (legalRes.data || []).length
        ? legalRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            desc: r.description,
            done: r.done
          }))
        : structuredClone(DEFAULT_DATA.legalSteps)
    };

    renderAll();
    loadWebOrdersAndSettings();
  } catch (e) {
    console.warn("Erro ao sincronizar com Supabase:", e);
  }
}

async function syncTable(tableName, rows) {
  const { data: existing } = await supabaseClient.from(tableName).select("id");
  const currentIds = new Set(rows.map((r) => r.id));
  const toDelete = (existing || []).map((r) => r.id).filter((id) => !currentIds.has(id));

  if (toDelete.length) {
    const { error: delErr } = await supabaseClient.from(tableName).delete().in("id", toDelete);
    if (delErr) throw delErr;
  }
  if (rows.length) {
    const { error: upErr } = await supabaseClient.from(tableName).upsert(rows, { onConflict: "id" });
    if (upErr) throw upErr;
  }
}

async function pushToDatabase() {
  if (!supabaseClient || !currentUser) return;
  try {
    setSaveIndicator("● A gravar na BD...");

    await Promise.all([
      syncTable(
        "products",
        (state.presentProducts || []).map((p, i) => ({
          id: p.id,
          name: p.name || "",
          cat: p.cat || "Decoração",
          skill: p.skill || "",
          cost: Number(p.cost) || 0,
          price: Number(p.price) || 0,
          stock: Math.max(0, Number(p.stock) || 0),
          materials: p.materials || "",
          image: p.image || "",
          tip: p.tip || "",
          status: p.status || "Por testar",
          sort_order: i
        }))
      ),
      syncTable(
        "sales",
        (state.sales || []).map((s, i) => ({
          id: s.id,
          sale_date: s.date || "",
          buyer: s.buyer || "",
          product_id: s.productId || "__custom__",
          product_name: s.productName || "",
          qty: Math.max(1, Number(s.qty) || 1),
          unit_cost: Number(s.unitCost) || 0,
          total: Number(s.total) || 0,
          method: s.method || "MB WAY",
          paid: s.paid || "Pago",
          invoiced: s.invoiced || "Não",
          sort_order: i
        }))
      ),
      syncTable(
        "expenses",
        (state.expenses || []).map((ex, i) => ({
          id: ex.id,
          exp_date: ex.date || "",
          description: ex.desc || "",
          cat: ex.cat || "Materiais",
          amount: Number(ex.amount) || 0,
          paid_by: ex.who || "Conta Projeto",
          has_nif: ex.nif || "Sim",
          sort_order: i
        }))
      ),
      syncTable(
        "shopping_items",
        (state.shopping || []).map((s, i) => ({
          id: s.id,
          phase: s.phase || "Futuro",
          name: s.name || "",
          cat: s.cat || "Artesanato & Decoração",
          tier: s.tier || "Essencial",
          qty: Math.max(1, Number(s.qty) || 1),
          price: Number(s.price) || 0,
          note: s.note || "",
          bought: Boolean(s.bought),
          sort_order: i
        }))
      ),
      syncTable(
        "checklist_items",
        (state.checklist || []).map((c, i) => ({
          id: c.id,
          phase: c.phase || "Futuro",
          cat: c.cat || "Geral",
          title: c.title || "",
          detail: c.detail || "",
          owner: c.owner || "Ambos",
          priority: c.priority || "Média",
          done: Boolean(c.done),
          sort_order: i
        }))
      ),
      syncTable(
        "patterns",
        (state.patterns || []).map((p, i) => ({
          id: p.id,
          name: p.name || "",
          level: p.level || "",
          fabric: p.fabric || "",
          hours: p.hours || "",
          measures: p.measures || "",
          tip: p.tip || "",
          status: p.status || "Por estudar",
          sort_order: i
        }))
      ),
      syncTable(
        "fixed_costs",
        (state.fixedCosts || []).map((f, i) => ({
          id: f.id,
          name: f.name || "",
          amount: Number(f.amount) || 0,
          sort_order: i
        }))
      ),
      syncTable(
        "clients",
        (state.clients || []).map((c, i) => ({
          id: c.id,
          name: c.name || "",
          piece: c.piece || "",
          measures: c.measures || "",
          status: c.status || "Orçamento",
          price: Number(c.price) || 0,
          sort_order: i
        }))
      ),
      syncTable(
        "notes",
        (state.notes || []).map((n, i) => ({
          id: n.id,
          text: n.text || "",
          author: n.author || "Ambos",
          note_date: n.date || "",
          sort_order: i
        }))
      ),
      syncTable(
        "legal_steps",
        (state.legalSteps || []).map((l, i) => ({
          id: l.id,
          title: l.title || "",
          description: l.desc || "",
          done: Boolean(l.done),
          sort_order: i
        }))
      )
    ]);

    setSaveIndicator(`● Supabase (${currentUser.displayName})`);
  } catch (e) {
    console.error("Erro ao gravar na BD Supabase:", e);
    setSaveIndicator("● Erro ao sincronizar BD");
    showToast("Erro ao gravar na base de dados.");
  }
}

function initAuthEvents() {
  const tabLogin = document.getElementById("tab-auth-login");
  const tabSignup = document.getElementById("tab-auth-signup");
  const nameWrap = document.getElementById("login-name-wrap");
  const submitBtn = document.getElementById("login-submit-btn");
  const errEl = document.getElementById("login-error");
  const infoEl = document.getElementById("login-info");

  function setAuthMode(mode) {
    authMode = mode;
    tabLogin.classList.toggle("active", mode === "login");
    tabSignup.classList.toggle("active", mode === "signup");
    nameWrap.classList.toggle("hidden", mode !== "signup");
    submitBtn.textContent = mode === "signup" ? "Criar Conta" : "Entrar no Painel";
    errEl.classList.add("hidden");
    infoEl.classList.add("hidden");
  }

  if (tabLogin && tabSignup) {
    tabLogin.addEventListener("click", () => setAuthMode("login"));
    tabSignup.addEventListener("click", () => setAuthMode("signup"));
  }

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      errEl.classList.add("hidden");
      infoEl.classList.add("hidden");
      if (!supabaseClient) return;

      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-pass").value;

      if (authMode === "signup") {
        const displayName = document.getElementById("login-display-name").value;
        const { data, error } = await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin + window.location.pathname,
            data: { display_name: displayName }
          }
        });
        if (error) {
          errEl.textContent = error.message;
          errEl.classList.remove("hidden");
          return;
        }
        if (data.session && data.user) {
          document.getElementById("login-pass").value = "";
          await onSupabaseSignedIn(data.user);
          showToast(`Conta criada! Bem-vindo(a), ${displayName}!`);
        } else {
          infoEl.textContent = "Conta criada! Confirma o link no teu email e depois entra aqui.";
          infoEl.classList.remove("hidden");
          setAuthMode("login");
        }
      } else {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) {
          errEl.textContent = error.message.toLowerCase().includes("not confirmed")
            ? "Email ainda por confirmar. Confirma o utilizador no Supabase Dashboard ou no link do email."
            : "Email ou palavra-passe incorretos.";
          errEl.classList.remove("hidden");
          return;
        }
        document.getElementById("login-pass").value = "";
        await onSupabaseSignedIn(data.user);
        showToast(`Bem-vindo(a), ${currentUser.displayName}!`);
      }
    });
  }

  const logoutBtn = document.getElementById("btn-logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      if (supabaseClient) await supabaseClient.auth.signOut();
      currentUser = null;
      logoutBtn.classList.add("hidden");
      showLoginScreen();
    });
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const merged = {
        ...structuredClone(DEFAULT_DATA),
        ...parsed
      };
      if (!Array.isArray(merged.sales)) merged.sales = [];
      if (!Array.isArray(merged.expenses)) merged.expenses = [];
      if (!Array.isArray(merged.legalSteps)) merged.legalSteps = structuredClone(DEFAULT_DATA.legalSteps);
      merged.presentProducts = (merged.presentProducts || []).map((p) => ({
        stock: 0,
        ...p
      }));
      return merged;
    }
  } catch (e) {
    console.warn("Erro ao carregar dados guardados:", e);
  }
  return structuredClone(DEFAULT_DATA);
}

function saveState(msg) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (supabaseClient && currentUser) {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        saveTimer = null;
        pushToDatabase();
      }, 300);
    } else {
      setSaveIndicator("● Guardado agora");
      setTimeout(() => {
        setSaveIndicator("● Guardado");
      }, 1500);
    }
    if (msg) showToast(msg);
  } catch (e) {
    console.error("Erro ao guardar:", e);
  }
}

function showToast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

function fmtEUR(val) {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(Number(val) || 0);
}

function fmtEUR2(val) {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(val) || 0);
}

function uid(prefix) {
  return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Navigation (Desktop sidebar + Mobile bottom bar + Quick tiles)
function switchTab(tab) {
  document.querySelectorAll(".nav-item, .mnav-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
  const target = document.getElementById("tab-" + tab);
  if (target) target.classList.add("active");
  document.getElementById("page-title").textContent = TAB_META[tab].title;
  document.getElementById("page-subtitle").textContent = TAB_META[tab].subtitle;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initNav() {
  document.querySelectorAll(".nav-item, .mnav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-jump]").forEach((tile) => {
    tile.addEventListener("click", () => switchTab(tile.dataset.jump));
  });

  // Mobile "Mais" drawer
  const moreModal = document.getElementById("more-modal");
  const openMore = document.getElementById("btn-open-more");
  const closeMore = document.getElementById("btn-close-more");
  if (openMore && moreModal) {
    openMore.addEventListener("click", () => moreModal.classList.remove("hidden"));
  }
  if (closeMore && moreModal) {
    closeMore.addEventListener("click", () => moreModal.classList.add("hidden"));
  }
  if (moreModal) {
    moreModal.addEventListener("click", (e) => {
      if (e.target === moreModal) moreModal.classList.add("hidden");
    });
    moreModal.querySelectorAll("[data-more-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        moreModal.classList.add("hidden");
        switchTab(btn.dataset.moreTab);
      });
    });
  }

  // Mobile sync modal
  const syncModal = document.getElementById("sync-modal");
  const openBtn = document.getElementById("btn-open-sync");
  const closeBtn = document.getElementById("btn-close-sync");
  if (openBtn && syncModal) {
    openBtn.addEventListener("click", () => syncModal.classList.remove("hidden"));
  }
  if (closeBtn && syncModal) {
    closeBtn.addEventListener("click", () => syncModal.classList.add("hidden"));
  }
  if (syncModal) {
    syncModal.addEventListener("click", (e) => {
      if (e.target === syncModal) syncModal.classList.add("hidden");
    });
  }
}

// Render All
function renderAll() {
  renderOverview();
  renderFinance();
  renderPresent();
  renderChecklist();
  renderShopping();
  renderPatterns();
  renderBusiness();
  renderLegal();
  updateBadges();
}

function renderLegal() {
  const container = document.getElementById("legal-steps-list");
  if (!container) return;
  container.innerHTML = state.legalSteps
    .map(
      (s) => `
      <label class="legal-step-card ${s.done ? "done" : ""}">
        <input type="checkbox" data-toggle-legal="${s.id}" ${s.done ? "checked" : ""} />
        <div>
          <h4>${escapeHtml(s.title)}</h4>
          <p>${escapeHtml(s.desc)}</p>
        </div>
      </label>`
    )
    .join("");
}

function updateBadges() {
  const totalCheck = state.checklist.length;
  const doneCheck = state.checklist.filter((c) => c.done).length;
  const pct = totalCheck ? Math.round((doneCheck / totalCheck) * 100) : 0;
  document.getElementById("badge-checklist").textContent = pct + "%";

  const presentRemaining = state.shopping
    .filter((s) => s.phase === "Presente" && !s.bought)
    .reduce((acc, s) => acc + s.qty * s.price, 0);
  document.getElementById("badge-shopping").textContent = fmtEUR(presentRemaining);

  const activePresent = state.presentProducts.filter(
    (p) => p.status === "A produzir" || p.status === "À venda"
  ).length;
  document.getElementById("badge-present").textContent = `${activePresent}/${state.presentProducts.length}`;

  const readyPatterns = state.patterns.filter(
    (p) => p.status === "Molde Base Pronto" || p.status === "Pronto p/ Venda"
  ).length;
  document.getElementById("badge-patterns").textContent = `${readyPatterns}/${state.patterns.length}`;

  const fin = calcSalesStats();
  const badgeFin = document.getElementById("badge-finance");
  if (badgeFin) badgeFin.textContent = fmtEUR(fin.realNetProfit);
}

// 1. OVERVIEW
function renderOverview() {
  const fin = calcSalesStats();
  const realProfitEl = document.getElementById("kpi-real-profit");
  if (realProfitEl) {
    realProfitEl.textContent = fmtEUR2(fin.realNetProfit);
    realProfitEl.style.color = fin.realNetProfit < 0 ? "var(--danger)" : "";
  }
  const realFlowEl = document.getElementById("kpi-real-flow");
  if (realFlowEl) {
    realFlowEl.textContent = `Faturado ${fmtEUR(fin.totalRevenue)} − Despesas ${fmtEUR(fin.totalExpenses)}`;
  }

  const vatPct = Math.min(100, Math.round((fin.totalRevenue / 15000) * 100));
  const vatPctEl = document.getElementById("kpi-vat-pct");
  if (vatPctEl) vatPctEl.textContent = vatPct + "%";
  const vatBarEl = document.getElementById("kpi-vat-bar");
  if (vatBarEl) vatBarEl.style.width = vatPct + "%";
  const vatSubEl = document.getElementById("kpi-vat-sub");
  if (vatSubEl) {
    const left = Math.max(0, 15000 - fin.totalRevenue);
    vatSubEl.textContent = left > 0 ? `Faltam ${fmtEUR(left)} de margem` : "Limite de 15.000 € atingido!";
  }

  const totalCheck = state.checklist.length;
  const doneCheck = state.checklist.filter((c) => c.done).length;
  const checkPct = totalCheck ? Math.round((doneCheck / totalCheck) * 100) : 0;

  document.getElementById("kpi-checklist").textContent = checkPct + "%";
  document.getElementById("kpi-checklist-bar").style.width = checkPct + "%";
  document.getElementById("kpi-checklist-sub").textContent = `${doneCheck} de ${totalCheck} tarefas concluídas`;

  const presentBudget = state.shopping
    .filter((s) => s.phase === "Presente")
    .reduce((a, s) => a + s.qty * s.price, 0);
  const futureEssential = state.shopping
    .filter((s) => s.phase === "Futuro" && s.tier === "Essencial")
    .reduce((a, s) => a + s.qty * s.price, 0);
  document.getElementById("kpi-present-budget").textContent = fmtEUR(presentBudget);
  document.getElementById("kpi-present-sub").textContent = `Alfaiataria essencial: ${fmtEUR(futureEssential)}`;

  // Roadmap
  const roadmapEl = document.getElementById("roadmap-list");
  roadmapEl.innerHTML = state.roadmap
    .map(
      (step) => `
      <div class="roadmap-step ${step.phase === "Presente" ? "done" : ""}">
        <div class="roadmap-num">${step.num}</div>
        <div class="roadmap-body">
          <h4>${escapeHtml(step.title)}</h4>
          <p>${escapeHtml(step.desc)}</p>
        </div>
      </div>`
    )
    .join("");

  // Notes
  const notesEl = document.getElementById("notes-list");
  if (!state.notes.length) {
    notesEl.innerHTML = `<p class="muted">Sem notas ainda. Adicionem ideias ou lembretes acima!</p>`;
  } else {
    notesEl.innerHTML = state.notes
      .map(
        (n) => `
        <div class="note-item">
          <div>
            <div>${escapeHtml(n.text)}</div>
            <div class="note-meta">
              <span class="pill pill-owner">${escapeHtml(n.author)}</span>
              <span>${escapeHtml(n.date)}</span>
            </div>
          </div>
          <button class="btn-icon" data-del-note="${n.id}" title="Apagar nota">✕</button>
        </div>`
      )
      .join("");
  }
}

// 1B. PRESENTE (NATAL & DIA-A-DIA) + INVENTÁRIO
const PRESENT_STATUSES = ["Por testar", "A produzir", "À venda"];

function calcSalesStats() {
  const paidSales = state.sales.filter((s) => s.paid === "Pago");
  const pendingSales = state.sales.filter((s) => s.paid !== "Pago");
  const totalRevenue = state.sales.reduce((a, s) => a + (Number(s.total) || 0), 0);
  const paidRevenue = paidSales.reduce((a, s) => a + (Number(s.total) || 0), 0);
  const pendingRevenue = pendingSales.reduce((a, s) => a + (Number(s.total) || 0), 0);
  const totalUnits = state.sales.reduce((a, s) => a + (Number(s.qty) || 0), 0);
  const totalCost = state.sales.reduce((a, s) => a + (Number(s.unitCost) || 0) * (Number(s.qty) || 0), 0);
  const totalExpenses = (state.expenses || []).reduce((a, ex) => a + (Number(ex.amount) || 0), 0);
  const profit = Math.max(0, totalRevenue - totalCost);
  const realNetProfit = totalRevenue - totalExpenses;
  const fund = Math.max(0, realNetProfit) * 0.5;
  const irsBase = totalRevenue * 0.15;
  const totalStock = state.presentProducts.reduce((a, p) => a + (Number(p.stock) || 0), 0);
  return {
    totalRevenue,
    paidRevenue,
    pendingRevenue,
    totalUnits,
    totalExpenses,
    profit,
    realNetProfit,
    fund,
    irsBase,
    totalStock
  };
}

// Visual SVG Preview + Smart Pinterest Inspiration generator
function getProductSvgPreview(p) {
  const txt = ((p.name || "") + " " + (p.cat || "")).toLowerCase();

  // Coroa / Guirlanda
  if (txt.includes("coroa") || txt.includes("guirlanda")) {
    return `<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="155" fill="#f3ece1"/>
      <circle cx="160" cy="78" r="46" fill="none" stroke="#2d4f3e" stroke-width="16" stroke-dasharray="14 6"/>
      <circle cx="160" cy="78" r="46" fill="none" stroke="#3e6b54" stroke-width="8" stroke-dasharray="8 10"/>
      <circle cx="160" cy="34" r="6" fill="#b5453a"/>
      <circle cx="196" cy="54" r="5" fill="#d4af6a"/>
      <circle cx="124" cy="100" r="5" fill="#d4af6a"/>
      <circle cx="192" cy="108" r="6" fill="#b5453a"/>
      <path d="M148 118 L160 138 L172 118 Z" fill="#b5453a"/>
      <text x="160" y="148" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#7a7165">Preview ilustrativo • toque em 📷 para foto real</text>
    </svg>`;
  }

  // Porta-guardanapos / Mesa
  if (txt.includes("guardanapo") || txt.includes("mesa")) {
    return `<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="155" fill="#f4eee5"/>
      <rect x="85" y="42" width="150" height="62" rx="12" fill="#e6dccb" stroke="#cbbca4" stroke-width="2"/>
      <rect x="148" y="34" width="24" height="78" rx="6" fill="#b0833c"/>
      <circle cx="160" cy="73" r="10" fill="#faf7f2" stroke="#8f6729" stroke-width="2"/>
      <circle cx="160" cy="73" r="3" fill="#b0833c"/>
      <text x="160" y="140" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#7a7165">Preview ilustrativo • toque em 📷 para foto real</text>
    </svg>`;
  }

  // Porta-chaves
  if (txt.includes("porta-chaves") || txt.includes("chave")) {
    return `<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="155" fill="#f3ede3"/>
      <circle cx="160" cy="36" r="14" fill="none" stroke="#8f6729" stroke-width="4"/>
      <line x1="160" y1="50" x2="160" y2="66" stroke="#8f6729" stroke-width="3"/>
      <path d="M160 116 C160 116 126 94 126 76 C126 65 135 58 145 58 C152 58 157 62 160 67 C163 62 168 58 175 58 C185 58 194 65 194 76 C194 94 160 116 160 116 Z" fill="#b5453a" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="160" cy="83" r="4" fill="#f4d9a6"/>
      <text x="160" y="142" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#7a7165">Preview ilustrativo • toque em 📷 para foto real</text>
    </svg>`;
  }

  // Scrunchies / Cabelo
  if (txt.includes("scrunchie") || txt.includes("cabelo") || txt.includes("elástico")) {
    return `<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="155" fill="#f5efe6"/>
      <circle cx="135" cy="74" r="34" fill="none" stroke="#c99b52" stroke-width="18" stroke-dasharray="12 4"/>
      <circle cx="185" cy="74" r="30" fill="none" stroke="#2d4f3e" stroke-width="16" stroke-dasharray="10 4"/>
      <text x="160" y="142" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#7a7165">Preview ilustrativo • toque em 📷 para foto real</text>
    </svg>`;
  }

  // Tote bag / Bolsa / Almofada
  if (txt.includes("tote") || txt.includes("bolsa") || txt.includes("almofada")) {
    return `<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="155" fill="#f2ece2"/>
      <path d="M138 50 C138 24 182 24 182 50" fill="none" stroke="#8f6729" stroke-width="4"/>
      <rect x="122" y="48" width="76" height="72" rx="6" fill="#ebe2d2" stroke="#b8a88e" stroke-width="2"/>
      <text x="160" y="89" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#5c5347">B&amp;D</text>
      <text x="160" y="142" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#7a7165">Preview ilustrativo • toque em 📷 para foto real</text>
    </svg>`;
  }

  // Enfeites / Feltro / Default
  return `<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="155" fill="#f3ece1"/>
    <line x1="115" y1="16" x2="115" y2="44" stroke="#b0833c" stroke-width="2"/>
    <polygon points="115,40 123,62 146,62 127,76 134,98 115,84 96,98 103,76 84,62 107,62" fill="#d9c6a5" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>
    <line x1="205" y1="16" x2="205" y2="50" stroke="#b0833c" stroke-width="2"/>
    <path d="M205 104 C205 104 176 84 176 68 C176 58 184 52 192 52 C198 52 203 56 205 60 C207 56 212 52 218 52 C226 52 234 58 234 68 C234 84 205 104 205 104 Z" fill="#2d4f3e" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>
    <circle cx="115" cy="68" r="3.5" fill="#b0833c"/>
    <circle cx="205" cy="75" r="3.5" fill="#f4d9a6"/>
    <text x="160" y="142" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#7a7165">Preview ilustrativo • toque em 📷 para foto real</text>
  </svg>`;
}

function getPinterestSuggestions(p) {
  const cleanName = (p.name || "").replace(/\([^)]*\)/g, "").trim();
  const txt = (cleanName + " " + (p.cat || "")).toLowerCase();

  let suggestions = [];
  if (txt.includes("feltro") || txt.includes("enfeite") || txt.includes("pendente")) {
    suggestions = [
      { label: "Feltro minimalista", q: "handmade felt ornaments minimalist aesthetic" },
      { label: "Moldes simples", q: "felt star heart ornament pattern DIY" },
      { label: "Embalagem bonita", q: "handmade craft packaging ideas minimal" }
    ];
  } else if (txt.includes("coroa") || txt.includes("guirlanda")) {
    suggestions = [
      { label: "Coroas modernas", q: "minimalist handmade door wreath DIY" },
      { label: "Com madeira e fita", q: "rustic ribbon wood wreath craft" },
      { label: "Ideias sazonais", q: "all season handmade wreath aesthetic" }
    ];
  } else if (txt.includes("guardanapo") || txt.includes("mesa")) {
    suggestions = [
      { label: "Porta-guardanapos", q: "handmade napkin rings ribbon wood DIY" },
      { label: "Mesa elegante", q: "minimalist table setting handmade decor" }
    ];
  } else if (txt.includes("porta-chaves") || txt.includes("chave")) {
    suggestions = [
      { label: "Porta-chaves feltro", q: "handmade felt keychain aesthetic DIY" },
      { label: "Lembranças p/ venda", q: "personalized handmade keychain gift" }
    ];
  } else if (txt.includes("scrunchie") || txt.includes("cabelo")) {
    suggestions = [
      { label: "Scrunchies cetim", q: "satin scrunchies handmade sewing aesthetic" },
      { label: "Como embalar", q: "scrunchie packaging card ideas small business" }
    ];
  } else if (txt.includes("tote") || txt.includes("bolsa") || txt.includes("almofada")) {
    suggestions = [
      { label: "Tote bags simples", q: "minimalist handmade linen tote bag DIY" },
      { label: "Almofadas artesanais", q: "handmade linen cushion cover sewing" }
    ];
  } else {
    suggestions = [
      { label: `Ideias: ${cleanName.slice(0, 22)}`, q: `${cleanName} artesanal handmade DIY` },
      { label: "Estilo minimalista", q: `${cleanName} minimalist aesthetic design` },
      { label: "Fotos & embalagem", q: `handmade ${p.cat || "craft"} packaging photography` }
    ];
  }

  return suggestions
    .map((s) => {
      const url = `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(s.q)}`;
      return `<a class="inspo-chip" href="${url}" target="_blank" rel="noopener noreferrer">📌 ${escapeHtml(s.label)}</a>`;
    })
    .join("");
}

function renderPresent() {
  const stats = calcSalesStats();
  document.getElementById("pres-kpi-stock").textContent = stats.totalStock;
  document.getElementById("pres-kpi-revenue").textContent = fmtEUR2(stats.totalRevenue);
  document.getElementById("pres-kpi-sales-count").textContent = `${state.sales.length} vendas registadas`;
  document.getElementById("pres-kpi-profit").textContent = fmtEUR2(stats.profit);
  document.getElementById("pres-kpi-fund").textContent = fmtEUR2(stats.fund);

  const catFilter = document.getElementById("filter-present-cat").value;
  const filtered = state.presentProducts.filter(
    (p) => catFilter === "all" || p.cat === catFilter
  );

  const grid = document.getElementById("present-grid");
  if (!filtered.length) {
    grid.innerHTML = `<p class="muted">Sem peças nesta categoria.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const profit = (Number(p.price) || 0) - (Number(p.cost) || 0);
      const pillClass =
        p.cat === "Sazonal / Festivo"
          ? "pill-alta"
          : p.cat === "Decoração"
          ? "pill-owner"
          : "pill-media";
      const stock = Number(p.stock) || 0;
      const previewInner = p.image
        ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />`
        : getProductSvgPreview(p);

      return `
        <article class="pattern-card">
          <div class="product-preview">
            ${previewInner}
            <button type="button" class="btn-photo-upload" data-upload-photo="${p.id}">📷 ${p.image ? "Trocar foto" : "Foto"}</button>
          </div>
          <div class="pattern-top">
            <div>
              <span class="pill ${pillClass}" style="margin-bottom:6px;">${escapeHtml(p.cat)} • ${escapeHtml(p.skill)}</span>
              <h4>${escapeHtml(p.name)}</h4>
            </div>
            <button class="btn-icon" data-del-present="${p.id}" title="Apagar peça">✕</button>
          </div>
          <div class="stock-bar">
            <div class="stock-controls">
              <span class="tiny-note" style="margin:0;font-weight:600;">Stock:</span>
              <button type="button" class="stock-btn" data-stock-dec="${p.id}" aria-label="Diminuir stock">−</button>
              <span class="stock-count">${stock}</span>
              <button type="button" class="stock-btn" data-stock-inc="${p.id}" aria-label="Aumentar stock">+</button>
            </div>
            <button type="button" class="btn btn-sell" data-sell-product="${p.id}">Vender</button>
          </div>
          <div class="inspo-box">
            <span class="inspo-label">Inspiração de Design (Pinterest)</span>
            <div class="inspo-chips">${getPinterestSuggestions(p)}</div>
          </div>
          <div class="pattern-meta">
            <div class="inline-price-edit">
              <strong>Custo (€) → Venda (€)</strong>
              <div class="inline-price-inputs">
                <input type="number" step="0.5" min="0" value="${Number(p.cost) || 0}" data-present-cost="${p.id}" aria-label="Custo de produção" />
                <span>→</span>
                <input type="number" step="0.5" min="0" value="${Number(p.price) || 0}" data-present-price="${p.id}" aria-label="Preço de venda no site" />
              </div>
            </div>
            <div><strong>Lucro / Peça</strong><span style="color:var(--forest);font-weight:700;">+${fmtEUR2(profit)}</span></div>
          </div>
          ${p.materials ? `<div class="tiny-note" style="margin-top:0;"><strong>Materiais:</strong> ${escapeHtml(p.materials)}</div>` : ""}
          <p class="pattern-tip">${escapeHtml(p.tip)}</p>
          <div class="pattern-footer">
            <span class="tiny-note" style="margin:0;">Estado:</span>
            <select data-present-status="${p.id}">
              ${PRESENT_STATUSES.map(
                (st) => `<option value="${st}" ${p.status === st ? "selected" : ""}>${st}</option>`
              ).join("")}
            </select>
          </div>
        </article>`;
    })
    .join("");
}

// 2. CHECKLIST
function renderChecklist() {
  const phaseFilter = document.getElementById("filter-check-phase").value;
  const catFilter = document.getElementById("filter-check-cat").value;
  const ownerFilter = document.getElementById("filter-check-owner").value;
  const statusFilter = document.getElementById("filter-check-status").value;

  const filtered = state.checklist.filter((item) => {
    const itemPhase = item.phase || "Futuro";
    if (phaseFilter !== "all" && itemPhase !== phaseFilter) return false;
    if (catFilter !== "all" && item.cat !== catFilter) return false;
    if (ownerFilter !== "all" && item.owner !== ownerFilter) return false;
    if (statusFilter === "pending" && item.done) return false;
    if (statusFilter === "done" && !item.done) return false;
    return true;
  });

  const groups = {};
  filtered.forEach((item) => {
    if (!groups[item.cat]) groups[item.cat] = [];
    groups[item.cat].push(item);
  });

  const container = document.getElementById("checklist-container");
  const cats = Object.keys(groups);
  if (!cats.length) {
    container.innerHTML = `<p class="muted">Nenhuma tarefa corresponde aos filtros selecionados.</p>`;
    return;
  }

  container.innerHTML = cats
    .map((cat) => {
      const items = groups[cat];
      const done = items.filter((i) => i.done).length;
      return `
        <div>
          <div class="check-group-title">
            <span>${escapeHtml(cat)}</span>
            <span class="check-group-count">${done}/${items.length} concluídas</span>
          </div>
          ${items
            .map((item) => {
              const prioClass =
                item.priority === "Alta"
                  ? "pill-alta"
                  : item.priority === "Média"
                  ? "pill-media"
                  : "pill-baixa";
              return `
                <div class="check-item ${item.done ? "done" : ""}">
                  <input type="checkbox" data-toggle-check="${item.id}" ${item.done ? "checked" : ""} />
                  <div class="check-body">
                    <div class="check-title">${escapeHtml(item.title)}</div>
                    ${item.detail ? `<div class="check-detail">${escapeHtml(item.detail)}</div>` : ""}
                  </div>
                  <div class="check-tags">
                    <span class="pill pill-owner">${escapeHtml(item.owner)}</span>
                    <span class="pill ${prioClass}">${escapeHtml(item.priority)}</span>
                    <button class="btn-icon" data-del-check="${item.id}" title="Remover tarefa">✕</button>
                  </div>
                </div>`;
            })
            .join("")}
        </div>`;
    })
    .join("");
}

// 3. SHOPPING LIST
function renderShopping() {
  const catFilter = document.getElementById("filter-shop-cat").value;
  const tierFilter = document.getElementById("filter-shop-tier").value;

  const presentTotal = state.shopping
    .filter((s) => s.phase === "Presente")
    .reduce((a, s) => a + s.qty * s.price, 0);

  const filtered = state.shopping.filter((s) => {
    const itemPhase = s.phase || "Futuro";
    if (shopPhaseFilter !== "all" && itemPhase !== shopPhaseFilter) return false;
    if (catFilter !== "all" && s.cat !== catFilter) return false;
    if (tierFilter !== "all" && s.tier !== tierFilter) return false;
    return true;
  });

  const viewTotal = filtered.reduce((a, s) => a + s.qty * s.price, 0);
  const viewBought = filtered.filter((s) => s.bought).reduce((a, s) => a + s.qty * s.price, 0);

  document.getElementById("shop-present-total").textContent = fmtEUR(presentTotal);
  document.getElementById("shop-total").textContent = fmtEUR(viewTotal);
  document.getElementById("shop-bought").textContent = fmtEUR(viewBought);
  document.getElementById("shop-remaining").textContent = fmtEUR(viewTotal - viewBought);

  const tbody = document.getElementById("shopping-tbody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="8" class="muted">Sem itens nesta vista. Experimente mudar o filtro acima.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((item) => {
      const tierClass =
        item.tier === "Essencial"
          ? "pill-essencial"
          : item.tier === "Recomendado"
          ? "pill-recomendado"
          : "pill-fase2";
      return `
        <tr class="${item.bought ? "bought" : ""}">
          <td class="cell-check">
            <input type="checkbox" data-toggle-shop="${item.id}" ${item.bought ? "checked" : ""} />
          </td>
          <td class="cell-main">
            <span class="item-name">${escapeHtml(item.name)}</span>
            ${item.note ? `<span class="item-note">${escapeHtml(item.note)}</span>` : ""}
          </td>
          <td data-label="Categoria">${escapeHtml(item.cat)}</td>
          <td data-label="Prioridade"><span class="pill ${tierClass}">${escapeHtml(item.tier)}</span></td>
          <td data-label="Quantidade">
            <input type="number" class="inline-num" min="1" value="${item.qty}" data-shop-qty="${item.id}" />
          </td>
          <td data-label="Preço unit. (€)">
            <input type="number" class="inline-num" min="0" step="0.5" value="${item.price}" data-shop-price="${item.id}" />
          </td>
          <td data-label="Subtotal"><strong>${fmtEUR2(item.qty * item.price)}</strong></td>
          <td class="cell-del">
            <button class="btn-icon" data-del-shop="${item.id}" title="Remover item">✕</button>
          </td>
        </tr>`;
    })
    .join("");
}

// 4. PATTERNS GUIDE
const PATTERN_STATUSES = [
  "Por estudar",
  "Em treino (Toile)",
  "Molde Base Pronto",
  "Pronto p/ Venda"
];

function renderPatterns() {
  const grid = document.getElementById("patterns-grid");
  grid.innerHTML = state.patterns
    .map((p) => {
      const lvlClass = p.level.includes("Nível 1")
        ? "pill-media"
        : p.level.includes("Nível 2")
        ? "pill-alta"
        : "pill-owner";
      return `
        <article class="pattern-card">
          <div class="pattern-top">
            <div>
              <span class="pill ${lvlClass}" style="margin-bottom:6px;">${escapeHtml(p.level)}</span>
              <h4>${escapeHtml(p.name)}</h4>
            </div>
            <button class="btn-icon" data-del-pattern="${p.id}" title="Apagar molde">✕</button>
          </div>
          <div class="pattern-meta">
            <div><strong>Tecido Sugerido</strong>${escapeHtml(p.fabric)}</div>
            <div><strong>Tempo Médio</strong>${escapeHtml(p.hours)}</div>
          </div>
          ${p.measures ? `<div class="tiny-note" style="margin-top:0;"><strong>Medidas:</strong> ${escapeHtml(p.measures)}</div>` : ""}
          <p class="pattern-tip">${escapeHtml(p.tip)}</p>
          <div class="pattern-footer">
            <span class="tiny-note" style="margin:0;">Estado:</span>
            <select data-pattern-status="${p.id}">
              ${PATTERN_STATUSES.map(
                (st) => `<option value="${st}" ${p.status === st ? "selected" : ""}>${st}</option>`
              ).join("")}
            </select>
          </div>
        </article>`;
    })
    .join("");
}

// 5. FINANCE ENGINE (Sales, Expenses, VAT Meter, Net Profit)
function renderFinance() {
  const stats = calcSalesStats();
  document.getElementById("fin-revenue").textContent = fmtEUR2(stats.totalRevenue);
  document.getElementById("fin-pending-sub").textContent = `Por receber: ${fmtEUR2(stats.pendingRevenue)}`;
  document.getElementById("fin-expenses").textContent = fmtEUR2(stats.totalExpenses);
  document.getElementById("fin-expenses-count").textContent = `${state.expenses.length} despesas registadas`;

  const netEl = document.getElementById("fin-net-profit");
  netEl.textContent = fmtEUR2(stats.realNetProfit);
  netEl.style.color = stats.realNetProfit < 0 ? "var(--danger)" : "";
  document.getElementById("fin-fund-sub").textContent = `Fundo Alfaiataria (50%): ${fmtEUR2(stats.fund)}`;
  document.getElementById("fin-irs-base").textContent = fmtEUR2(stats.irsBase);

  // Medidor IVA 15.000€
  const vatPct = Math.min(100, Math.round((stats.totalRevenue / 15000) * 100));
  document.getElementById("fin-vat-text").textContent = `${fmtEUR2(stats.totalRevenue)} faturados de 15.000 € (${vatPct}%)`;
  document.getElementById("fin-vat-bar").style.width = vatPct + "%";
  const vatPill = document.getElementById("fin-vat-pill");
  if (stats.totalRevenue >= 15000) {
    vatPill.textContent = "Limite 15.000 € Atingido!";
    vatPill.className = "pill pill-alta";
  } else if (vatPct >= 80) {
    vatPill.textContent = "Atenção: > 80% do limite";
    vatPill.className = "pill pill-alta";
  } else {
    vatPill.textContent = "Dentro da Isenção";
    vatPill.className = "pill pill-media";
  }

  // Break-Even Recovery Progress
  const beText = document.getElementById("fin-breakeven-text");
  const bePill = document.getElementById("fin-breakeven-pill");
  const beBar = document.getElementById("fin-breakeven-bar");
  if (beText && bePill && beBar) {
    if (stats.totalExpenses <= 0) {
      beText.textContent = "Sem despesas registadas ainda";
      bePill.textContent = "100%";
      beBar.style.width = "100%";
    } else {
      const recPct = Math.min(100, Math.round((stats.totalRevenue / stats.totalExpenses) * 100));
      const missing = Math.max(0, stats.totalExpenses - stats.totalRevenue);
      beText.textContent =
        missing > 0
          ? `${fmtEUR2(stats.totalRevenue)} de ${fmtEUR2(stats.totalExpenses)} — faltam ${fmtEUR2(missing)} p/ lucro positivo`
          : `Investimento recuperado! Lucro positivo de +${fmtEUR2(stats.realNetProfit)}`;
      bePill.textContent = `${recPct}%`;
      bePill.className = missing > 0 ? "pill pill-owner" : "pill pill-media";
      beBar.style.width = `${recPct}%`;
      beBar.style.background = missing > 0 ? "var(--gold, #b58943)" : "var(--forest, #183127)";
    }
  }

  // Expenses by Category Visual Breakdown
  const catBarsEl = document.getElementById("fin-cat-bars");
  if (catBarsEl) {
    if (!state.expenses.length) {
      catBarsEl.innerHTML = `<span class="muted" style="font-size:0.84rem;">Ainda sem despesas registadas.</span>`;
    } else {
      const byCat = {};
      state.expenses.forEach((ex) => {
        const c = ex.cat || "Outros";
        byCat[c] = (byCat[c] || 0) + (Number(ex.amount) || 0);
      });
      const sorted = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
      const maxVal = Math.max(1, stats.totalExpenses);
      catBarsEl.innerHTML = sorted
        .map(([cat, val]) => {
          const pct = Math.round((val / maxVal) * 100);
          return `
            <div class="fin-cat-row">
              <div class="fin-cat-top">
                <span>${escapeHtml(cat)}</span>
                <strong>${fmtEUR2(val)} <small class="muted">(${pct}%)</small></strong>
              </div>
              <div class="progress-bar" style="height:7px;">
                <div class="progress-fill" style="width:${pct}%;background:#8b2626;"></div>
              </div>
            </div>`;
        })
        .join("");
    }
  }

  // Filtered Sales Table with 1-tap Pills + Edit Button
  const sSearch = (document.getElementById("filter-sales-search")?.value || "").trim().toLowerCase();
  const sStatus = document.getElementById("filter-sales-status")?.value || "all";
  const sMethod = document.getElementById("filter-sales-method")?.value || "all";

  const filteredSales = state.sales.filter((s) => {
    if (sSearch) {
      const hay = `${s.buyer || ""} ${s.productName || ""} ${s.date || ""}`.toLowerCase();
      if (!hay.includes(sSearch)) return false;
    }
    if (sStatus === "unpaid" && s.paid === "Pago") return false;
    if (sStatus === "paid" && s.paid !== "Pago") return false;
    if (sStatus === "uninvoiced" && s.invoiced === "Sim") return false;
    if (sMethod !== "all" && s.method !== sMethod) return false;
    return true;
  });

  const salesTbody = document.getElementById("sales-tbody");
  if (!filteredSales.length) {
    salesTbody.innerHTML = `<tr><td colspan="9" class="muted">${state.sales.length ? "Nenhuma venda corresponde aos filtros." : 'Ainda sem vendas registadas. Toque em "+ Registar Nova Venda" para começar!'}</td></tr>`;
  } else {
    salesTbody.innerHTML = filteredSales
      .map((s) => {
        const isPaid = s.paid === "Pago";
        const isInv = s.invoiced === "Sim";
        return `
        <tr>
          <td data-label="Data">${escapeHtml(s.date)}</td>
          <td class="cell-main" style="padding-left:0;"><strong>${escapeHtml(s.buyer)}</strong></td>
          <td data-label="Peça">${escapeHtml(s.productName)}</td>
          <td data-label="Qtd">${s.qty}</td>
          <td data-label="Pagamento">${escapeHtml(s.method)}</td>
          <td data-label="Estado">
            <button type="button" class="tap-pill ${isPaid ? "tap-ok" : "tap-warn"}" data-toggle-sale-paid="${s.id}" title="Clique para alternar Pago / Por pagar">
              ${isPaid ? "Pago ✓" : "Por pagar"}
            </button>
          </td>
          <td data-label="Fatura AT">
            <button type="button" class="tap-pill ${isInv ? "tap-ok" : "tap-muted"}" data-toggle-sale-invoiced="${s.id}" title="Clique para alternar Fatura AT">
              ${isInv ? "Emitida ✓" : "Por emitir"}
            </button>
          </td>
          <td data-label="Total"><strong>${fmtEUR2(s.total)}</strong></td>
          <td class="cell-del" style="white-space:nowrap;">
            <button class="btn-icon" data-edit-sale="${s.id}" title="Editar venda">✏️</button>
            <button class="btn-icon" data-del-sale="${s.id}" title="Apagar venda">✕</button>
          </td>
        </tr>`;
      })
      .join("");
  }

  // Filtered Expenses Table with 1-tap NIF Pill + Edit Button
  const eSearch = (document.getElementById("filter-exp-search")?.value || "").trim().toLowerCase();
  const eCat = document.getElementById("filter-exp-cat")?.value || "all";
  const eNif = document.getElementById("filter-exp-nif")?.value || "all";

  const filteredExpenses = state.expenses.filter((ex) => {
    if (eSearch) {
      const hay = `${ex.desc || ""} ${ex.cat || ""} ${ex.who || ""} ${ex.date || ""}`.toLowerCase();
      if (!hay.includes(eSearch)) return false;
    }
    if (eCat !== "all" && ex.cat !== eCat) return false;
    if (eNif !== "all" && (ex.nif === "Sim" ? "Sim" : "Não") !== eNif) return false;
    return true;
  });

  const expTbody = document.getElementById("expenses-tbody");
  if (!filteredExpenses.length) {
    expTbody.innerHTML = `<tr><td colspan="7" class="muted">${state.expenses.length ? "Nenhuma despesa corresponde aos filtros." : "Ainda sem despesas registadas. Registem aqui compras de materiais, CTT, software ou seguro."}</td></tr>`;
  } else {
    expTbody.innerHTML = filteredExpenses
      .map((ex) => {
        const hasNif = ex.nif === "Sim";
        return `
        <tr>
          <td data-label="Data">${escapeHtml(ex.date)}</td>
          <td class="cell-main" style="padding-left:0;"><strong>${escapeHtml(ex.desc)}</strong></td>
          <td data-label="Categoria"><span class="pill pill-owner">${escapeHtml(ex.cat)}</span></td>
          <td data-label="Pago por">${escapeHtml(ex.who)}</td>
          <td data-label="Fatura NIF">
            <button type="button" class="tap-pill ${hasNif ? "tap-ok" : "tap-muted"}" data-toggle-exp-nif="${ex.id}" title="Clique para alternar Com NIF / Sem NIF">
              ${hasNif ? "Com NIF ✓" : "Sem NIF"}
            </button>
          </td>
          <td data-label="Valor"><strong style="color:var(--danger);">−${fmtEUR2(ex.amount)}</strong></td>
          <td class="cell-del" style="white-space:nowrap;">
            <button class="btn-icon" data-edit-expense="${ex.id}" title="Editar despesa">✏️</button>
            <button class="btn-icon" data-del-expense="${ex.id}" title="Apagar despesa">✕</button>
          </td>
        </tr>`;
      })
      .join("");
  }
}

// 5B. BUSINESS (Calculator, Fixed Costs, Clients)
function renderBusiness() {
  updateCalculator();

  const fixedList = document.getElementById("fixed-list");
  fixedList.innerHTML = state.fixedCosts
    .map(
      (f) => `
      <div class="fixed-item">
        <span>${escapeHtml(f.name)}</span>
        <div>
          <strong>${fmtEUR(f.amount)}</strong>
          <button class="btn-icon" data-del-fixed="${f.id}" title="Remover">✕</button>
        </div>
      </div>`
    )
    .join("");

  const tbody = document.getElementById("clients-tbody");
  if (!state.clients.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="muted">Sem encomendas ou clientes registados ainda.</td></tr>`;
    return;
  }

  const statuses = ["Orçamento", "Medidas Tiradas", "1ª Prova", "2ª Prova", "Entregue"];
  tbody.innerHTML = state.clients
    .map(
      (c) => `
      <tr>
        <td class="cell-main" style="padding-left:0;"><strong>${escapeHtml(c.name)}</strong></td>
        <td data-label="Peça">${escapeHtml(c.piece)}</td>
        <td data-label="Detalhes / Medidas" class="muted">${escapeHtml(c.measures || "—")}</td>
        <td data-label="Estado">
          <select data-client-status="${c.id}">
            ${statuses
              .map((st) => `<option value="${st}" ${c.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </td>
        <td data-label="Valor"><strong>${fmtEUR(c.price)}</strong></td>
        <td class="cell-del"><button class="btn-icon" data-del-client="${c.id}" title="Apagar">✕</button></td>
      </tr>`
    )
    .join("");
}

function updateCalculator() {
  const fabric = Number(document.getElementById("calc-fabric").value) || 0;
  const trims = Number(document.getElementById("calc-trims").value) || 0;
  const hours = Number(document.getElementById("calc-hours").value) || 0;
  const rate = Number(document.getElementById("calc-rate").value) || 0;
  const overhead = Number(document.getElementById("calc-overhead").value) || 0;
  const margin = Number(document.getElementById("calc-margin").value) || 0;

  const cost = fabric + trims + hours * rate + overhead;
  const profit = cost * (margin / 100);
  const net = cost + profit;
  const gross = net * 1.23;

  document.getElementById("res-cost").textContent = fmtEUR2(cost);
  document.getElementById("res-net").textContent = fmtEUR2(net);
  document.getElementById("res-gross").textContent = fmtEUR2(gross);
  document.getElementById("res-profit").textContent = fmtEUR2(profit);

  const fixedTotal = state.fixedCosts.reduce((a, f) => a + (Number(f.amount) || 0), 0);
  document.getElementById("fixed-total").textContent = fmtEUR(fixedTotal);
  const breakeven = profit > 0 ? Math.ceil(fixedTotal / profit) : "—";
  document.getElementById("fixed-breakeven").textContent =
    typeof breakeven === "number" ? `${breakeven} peças` : "—";
}

// Event Listeners
function initEvents() {
  // Finance subtabs (Sales vs Expenses)
  document.querySelectorAll("[data-fin-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.finView;
      document.querySelectorAll("[data-fin-view]").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      document.getElementById("fin-panel-sales").classList.toggle("hidden", view !== "sales");
      document.getElementById("fin-panel-expenses").classList.toggle("hidden", view !== "expenses");
    });
  });

  document.getElementById("toggle-expense-form").addEventListener("click", () => {
    const form = document.getElementById("expense-form");
    document.getElementById("exp-edit-id").value = "";
    document.getElementById("btn-save-expense").textContent = "Guardar Despesa";
    document.getElementById("btn-cancel-expense-edit").classList.add("hidden");
    form.reset();
    document.getElementById("exp-date").value = new Date().toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit" });
    form.classList.toggle("hidden");
  });

  const cancelExpBtn = document.getElementById("btn-cancel-expense-edit");
  if (cancelExpBtn) {
    cancelExpBtn.addEventListener("click", () => {
      const form = document.getElementById("expense-form");
      document.getElementById("exp-edit-id").value = "";
      form.reset();
      form.classList.add("hidden");
      cancelExpBtn.classList.add("hidden");
    });
  }

  document.getElementById("expense-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("exp-edit-id").value;
    const payload = {
      date: document.getElementById("exp-date").value.trim() || new Date().toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit" }),
      desc: document.getElementById("exp-desc").value.trim(),
      cat: document.getElementById("exp-cat").value,
      amount: Math.max(0, Number(document.getElementById("exp-amount").value) || 0),
      who: document.getElementById("exp-who").value,
      nif: document.getElementById("exp-nif").value
    };

    if (editId) {
      const existing = state.expenses.find((x) => x.id === editId);
      if (existing) Object.assign(existing, payload);
      document.getElementById("exp-edit-id").value = "";
      document.getElementById("btn-save-expense").textContent = "Guardar Despesa";
      if (cancelExpBtn) cancelExpBtn.classList.add("hidden");
      e.target.reset();
      e.target.classList.add("hidden");
      saveState("Despesa atualizada!");
    } else {
      state.expenses.unshift({ id: uid("exp"), ...payload });
      e.target.reset();
      e.target.classList.add("hidden");
      saveState("Despesa registada!");
    }
    renderAll();
  });

  // Live Finance filters & CSV Export
  ["filter-sales-search", "filter-sales-status", "filter-sales-method", "filter-exp-search", "filter-exp-cat", "filter-exp-nif"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener(el.tagName === "INPUT" ? "input" : "change", renderFinance);
  });

  const exportCsvBtn = document.getElementById("btn-export-fin-csv");
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => {
      const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const lines = ["Tipo;Data;Entidade/Descrição;Categoria/Peça;Qtd;Método/Pago Por;Estado/NIF;Fatura AT;Valor (€)"];
      state.sales.forEach((s) => {
        lines.push(["Venda", s.date, s.buyer, s.productName, s.qty, s.method, s.paid, s.invoiced === "Sim" ? "Emitida" : "Por emitir", Number(s.total || 0).toFixed(2).replace(".", ",")].map(esc).join(";"));
      });
      state.expenses.forEach((ex) => {
        lines.push(["Despesa", ex.date, ex.desc, ex.cat, 1, ex.who, ex.nif === "Sim" ? "Com NIF" : "Sem NIF", "-", (-Math.abs(Number(ex.amount || 0))).toFixed(2).replace(".", ",")].map(esc).join(";"));
      });
      const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `bella-daniel-financas-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("CSV exportado! Pode abrir diretamente no Excel.");
    });
  }

  // Phase switcher in Shopping
  document.querySelectorAll("[data-shop-phase]").forEach((btn) => {
    btn.addEventListener("click", () => {
      shopPhaseFilter = btn.dataset.shopPhase;
      document.querySelectorAll("[data-shop-phase]").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      document.getElementById("filter-shop-cat").value = "all";
      renderShopping();
    });
  });

  // Notes
  document.getElementById("note-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = document.getElementById("note-text").value.trim();
    const author = document.getElementById("note-author").value;
    if (!text) return;
    state.notes.unshift({
      id: uid("n"),
      text,
      author,
      date: new Date().toLocaleDateString("pt-PT", { day: "2-digit", month: "short" })
    });
    document.getElementById("note-text").value = "";
    saveState("Nota adicionada");
    renderOverview();
  });

  // Toggle forms
  document.getElementById("toggle-present-form").addEventListener("click", () => {
    document.getElementById("present-form").classList.toggle("hidden");
  });
  document.getElementById("toggle-check-form").addEventListener("click", () => {
    document.getElementById("check-form").classList.toggle("hidden");
  });
  document.getElementById("toggle-shop-form").addEventListener("click", () => {
    document.getElementById("shop-form").classList.toggle("hidden");
  });
  document.getElementById("toggle-pattern-form").addEventListener("click", () => {
    document.getElementById("pattern-form").classList.toggle("hidden");
  });
  document.getElementById("toggle-client-form").addEventListener("click", () => {
    document.getElementById("client-form").classList.toggle("hidden");
  });

  // Sale modal logic (supports both New Sale and Edit Existing Sale)
  function openSaleModal(preselectId, editSaleId) {
    const modal = document.getElementById("sale-modal");
    const select = document.getElementById("sale-product");
    const titleEl = document.getElementById("sale-modal-title");
    const editInp = document.getElementById("sale-edit-id");
    const dateInp = document.getElementById("sale-date");

    select.innerHTML =
      state.presentProducts
        .map(
          (p) =>
            `<option value="${p.id}">${escapeHtml(p.name)} (Stock: ${Number(p.stock) || 0} • ${fmtEUR2(p.price)})</option>`
        )
        .join("") + `<option value="__custom__">Outra peça / Encomenda personalizada</option>`;

    if (editSaleId) {
      const existing = state.sales.find((s) => s.id === editSaleId);
      if (!existing) return;
      editInp.value = existing.id;
      if (titleEl) titleEl.textContent = "Editar Venda";
      const hasProd = state.presentProducts.some((p) => p.id === existing.productId);
      select.value = hasProd ? existing.productId : "__custom__";
      document.getElementById("sale-custom-wrap").classList.toggle("hidden", hasProd);
      document.getElementById("sale-custom-name").value = hasProd ? "" : existing.productName || "";
      document.getElementById("sale-buyer").value = existing.buyer || "";
      if (dateInp) dateInp.value = existing.date || "";
      document.getElementById("sale-qty").value = existing.qty || 1;
      document.getElementById("sale-total").value = Number(existing.total || 0).toFixed(2);
      document.getElementById("sale-method").value = existing.method || "MB WAY";
      document.getElementById("sale-paid").value = existing.paid === "Pago" ? "Pago" : "Por pagar";
      document.getElementById("sale-stock-hint").textContent = "Modo edição: altera os dados da venda sem descontar stock novamente.";
    } else {
      editInp.value = "";
      if (titleEl) titleEl.textContent = "Registar Venda";
      if (preselectId) select.value = preselectId;
      document.getElementById("sale-buyer").value = "";
      if (dateInp) dateInp.value = new Date().toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit" });
      document.getElementById("sale-qty").value = 1;
      syncSaleModalPrice();
    }
    modal.classList.remove("hidden");
  }

  function syncSaleModalPrice() {
    const selVal = document.getElementById("sale-product").value;
    const customWrap = document.getElementById("sale-custom-wrap");
    const hint = document.getElementById("sale-stock-hint");
    const qty = Math.max(1, Number(document.getElementById("sale-qty").value) || 1);

    if (selVal === "__custom__") {
      customWrap.classList.remove("hidden");
      hint.textContent = "Peça personalizada (não altera o stock do inventário).";
    } else {
      customWrap.classList.add("hidden");
      const prod = state.presentProducts.find((p) => p.id === selVal);
      if (prod) {
        document.getElementById("sale-total").value = ((Number(prod.price) || 0) * qty).toFixed(2);
        const stock = Number(prod.stock) || 0;
        hint.textContent =
          stock >= qty
            ? `Em stock: ${stock}. Após esta venda ficará com ${stock - qty}.`
            : `Atenção: stock atual é ${stock} (vai ficar a 0 após a venda).`;
      }
    }
  }

  document.getElementById("btn-open-sale-top").addEventListener("click", () => openSaleModal());
  document.getElementById("btn-open-sale-biz").addEventListener("click", () => openSaleModal());
  document.getElementById("btn-close-sale").addEventListener("click", () => {
    document.getElementById("sale-modal").classList.add("hidden");
  });
  document.getElementById("sale-modal").addEventListener("click", (e) => {
    if (e.target.id === "sale-modal") e.target.classList.add("hidden");
  });
  document.getElementById("sale-product").addEventListener("change", syncSaleModalPrice);
  document.getElementById("sale-qty").addEventListener("input", syncSaleModalPrice);

  document.getElementById("sale-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("sale-edit-id").value;
    const selVal = document.getElementById("sale-product").value;
    const buyer = document.getElementById("sale-buyer").value.trim();
    const dateVal = document.getElementById("sale-date").value.trim() || new Date().toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit" });
    const qty = Math.max(1, Number(document.getElementById("sale-qty").value) || 1);
    const total = Math.max(0, Number(document.getElementById("sale-total").value) || 0);
    const method = document.getElementById("sale-method").value;
    const paid = document.getElementById("sale-paid").value;

    let productName = document.getElementById("sale-custom-name").value.trim() || "Peça personalizada";
    let unitCost = 0;

    if (selVal !== "__custom__") {
      const prod = state.presentProducts.find((p) => p.id === selVal);
      if (prod) {
        productName = prod.name;
        unitCost = Number(prod.cost) || 0;
        if (!editId) {
          prod.stock = Math.max(0, (Number(prod.stock) || 0) - qty);
        }
      }
    }

    if (editId) {
      const existing = state.sales.find((s) => s.id === editId);
      if (existing) {
        existing.date = dateVal;
        existing.buyer = buyer;
        existing.productId = selVal;
        existing.productName = productName;
        existing.qty = qty;
        existing.unitCost = unitCost;
        existing.total = total;
        existing.method = method;
        existing.paid = paid;
      }
      document.getElementById("sale-edit-id").value = "";
      document.getElementById("sale-modal").classList.add("hidden");
      saveState(`Venda atualizada (${buyer} • ${fmtEUR2(total)})`);
    } else {
      state.sales.unshift({
        id: uid("sale"),
        date: dateVal,
        buyer,
        productId: selVal,
        productName,
        qty,
        unitCost,
        total,
        method,
        paid,
        invoiced: "Não"
      });
      document.getElementById("sale-modal").classList.add("hidden");
      saveState(`Venda registada (${buyer} • ${fmtEUR2(total)})`);
    }
    renderAll();
  });

  // Add present product idea
  document.getElementById("present-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.presentProducts.unshift({
      id: uid("pr"),
      name: document.getElementById("pr-name").value.trim(),
      cat: document.getElementById("pr-cat").value,
      skill: document.getElementById("pr-skill").value.trim(),
      cost: Number(document.getElementById("pr-cost").value) || 0,
      price: Number(document.getElementById("pr-price").value) || 0,
      stock: 0,
      materials: document.getElementById("pr-materials").value.trim(),
      image: document.getElementById("pr-image").value.trim(),
      tip: document.getElementById("pr-tip").value.trim(),
      status: "Por testar"
    });
    e.target.reset();
    e.target.classList.add("hidden");
    saveState("Nova peça adicionada com sugestões de inspiração!");
    renderAll();
  });

  // Phone photo upload & auto-compression for product preview
  let activePhotoProductId = null;
  const photoInput = document.getElementById("product-photo-input");
  photoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file || !activePhotoProductId) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 480;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.72);
        const prod = state.presentProducts.find((p) => p.id === activePhotoProductId);
        if (prod) {
          prod.image = dataUrl;
          saveState("Foto adicionada à peça!");
          renderPresent();
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  // Add checklist item
  document.getElementById("check-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.checklist.unshift({
      id: uid("c"),
      phase: document.getElementById("check-phase").value,
      title: document.getElementById("check-title").value.trim(),
      detail: document.getElementById("check-detail").value.trim(),
      cat: document.getElementById("check-cat").value,
      owner: document.getElementById("check-owner").value,
      priority: document.getElementById("check-priority").value,
      done: false
    });
    e.target.reset();
    e.target.classList.add("hidden");
    saveState("Tarefa adicionada ao checklist");
    renderAll();
  });

  // Add shopping item
  document.getElementById("shop-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.shopping.unshift({
      id: uid("s"),
      phase: document.getElementById("shop-phase").value,
      name: document.getElementById("shop-name").value.trim(),
      cat: document.getElementById("shop-cat").value,
      tier: document.getElementById("shop-tier").value,
      qty: Number(document.getElementById("shop-qty").value) || 1,
      price: Number(document.getElementById("shop-price").value) || 0,
      note: document.getElementById("shop-note").value.trim(),
      bought: false
    });
    e.target.reset();
    document.getElementById("shop-qty").value = 1;
    e.target.classList.add("hidden");
    saveState("Item adicionado à lista de compras");
    renderAll();
  });

  // Add pattern
  document.getElementById("pattern-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.patterns.push({
      id: uid("p"),
      name: document.getElementById("pat-name").value.trim(),
      level: document.getElementById("pat-level").value,
      fabric: document.getElementById("pat-fabric").value.trim(),
      hours: document.getElementById("pat-hours").value.trim(),
      measures: document.getElementById("pat-measures").value.trim(),
      tip: document.getElementById("pat-tip").value.trim(),
      status: "Por estudar"
    });
    e.target.reset();
    e.target.classList.add("hidden");
    saveState("Molde adicionado ao guia");
    renderAll();
  });

  // Add fixed cost
  document.getElementById("fixed-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fixed-name").value.trim();
    const amount = Number(document.getElementById("fixed-amount").value) || 0;
    if (!name) return;
    state.fixedCosts.push({ id: uid("f"), name, amount });
    e.target.reset();
    saveState("Custo fixo adicionado");
    renderBusiness();
  });

  // Add client
  document.getElementById("client-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.clients.unshift({
      id: uid("cl"),
      name: document.getElementById("cli-name").value.trim(),
      piece: document.getElementById("cli-piece").value.trim(),
      status: document.getElementById("cli-status").value,
      measures: document.getElementById("cli-measures").value.trim(),
      price: Number(document.getElementById("cli-price").value) || 0
    });
    e.target.reset();
    e.target.classList.add("hidden");
    saveState("Cliente guardado");
    renderBusiness();
  });

  // Filters
  document.getElementById("filter-present-cat").addEventListener("change", renderPresent);
  ["filter-check-phase", "filter-check-cat", "filter-check-owner", "filter-check-status"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderChecklist);
  });
  ["filter-shop-cat", "filter-shop-tier"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderShopping);
  });

  // Calculator inputs
  ["calc-fabric", "calc-trims", "calc-hours", "calc-rate", "calc-overhead", "calc-margin"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCalculator);
  });

  // Delegated clicks & changes
  document.addEventListener("click", (e) => {
    const photoBtn = e.target.closest("[data-upload-photo]");
    if (photoBtn) {
      activePhotoProductId = photoBtn.dataset.uploadPhoto;
      photoInput.click();
      return;
    }

    const incBtn = e.target.closest("[data-stock-inc]");
    if (incBtn) {
      const p = state.presentProducts.find((x) => x.id === incBtn.dataset.stockInc);
      if (p) {
        p.stock = (Number(p.stock) || 0) + 1;
        saveState();
        renderPresent();
      }
      return;
    }

    const decBtn = e.target.closest("[data-stock-dec]");
    if (decBtn) {
      const p = state.presentProducts.find((x) => x.id === decBtn.dataset.stockDec);
      if (p && (Number(p.stock) || 0) > 0) {
        p.stock = (Number(p.stock) || 0) - 1;
        saveState();
        renderPresent();
      }
      return;
    }

    const sellBtn = e.target.closest("[data-sell-product]");
    if (sellBtn) {
      openSaleModal(sellBtn.dataset.sellProduct);
      return;
    }

    const editSale = e.target.closest("[data-edit-sale]");
    if (editSale) {
      openSaleModal(null, editSale.dataset.editSale);
      return;
    }

    const togPaid = e.target.closest("[data-toggle-sale-paid]");
    if (togPaid) {
      const s = state.sales.find((x) => x.id === togPaid.dataset.toggleSalePaid);
      if (s) {
        s.paid = s.paid === "Pago" ? "Por pagar" : "Pago";
        saveState(s.paid === "Pago" ? "Venda marcada como Paga ✓" : "Venda marcada como Por pagar");
        renderAll();
      }
      return;
    }

    const togInv = e.target.closest("[data-toggle-sale-invoiced]");
    if (togInv) {
      const s = state.sales.find((x) => x.id === togInv.dataset.toggleSaleInvoiced);
      if (s) {
        s.invoiced = s.invoiced === "Sim" ? "Não" : "Sim";
        saveState(s.invoiced === "Sim" ? "Fatura AT marcada como Emitida ✓" : "Fatura AT marcada como Por emitir");
        renderAll();
      }
      return;
    }

    const togExpNif = e.target.closest("[data-toggle-exp-nif]");
    if (togExpNif) {
      const ex = state.expenses.find((x) => x.id === togExpNif.dataset.toggleExpNif);
      if (ex) {
        ex.nif = ex.nif === "Sim" ? "Não" : "Sim";
        saveState(ex.nif === "Sim" ? "Despesa marcada Com NIF ✓" : "Despesa marcada Sem NIF");
        renderAll();
      }
      return;
    }

    const editExp = e.target.closest("[data-edit-expense]");
    if (editExp) {
      const ex = state.expenses.find((x) => x.id === editExp.dataset.editExpense);
      if (ex) {
        const form = document.getElementById("expense-form");
        document.getElementById("exp-edit-id").value = ex.id;
        document.getElementById("exp-date").value = ex.date || "";
        document.getElementById("exp-desc").value = ex.desc || "";
        document.getElementById("exp-cat").value = ex.cat || "Materiais";
        document.getElementById("exp-amount").value = Number(ex.amount || 0).toFixed(2);
        document.getElementById("exp-who").value = ex.who || "Conta Projeto";
        document.getElementById("exp-nif").value = ex.nif === "Sim" ? "Sim" : "Não";
        document.getElementById("btn-save-expense").textContent = "Atualizar Despesa";
        document.getElementById("btn-cancel-expense-edit").classList.remove("hidden");
        form.classList.remove("hidden");
        form.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      return;
    }

    const delSale = e.target.closest("[data-del-sale]");
    if (delSale) {
      const removed = state.sales.find((s) => s.id === delSale.dataset.delSale);
      state.sales = state.sales.filter((s) => s.id !== delSale.dataset.delSale);
      saveState("Venda removida");
      renderAll();

      // If this sale came from a website order ([BD-...]), unlock "Registar nas Vendas" again
      const match = removed && removed.productName ? removed.productName.match(/\[(BD-[A-Z0-9-]+)\]/i) : null;
      if (match) {
        const refCode = match[1];
        const ord = webOrders.find((o) => o.order_code === refCode);
        if (ord) {
          ord.synced_to_sales = false;
          renderWebOrders();
        }
        if (supabaseClient) {
          supabaseClient.from("web_orders").update({ synced_to_sales: false }).eq("order_code", refCode);
        }
      }
      return;
    }

    const delExp = e.target.closest("[data-del-expense]");
    if (delExp) {
      state.expenses = state.expenses.filter((x) => x.id !== delExp.dataset.delExpense);
      saveState("Despesa removida");
      renderAll();
      return;
    }

    const delNote = e.target.closest("[data-del-note]");
    if (delNote) {
      state.notes = state.notes.filter((n) => n.id !== delNote.dataset.delNote);
      saveState("Nota removida");
      renderOverview();
      return;
    }

    const delPres = e.target.closest("[data-del-present]");
    if (delPres) {
      state.presentProducts = state.presentProducts.filter((p) => p.id !== delPres.dataset.delPresent);
      saveState("Ideia removida");
      renderAll();
      return;
    }

    const delCheck = e.target.closest("[data-del-check]");
    if (delCheck) {
      state.checklist = state.checklist.filter((c) => c.id !== delCheck.dataset.delCheck);
      saveState("Tarefa removida");
      renderAll();
      return;
    }

    const delShop = e.target.closest("[data-del-shop]");
    if (delShop) {
      state.shopping = state.shopping.filter((s) => s.id !== delShop.dataset.delShop);
      saveState("Item removido");
      renderAll();
      return;
    }

    const delPat = e.target.closest("[data-del-pattern]");
    if (delPat) {
      state.patterns = state.patterns.filter((p) => p.id !== delPat.dataset.delPattern);
      saveState("Molde removido");
      renderAll();
      return;
    }

    const delFixed = e.target.closest("[data-del-fixed]");
    if (delFixed) {
      state.fixedCosts = state.fixedCosts.filter((f) => f.id !== delFixed.dataset.delFixed);
      saveState("Custo fixo removido");
      renderBusiness();
      return;
    }

    const delClient = e.target.closest("[data-del-client]");
    if (delClient) {
      state.clients = state.clients.filter((c) => c.id !== delClient.dataset.delClient);
      saveState("Cliente removido");
      renderBusiness();
      return;
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.matches(".upgrade-chk")) {
      const checked = document.querySelectorAll(".upgrade-chk:checked").length;
      const box = document.getElementById("upgrade-verdict");
      if (!box) return;
      if (checked === 0) {
        box.className = "verdict-box verdict-stay";
        box.innerHTML = `
          <strong>🟢 Recomendação Atual: Continua no Regime Simplificado!</strong>
          <p>Enquanto nenhum destes pontos se aplicar, poupas ~1.200–2.400 €/ano em contabilista mensal e só pagas IRS sobre 15% das vendas de produtos.</p>`;
      } else {
        box.className = "verdict-box verdict-upgrade";
        box.innerHTML = `
          <strong>🟡 Próxima Fase: Hora de planear Contabilidade Organizada ou Lda.!</strong>
          <p><strong>Próximos passos:</strong> (1) Marcar simulação com Contabilista Certificado (IRS vs. IRC); (2) Avaliar criar Lda. na Empresa na Hora com os dois como sócios; (3) Abrir conta bancária empresarial dedicada; (4) Alterar o regime nas Finanças até 31 de março (ou criar a Lda. em qualquer altura).</p>`;
      }
      return;
    }

    if (e.target.matches("[data-toggle-legal]")) {
      const step = state.legalSteps.find((s) => s.id === e.target.dataset.toggleLegal);
      if (step) {
        step.done = e.target.checked;
        saveState();
        renderLegal();
      }
      return;
    }

    if (e.target.matches("[data-sale-paid]")) {
      const s = state.sales.find((x) => x.id === e.target.dataset.salePaid);
      if (s) {
        s.paid = e.target.value;
        saveState("Estado de pagamento atualizado");
        renderFinance();
        renderOverview();
      }
      return;
    }

    if (e.target.matches("[data-sale-invoiced]")) {
      const s = state.sales.find((x) => x.id === e.target.dataset.saleInvoiced);
      if (s) {
        s.invoiced = e.target.value;
        saveState("Estado da fatura AT atualizado");
      }
      return;
    }

    if (e.target.matches("[data-present-status]")) {
      const p = state.presentProducts.find((x) => x.id === e.target.dataset.presentStatus);
      if (p) {
        p.status = e.target.value;
        saveState("Estado atualizado");
        updateBadges();
      }
      return;
    }

    if (e.target.matches("[data-toggle-check]")) {
      const item = state.checklist.find((c) => c.id === e.target.dataset.toggleCheck);
      if (item) {
        item.done = e.target.checked;
        saveState();
        renderAll();
      }
      return;
    }

    if (e.target.matches("[data-toggle-shop]")) {
      const item = state.shopping.find((s) => s.id === e.target.dataset.toggleShop);
      if (item) {
        item.bought = e.target.checked;
        saveState();
        renderAll();
      }
      return;
    }

    if (e.target.matches("[data-shop-qty]")) {
      const item = state.shopping.find((s) => s.id === e.target.dataset.shopQty);
      if (item) {
        item.qty = Math.max(1, Number(e.target.value) || 1);
        saveState();
        renderAll();
      }
      return;
    }

    if (e.target.matches("[data-shop-price]")) {
      const item = state.shopping.find((s) => s.id === e.target.dataset.shopPrice);
      if (item) {
        item.price = Math.max(0, Number(e.target.value) || 0);
        saveState();
        renderAll();
      }
      return;
    }

    if (e.target.matches("[data-pattern-status]")) {
      const pat = state.patterns.find((p) => p.id === e.target.dataset.patternStatus);
      if (pat) {
        pat.status = e.target.value;
        saveState("Estado do molde atualizado");
        renderOverview();
        updateBadges();
      }
      return;
    }

    if (e.target.matches("[data-present-price]")) {
      const prod = state.presentProducts.find((p) => p.id === e.target.dataset.presentPrice);
      if (prod) {
        prod.price = Math.max(0, Number(e.target.value) || 0);
        saveState("Preço atualizado e sincronizado com o site!");
        renderPresent();
      }
      return;
    }

    if (e.target.matches("[data-present-cost]")) {
      const prod = state.presentProducts.find((p) => p.id === e.target.dataset.presentCost);
      if (prod) {
        prod.cost = Math.max(0, Number(e.target.value) || 0);
        saveState("Custo atualizado");
        renderPresent();
      }
      return;
    }

    if (e.target.matches("[data-client-status]")) {
      const cli = state.clients.find((c) => c.id === e.target.dataset.clientStatus);
      if (cli) {
        cli.status = e.target.value;
        saveState("Estado do cliente atualizado");
      }
      return;
    }
  });

  // Export / Import / Reset
  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bella-daniel-atelier-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Ficheiro guardado! Agora pode enviar por WhatsApp.");
    const modal = document.getElementById("sync-modal");
    if (modal) modal.classList.add("hidden");
  }

  document.getElementById("btn-export").addEventListener("click", exportBackup);
  const mobileExp = document.getElementById("btn-export-mobile");
  if (mobileExp) mobileExp.addEventListener("click", exportBackup);

  document.getElementById("input-import").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        state = { ...structuredClone(DEFAULT_DATA), ...imported };
        saveState("Dados atualizados com sucesso!");
        renderAll();
        const modal = document.getElementById("sync-modal");
        if (modal) modal.classList.add("hidden");
      } catch {
        showToast("Ficheiro inválido.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("Tem a certeza que quer repor todos os dados para o guia inicial?")) {
      state = structuredClone(DEFAULT_DATA);
      saveState("Dados repostos para o inicial");
      renderAll();
    }
  });
}

// ============================================================
// ENCOMENDAS DO SITE & CONFIGURAÇÃO PAGAMENTOS (SUPABASE)
// ============================================================
let webOrders = [];
let storeSettings = {
  whatsapp_phone: "",
  mbway_phone: "",
  mbway_enabled: true,
  ifthenpay_enabled: false,
  shipping_note: "Envio CTT Registado para todo o país (3–5 dias úteis)"
};

const ORDER_STATUS_LABELS = {
  pendente: "Pendente",
  pago: "Pago ✓",
  em_producao: "Em Produção",
  enviado: "Enviado",
  concluido: "Concluído",
  cancelado: "Cancelado"
};

async function loadWebOrdersAndSettings() {
  if (!supabaseClient || !currentUser) return;
  try {
    const [ordersRes, settingsRes] = await Promise.all([
      supabaseClient.from("web_orders").select("*").order("created_at", { ascending: false }),
      supabaseClient.from("store_settings").select("*").eq("id", 1).maybeSingle()
    ]);

    if (!ordersRes.error && ordersRes.data) {
      webOrders = ordersRes.data;
    }
    if (!settingsRes.error && settingsRes.data) {
      storeSettings = settingsRes.data;
      populateStoreSettingsForm();
    }
    renderWebOrders();
  } catch (e) {
    console.warn("Erro ao carregar encomendas do site:", e);
  }
}

function populateStoreSettingsForm() {
  const wa = document.getElementById("cfg-whatsapp");
  const mb = document.getElementById("cfg-mbway");
  const sh = document.getElementById("cfg-shipping");
  const mbEn = document.getElementById("cfg-mbway-enabled");
  const ifEn = document.getElementById("cfg-ifthenpay-enabled");
  const season = document.getElementById("cfg-season");
  const hTitle = document.getElementById("cfg-hero-title");
  const hSub = document.getElementById("cfg-hero-subtitle");
  const hCta = document.getElementById("cfg-hero-cta");
  const hImg = document.getElementById("cfg-hero-image");
  const ig = document.getElementById("cfg-instagram");
  const tt = document.getElementById("cfg-tiktok");
  const fb = document.getElementById("cfg-facebook");
  if (wa) wa.value = storeSettings.whatsapp_phone || "";
  if (mb) mb.value = storeSettings.mbway_phone || "";
  if (sh) sh.value = storeSettings.shipping_note || "";
  if (mbEn) mbEn.checked = storeSettings.mbway_enabled !== false;
  if (ifEn) ifEn.checked = !!storeSettings.ifthenpay_enabled;
  if (season) season.value = storeSettings.active_season || "natal";
  if (hTitle) hTitle.value = storeSettings.hero_title || "";
  if (hSub) hSub.value = storeSettings.hero_subtitle || "";
  if (hCta) hCta.value = storeSettings.hero_cta_text || "";
  if (hImg) hImg.value = storeSettings.hero_image_url || "";
  if (ig) ig.value = storeSettings.instagram_url || "";
  if (tt) tt.value = storeSettings.tiktok_url || "";
  if (fb) fb.value = storeSettings.facebook_url || "";
  updateHeroPreview(storeSettings.hero_image_url || "");
  loadCustomizerConfigIntoUI(storeSettings.customizer_config);
}

function updateHeroPreview(url) {
  const wrap = document.getElementById("cfg-hero-preview-wrap");
  const img = document.getElementById("cfg-hero-preview");
  if (!wrap || !img) return;
  if (url && url.trim()) {
    img.src = url.trim();
    wrap.classList.remove("hidden");
  } else {
    img.src = "";
    wrap.classList.add("hidden");
  }
}

function renderWebOrders() {
  const listEl = document.getElementById("web-orders-list");
  const badgeEl = document.getElementById("badge-orders");
  const pendingEl = document.getElementById("kpi-orders-pending");
  const activeEl = document.getElementById("kpi-orders-active");
  const totalEl = document.getElementById("kpi-orders-total");

  const pendingCount = webOrders.filter((o) => o.status === "pendente").length;
  const activeCount = webOrders.filter((o) => o.status === "pago" || o.status === "em_producao").length;
  const paidTotal = webOrders
    .filter((o) => o.status !== "cancelado")
    .reduce((acc, o) => acc + (Number(o.total) || 0), 0);

  if (badgeEl) badgeEl.textContent = pendingCount;
  if (pendingEl) pendingEl.textContent = pendingCount;
  if (activeEl) activeEl.textContent = activeCount;
  if (totalEl) totalEl.textContent = fmtEUR2(paidTotal);

  if (!listEl) return;
  if (!webOrders.length) {
    listEl.innerHTML = `<p class="muted">Ainda não existem encomendas recebidas pelo site. Assim que um cliente encomendar por MB WAY, aparece aqui em tempo real.</p>`;
    return;
  }

  listEl.innerHTML = webOrders
    .map((o) => {
      const items = Array.isArray(o.items) ? o.items : [];
      const itemsHtml = items
        .map(
          (it) => `
          <li>
            <strong>${escapeHtml(it.title || "Peça")}</strong> (${it.qty || 1} un)
            — ${escapeHtml([it.baseName, it.patternName, it.stitchName, it.ribbonName ? `Laço ${it.ribbonName}` : null, it.finishLabel].filter(Boolean).join(" • "))}
            ${it.names && it.names.length ? `<br><small>Nomes: ${escapeHtml(it.names.join(", "))}</small>` : ""}
          </li>`
        )
        .join("");

      const cleanPhone = String(o.customer_phone || "").replace(/\D+/g, "");
      const waPhone = cleanPhone.length === 9 ? "351" + cleanPhone : cleanPhone;
      const waMsg = encodeURIComponent(`Olá ${o.customer_name}! Recebemos a sua encomenda ${o.order_code} na Bella & Daniel (${fmtEUR2(o.total)}).`);
      const dateStr = o.created_at ? new Date(o.created_at).toLocaleString("pt-PT", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";

      return `
        <div class="web-order-card status-${escapeHtml(o.status)}">
          <div class="web-order-top">
            <div>
              <span class="order-code-pill">${escapeHtml(o.order_code)}</span>
              <strong>${escapeHtml(o.customer_name)}</strong>
              <span class="muted">• ${escapeHtml(o.customer_phone)} ${o.customer_email ? `• ${escapeHtml(o.customer_email)}` : ""}</span>
            </div>
            <div class="web-order-right">
              <span class="muted" style="font-size:0.78rem;">${dateStr}</span>
              <strong class="web-order-total">${fmtEUR2(o.total)}</strong>
            </div>
          </div>

          <ul class="web-order-items">${itemsHtml || "<li>Encomenda personalizada</li>"}</ul>
          ${o.shipping_address ? `<p class="tiny-note" style="margin:6px 0 0;"><strong>Entrega:</strong> ${escapeHtml(o.shipping_address)}</p>` : ""}
          ${o.notes ? `<p class="tiny-note" style="margin:4px 0 0;"><strong>Nota:</strong> ${escapeHtml(o.notes)}</p>` : ""}

          <div class="web-order-actions">
            <select class="order-status-select" data-web-order-status="${o.id}">
              ${Object.entries(ORDER_STATUS_LABELS)
                .map(([k, lbl]) => `<option value="${k}" ${o.status === k ? "selected" : ""}>${lbl}</option>`)
                .join("")}
            </select>
            <input type="text" class="order-status-select" style="max-width:190px;" placeholder="Código CTT ou link envio" value="${escapeHtml(o.tracking_code || "")}" data-web-order-tracking="${o.id}" />
            <button type="button" class="btn btn-outline btn-sm" data-copy-track-link="${escapeHtml(o.order_code)}" data-copy-track-phone="${escapeHtml(cleanPhone.slice(-4))}">📋 Link Direto Cliente</button>
            <a class="btn btn-outline btn-sm" href="https://wa.me/${waPhone}?text=${waMsg}" target="_blank" rel="noopener">WhatsApp Cliente ↗</a>
            ${
              o.synced_to_sales
                ? `<span class="synced-pill">✓ Já nas Finanças</span>`
                : `<button type="button" class="btn btn-primary btn-sm" data-web-order-tosale="${o.id}">Registar nas Vendas</button>`
            }
            <button type="button" class="btn btn-outline btn-sm" style="color:#a4243b;border-color:rgba(164,36,59,0.28);" data-del-web-order="${o.id}" title="Apagar encomenda">✕ Apagar</button>
          </div>
        </div>`;
    })
    .join("");
}

function initWebOrdersEvents() {
  const form = document.getElementById("store-settings-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!supabaseClient || !currentUser) {
        showToast("Faça login para guardar as configurações da loja.");
        return;
      }
      const payload = {
        whatsapp_phone: document.getElementById("cfg-whatsapp").value.trim().replace(/\s+/g, ""),
        mbway_phone: document.getElementById("cfg-mbway").value.trim(),
        shipping_note: document.getElementById("cfg-shipping").value.trim(),
        mbway_enabled: document.getElementById("cfg-mbway-enabled").checked,
        ifthenpay_enabled: document.getElementById("cfg-ifthenpay-enabled").checked,
        active_season: document.getElementById("cfg-season").value || "natal",
        hero_title: document.getElementById("cfg-hero-title").value.trim(),
        hero_subtitle: document.getElementById("cfg-hero-subtitle").value.trim(),
        hero_cta_text: document.getElementById("cfg-hero-cta").value.trim(),
        hero_image_url: document.getElementById("cfg-hero-image").value.trim(),
        instagram_url: document.getElementById("cfg-instagram").value.trim(),
        tiktok_url: document.getElementById("cfg-tiktok").value.trim(),
        facebook_url: document.getElementById("cfg-facebook").value.trim(),
        updated_at: new Date().toISOString()
      };
      const { error } = await supabaseClient.from("store_settings").update(payload).eq("id", 1);
      if (error) {
        showToast("Erro ao guardar configurações: " + error.message);
        return;
      }
      storeSettings = { ...storeSettings, ...payload };
      showToast("Configurações da loja guardadas e publicadas!");
    });
  }

  // Upload custom Hero background image to Supabase Storage (site-assets)
  const heroFileInp = document.getElementById("cfg-hero-file");
  if (heroFileInp) {
    heroFileInp.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (!supabaseClient || !currentUser) {
        showToast("Faça login para carregar imagens.");
        return;
      }
      const statusEl = document.getElementById("cfg-hero-upload-status");
      if (statusEl) statusEl.textContent = "A carregar imagem...";
      try {
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
        const filePath = `hero-${Date.now()}.${ext}`;
        const { error: upErr } = await supabaseClient.storage
          .from("site-assets")
          .upload(filePath, file, { upsert: true, contentType: file.type || "image/jpeg" });
        if (upErr) throw upErr;

        const { data: pubData } = supabaseClient.storage.from("site-assets").getPublicUrl(filePath);
        const publicUrl = pubData.publicUrl;
        const urlInp = document.getElementById("cfg-hero-image");
        if (urlInp) urlInp.value = publicUrl;
        updateHeroPreview(publicUrl);
        if (statusEl) statusEl.textContent = "✓ Imagem carregada! Clique em Guardar.";
        showToast("Imagem carregada! Clique em Guardar para publicar.");
      } catch (err) {
        if (statusEl) statusEl.textContent = "Erro ao carregar.";
        showToast("Erro ao carregar imagem: " + (err.message || err));
      } finally {
        e.target.value = "";
      }
    });
  }

  const heroUrlInp = document.getElementById("cfg-hero-image");
  if (heroUrlInp) {
    heroUrlInp.addEventListener("input", () => updateHeroPreview(heroUrlInp.value));
  }

  const clearHeroBtn = document.getElementById("btn-clear-hero-img");
  if (clearHeroBtn) {
    clearHeroBtn.addEventListener("click", () => {
      if (heroUrlInp) heroUrlInp.value = "";
      updateHeroPreview("");
      const statusEl = document.getElementById("cfg-hero-upload-status");
      if (statusEl) statusEl.textContent = "Padrão da temática selecionado (clique em Guardar).";
    });
  }

  // Prompt Guidance for Product Photo Background Upgrade + Fine-Art Hero Backgrounds
  const HERO_PROMPTS = {
    produto_estudio:
      "Professional luxury e-commerce product photography retouch. KEEP the exact handmade craft item from the uploaded photo 100% UNCHANGED — preserve its exact shape, stitching, fabric texture, embroidery, ribbon, colors, and proportions without altering or hallucinating details. Replace ONLY the background with a refined minimalist European editorial studio setting: warm cream natural linen cloth and matte travertine stone surface (#F7F2EA), soft diffused morning window daylight from the left casting gentle realistic natural contact shadows beneath the product, shallow depth of field (85mm lens, f/2.8), quiet-luxury boutique aesthetic (Zara Home / Kinfolk magazine style). Ultra-clean, photorealistic, NO text, NO logos, NO clutter, NO artificial plastic reflections.",
    produto_natal:
      "Professional luxury Christmas editorial product photography retouch. KEEP the exact handmade craft item from the uploaded photo 100% UNCHANGED — preserve every stitch, fabric texture, ribbon, pearl, and color faithfully. Replace ONLY the background with a warm, high-end European holiday tabletop: soft cream linen surface (#F7F2EA) with a subtle softly-blurred evergreen pine sprig and a hint of warm golden bokeh in the distant background, natural diffused window light, realistic soft shadows grounding the piece, calm luxury editorial palette (cream, deep pine #183127, warm antique gold #B58943). Photorealistic, clean composition with generous breathing room, NO text, NO watermarks, NO tacky glitter.",
    natal:
      "Wide 16:9 ultra-sharp fine-art European storybook gouache and delicate ink-stipple illustration for a luxury Portuguese craft brand website hero. The UPPER 58% of the canvas MUST be completely clean, uncluttered warm cotton-paper cream (#F7F2EA) negative space for website typography. Along ONLY the bottom 40%, illustrate rolling snowy hills, a cozy sunlit stone cottage on the bottom-left with warm glowing windows and a decorated pine tree, tiny lanterns along a snow path, and deep pine-green evergreen trees (#183127) rising gently on the bottom-right under a soft warm golden winter sun (#B58943). Subtle crimson (#8B2626) accents, fine paper grain, refined editorial luxury aesthetic. Strictly NO text, NO logos, NO borders, NO watermarks, 4K crisp details.",
    namorados:
      "Wide 16:9 ultra-sharp fine-art European editorial gouache and fine ink illustration for a luxury artisanal craft brand hero. The UPPER 58% of the canvas MUST be completely clean, airy warm blush-cream cotton paper (#F9F1EF) negative space for website typography. Along ONLY the bottom 38%, illustrate delicate botanical garden roses, eucalyptus sprigs, hand-stitched linen ribbons, and subtle scattered petals in deep burgundy (#9C2B3D), dusty rose (#C96A78), warm gold (#B58943), and soft sage green. Romantic, poetic, high-end European stationery style with fine cotton paper texture. Strictly NO text, NO logos, NO cheesy clip-art hearts, NO borders, NO watermarks, 4K crisp details.",
    primavera:
      "Wide 16:9 ultra-sharp fine-art European botanical gouache and delicate ink-stipple illustration for a luxury Portuguese handmade atelier hero. The UPPER 58% of the canvas MUST be completely clean, calm warm cream cotton paper (#F7F2EA) negative space for website typography. Along ONLY the bottom 38%, illustrate a gentle Portuguese spring meadow with wild olive branches, chamomile, lavender, soft terracotta poppies, and warm sunlit hills in muted sage (#2C4F3E), honey gold (#B58943), dusty rose, and cream. Refined editorial luxury aesthetic, fine paper grain. Strictly NO text, NO logos, NO borders, NO watermarks, 4K crisp details.",
    eventos:
      "Wide 16:9 ultra-sharp fine-art European botanical gouache and delicate gold-ink illustration for a luxury wedding and bespoke event favors atelier hero. The UPPER 58% of the canvas MUST be completely clean, serene ivory-cream cotton paper (#F5F4EE) negative space for website typography. Along ONLY the bottom 38%, illustrate airy olive and eucalyptus branches, white wax flowers, delicate silk ribbons, and subtle antique gold accents (#B58943) with deep forest-sage tones (#2C4F3E). Timeless luxury wedding stationery aesthetic, fine paper texture. Strictly NO text, NO logos, NO borders, NO watermarks, 4K crisp details.",
    atelier:
      "Wide 16:9 ultra-sharp fine-art European editorial gouache and delicate ink illustration for a bespoke Portuguese tailoring and craft atelier hero. The UPPER 58% of the canvas MUST be completely clean, minimalist warm cream cotton paper (#F5EFE7) negative space for website typography. Along ONLY the bottom 36%, illustrate subtle artistic vignettes of natural linen fabric folds, brass tailor shears, spools of golden silk thread (#B58943), wooden buttons, and soft botanical sprigs in charcoal ink (#181614), warm sand, and deep pine. Quiet-luxury editorial aesthetic, crisp fine paper grain. Strictly NO text, NO logos, NO borders, NO watermarks, 4K crisp details."
  };

  const promptArea = document.getElementById("hero-prompt-output");
  const promptBtns = document.querySelectorAll("[data-prompt-preset]");
  if (promptArea) {
    promptArea.value = HERO_PROMPTS.produto_estudio;
    promptBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.promptPreset;
        if (HERO_PROMPTS[key]) {
          promptArea.value = HERO_PROMPTS[key];
          promptBtns.forEach((b) => b.classList.toggle("active", b === btn));
        }
      });
    });
  }

  const copyPromptBtn = document.getElementById("btn-copy-hero-prompt");
  if (copyPromptBtn && promptArea) {
    copyPromptBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(promptArea.value);
        showToast("Prompt copiado! Cole no seu gerador de imagem.");
      } catch {
        promptArea.select();
        document.execCommand("copy");
        showToast("Prompt copiado!");
      }
    });
  }

  const refreshBtn = document.getElementById("btn-refresh-orders");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", async () => {
      await loadWebOrdersAndSettings();
      showToast("Encomendas atualizadas!");
    });
  }

  document.addEventListener("change", async (e) => {
    if (e.target.matches("[data-web-order-tracking]")) {
      const id = e.target.dataset.webOrderTracking;
      const code = e.target.value.trim();
      if (!supabaseClient) return;
      const { error } = await supabaseClient
        .from("web_orders")
        .update({ tracking_code: code, updated_at: new Date().toISOString() })
        .eq("id", id);
      if (error) {
        showToast("Erro ao guardar código CTT.");
        return;
      }
      const found = webOrders.find((o) => o.id === id);
      if (found) found.tracking_code = code;
      showToast("Código CTT guardado!");
      return;
    }

    if (!e.target.matches("[data-web-order-status]")) return;
    const id = e.target.dataset.webOrderStatus;
    const newStatus = e.target.value;
    if (!supabaseClient) return;
    const { error } = await supabaseClient
      .from("web_orders")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) {
      showToast("Erro ao atualizar estado.");
      return;
    }
    const found = webOrders.find((o) => o.id === id);
    if (found) found.status = newStatus;
    renderWebOrders();
    showToast("Estado da encomenda atualizado!");
  });

  document.addEventListener("click", async (e) => {
    const delOrd = e.target.closest("[data-del-web-order]");
    if (delOrd) {
      const id = delOrd.dataset.delWebOrder;
      if (!confirm("Apagar esta encomenda do site?")) return;
      if (supabaseClient) {
        const { error } = await supabaseClient.from("web_orders").delete().eq("id", id);
        if (error) {
          showToast("Erro ao apagar encomenda.");
          return;
        }
      }
      webOrders = webOrders.filter((o) => o.id !== id);
      renderWebOrders();
      showToast("Encomenda apagada!");
      return;
    }

    const copyTrack = e.target.closest("[data-copy-track-link]");
    if (copyTrack) {
      const ref = copyTrack.dataset.copyTrackLink;
      const k = copyTrack.dataset.copyTrackPhone || "";
      const url = `https://bellaedaniel.pt/encomenda.html?ref=${encodeURIComponent(ref)}${k ? `&k=${encodeURIComponent(k)}` : ""}`;
      try {
        await navigator.clipboard.writeText(url);
        showToast("Link direto copiado! A cliente abre logo o estado sem escrever nada.");
      } catch {
        prompt("Copia este link direto para enviar à cliente:", url);
      }
      return;
    }

    const btn = e.target.closest("[data-web-order-tosale]");
    if (!btn) return;
    const id = btn.dataset.webOrderTosale;
    const order = webOrders.find((o) => o.id === id);
    if (!order || order.synced_to_sales) return;

    const firstItem = Array.isArray(order.items) && order.items[0] ? order.items[0] : null;
    const label =
      Array.isArray(order.items) && order.items.length > 1
        ? `${firstItem.title} (+${order.items.length - 1} itens) [${order.order_code}]`
        : `${firstItem ? firstItem.title : "Encomenda Site"} [${order.order_code}]`;

    state.sales.unshift({
      id: uid("v"),
      date: (order.created_at || new Date().toISOString()).slice(0, 10),
      buyer: order.customer_name,
      productId: "",
      productName: label,
      qty: Array.isArray(order.items) ? order.items.reduce((a, i) => a + (Number(i.qty) || 1), 0) : 1,
      unitCost: 0,
      total: Number(order.total) || 0,
      method: order.payment_method === "mbway" ? "MB WAY" : "Online",
      paid: order.status === "pendente" ? "Por pagar" : "Pago",
      invoiced: false
    });
    saveState("Encomenda registada nas Finanças!");
    renderAll();

    if (supabaseClient) {
      await supabaseClient.from("web_orders").update({ synced_to_sales: true }).eq("id", id);
    }
    order.synced_to_sales = true;
    renderWebOrders();
  });

  initCustomizerConfigManager();

  // Horizontal sub-tabs inside Encomendas do Site
  const subtabBtns = document.querySelectorAll("[data-orders-subtab]");
  subtabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.ordersSubtab;
      subtabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".orders-subpane").forEach((pane) => {
        pane.classList.toggle("active", pane.id === `orders-pane-${target}`);
      });
    });
  });
}

// ============================================================
// CONFIGURADOR DINÂMICO DO ESTÚDIO DE PERSONALIZAÇÃO (BACKOFFICE)
// ============================================================
const DEFAULT_CUSTOMIZER_CFG = {
  nameFee: 1.5,
  giftboxFee: 2.5,
  shapes: [
    { id: "star", visual: "star", label: "Estrela de Cortiça", price: 4.5, enabled: true },
    { id: "heart", visual: "heart", label: "Coração de Cortiça", price: 4.5, enabled: true },
    { id: "tag", visual: "tag", label: "Etiqueta de Cortiça", price: 3.5, enabled: true },
    { id: "keychain", visual: "keychain", label: "Porta-Chaves de Cortiça", price: 5.5, enabled: true }
  ],
  finishes: [
    { id: "pearl", label: "Pérola Simples", enabled: true },
    { id: "minimal", label: "Sem Pérola", enabled: true }
  ],
  baseColors: [
    { hex: "#9e2a2b", name: "Vermelho Brilho" },
    { hex: "#b68b5e", name: "Cortiça Natural" },
    { hex: "#c79a4b", name: "Dourado Brilho" },
    { hex: "#1f4a38", name: "Verde Natal Brilho" },
    { hex: "#ece9e2", name: "Branco / Prata Brilho" },
    { hex: "#c98986", name: "Rosa Brilho" }
  ],
  ribbonColors: [
    { hex: "#e8dcc9", name: "Creme" },
    { hex: "#b58943", name: "Dourado" },
    { hex: "#8b2626", name: "Vermelho" },
    { hex: "#1f382e", name: "Verde" },
    { hex: "#ffffff", name: "Branco" },
    { hex: "#c48a8e", name: "Rosa Antigo" }
  ]
};

let customizerCfg = structuredClone(DEFAULT_CUSTOMIZER_CFG);

function loadCustomizerConfigIntoUI(saved) {
  if (saved && typeof saved === "object" && Array.isArray(saved.shapes) && saved.shapes.length) {
    customizerCfg = {
      ...structuredClone(DEFAULT_CUSTOMIZER_CFG),
      ...saved
    };
  } else {
    customizerCfg = structuredClone(DEFAULT_CUSTOMIZER_CFG);
  }
  const nf = document.getElementById("cfg-name-fee");
  const gf = document.getElementById("cfg-giftbox-fee");
  if (nf) nf.value = customizerCfg.nameFee ?? 1.5;
  if (gf) gf.value = customizerCfg.giftboxFee ?? 2.5;
  renderCustomizerConfigLists();
}

function renderCustomizerConfigLists() {
  const shapesEl = document.getElementById("cfg-shapes-list");
  if (shapesEl) {
    shapesEl.innerHTML = customizerCfg.shapes
      .map(
        (s, idx) => `
        <div class="cfg-shape-row">
          <input type="checkbox" data-cfg-shape-en="${idx}" ${s.enabled !== false ? "checked" : ""} title="Mostrar no site" />
          <input type="text" data-cfg-shape-lbl="${idx}" value="${escapeHtml(s.label)}" />
          <input type="number" step="0.25" min="0" data-cfg-shape-price="${idx}" value="${Number(s.price) || 0}" style="max-width:92px;" />
          <span class="tiny-note" style="margin:0;">€</span>
          <button type="button" class="btn-icon" data-cfg-shape-del="${idx}" title="Remover">✕</button>
        </div>`
      )
      .join("");
  }

  const finEl = document.getElementById("cfg-finishes-list");
  if (finEl) {
    finEl.innerHTML = customizerCfg.finishes
      .map(
        (f, idx) => `
        <label class="cfg-chip">
          <input type="checkbox" data-cfg-fin-en="${idx}" ${f.enabled !== false ? "checked" : ""} />
          <span>${escapeHtml(f.label)}</span>
          <button type="button" class="cfg-chip-x" data-cfg-fin-del="${idx}" aria-label="Remover">✕</button>
        </label>`
      )
      .join("");
  }

  const baseEl = document.getElementById("cfg-basecolors-list");
  if (baseEl) {
    baseEl.innerHTML = customizerCfg.baseColors
      .map(
        (c, idx) => `
        <span class="cfg-chip">
          <i class="cfg-dot" style="background:${escapeHtml(c.hex)};"></i>
          <span>${escapeHtml(c.name)}</span>
          <button type="button" class="cfg-chip-x" data-cfg-base-del="${idx}" aria-label="Remover">✕</button>
        </span>`
      )
      .join("");
  }

  const ribEl = document.getElementById("cfg-ribboncolors-list");
  if (ribEl) {
    ribEl.innerHTML = customizerCfg.ribbonColors
      .map(
        (c, idx) => `
        <span class="cfg-chip">
          <i class="cfg-dot" style="background:${escapeHtml(c.hex)};"></i>
          <span>${escapeHtml(c.name)}</span>
          <button type="button" class="cfg-chip-x" data-cfg-rib-del="${idx}" aria-label="Remover">✕</button>
        </span>`
      )
      .join("");
  }
}

function initCustomizerConfigManager() {
  renderCustomizerConfigLists();

  const addShapeBtn = document.getElementById("btn-add-cfg-shape");
  if (addShapeBtn) {
    addShapeBtn.addEventListener("click", () => {
      const lbl = document.getElementById("new-shape-label").value.trim();
      const price = Number(document.getElementById("new-shape-price").value) || 5;
      const visual = document.getElementById("new-shape-visual").value || "heart";
      if (!lbl) return;
      customizerCfg.shapes.push({
        id: "custom_" + Date.now().toString(36),
        visual,
        label: lbl,
        price,
        enabled: true
      });
      document.getElementById("new-shape-label").value = "";
      document.getElementById("new-shape-price").value = "";
      renderCustomizerConfigLists();
    });
  }

  const addFinBtn = document.getElementById("btn-add-cfg-finish");
  if (addFinBtn) {
    addFinBtn.addEventListener("click", () => {
      const lbl = document.getElementById("new-finish-label").value.trim();
      if (!lbl) return;
      customizerCfg.finishes.push({
        id: "fin_" + Date.now().toString(36),
        label: lbl,
        enabled: true
      });
      document.getElementById("new-finish-label").value = "";
      renderCustomizerConfigLists();
    });
  }

  const addBaseBtn = document.getElementById("btn-add-cfg-base");
  if (addBaseBtn) {
    addBaseBtn.addEventListener("click", () => {
      const hex = document.getElementById("new-base-hex").value;
      const name = document.getElementById("new-base-name").value.trim();
      if (!name) return;
      customizerCfg.baseColors.push({ hex, name });
      document.getElementById("new-base-name").value = "";
      renderCustomizerConfigLists();
    });
  }

  const addRibBtn = document.getElementById("btn-add-cfg-ribbon");
  if (addRibBtn) {
    addRibBtn.addEventListener("click", () => {
      const hex = document.getElementById("new-ribbon-hex").value;
      const name = document.getElementById("new-ribbon-name").value.trim();
      if (!name) return;
      customizerCfg.ribbonColors.push({ hex, name });
      document.getElementById("new-ribbon-name").value = "";
      renderCustomizerConfigLists();
    });
  }

  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-cfg-shape-en]")) {
      customizerCfg.shapes[Number(e.target.dataset.cfgShapeEn)].enabled = e.target.checked;
    } else if (e.target.matches("[data-cfg-shape-lbl]")) {
      customizerCfg.shapes[Number(e.target.dataset.cfgShapeLbl)].label = e.target.value.trim();
    } else if (e.target.matches("[data-cfg-shape-price]")) {
      customizerCfg.shapes[Number(e.target.dataset.cfgShapePrice)].price = Math.max(0, Number(e.target.value) || 0);
    } else if (e.target.matches("[data-cfg-fin-en]")) {
      customizerCfg.finishes[Number(e.target.dataset.cfgFinEn)].enabled = e.target.checked;
    }
  });

  document.addEventListener("click", (e) => {
    const sDel = e.target.closest("[data-cfg-shape-del]");
    if (sDel) {
      customizerCfg.shapes.splice(Number(sDel.dataset.cfgShapeDel), 1);
      renderCustomizerConfigLists();
      return;
    }
    const fDel = e.target.closest("[data-cfg-fin-del]");
    if (fDel) {
      customizerCfg.finishes.splice(Number(fDel.dataset.cfgFinDel), 1);
      renderCustomizerConfigLists();
      return;
    }
    const bDel = e.target.closest("[data-cfg-base-del]");
    if (bDel) {
      customizerCfg.baseColors.splice(Number(bDel.dataset.cfgBaseDel), 1);
      renderCustomizerConfigLists();
      return;
    }
    const rDel = e.target.closest("[data-cfg-rib-del]");
    if (rDel) {
      customizerCfg.ribbonColors.splice(Number(rDel.dataset.cfgRibDel), 1);
      renderCustomizerConfigLists();
    }
  });

  const saveBtn = document.getElementById("btn-save-customizer-cfg");
  if (saveBtn) {
    saveBtn.addEventListener("click", async () => {
      if (!supabaseClient || !currentUser) {
        showToast("Faça login para guardar o Estúdio.");
        return;
      }
      customizerCfg.nameFee = Math.max(0, Number(document.getElementById("cfg-name-fee").value) || 0);
      customizerCfg.giftboxFee = Math.max(0, Number(document.getElementById("cfg-giftbox-fee").value) || 0);

      const { error } = await supabaseClient
        .from("store_settings")
        .update({ customizer_config: customizerCfg, updated_at: new Date().toISOString() })
        .eq("id", 1);

      if (error) {
        showToast("Erro ao guardar Estúdio: " + error.message);
        return;
      }
      storeSettings.customizer_config = customizerCfg;
      showToast("Estúdio de Personalização guardado e publicado no site!");
    });
  }
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initEvents();
  initAuthEvents();
  initWebOrdersEvents();
  renderAll();
  initBackendSync();
});
