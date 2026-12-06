const express = require("express");
const crypto = require("crypto");
const path = require("path");
const { Pool } = require("pg");

const PORT = Number(process.env.PORT) || 3000;
const DATABASE_URL = process.env.DATABASE_URL;
const SESSION_SECRET = process.env.SESSION_SECRET || "dev_insecure_change_me";
const COOKIE_SECURE = process.env.COOKIE_SECURE === "true";
const COOKIE_NAME = "bd_atelier_session";

if (!DATABASE_URL) {
  console.error("ERRO: DATABASE_URL não definida.");
  process.exit(1);
}

const pool = new Pool({
  connectionString: DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
});

// Password hashing with Node built-in scrypt (zero native build deps)
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const key = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${key}`;
}

function verifyPassword(password, stored) {
  const [salt, keyHex] = String(stored || "").split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(keyHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

// Signed stateless session token (HMAC-SHA256)
function createSessionToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(data).digest("base64url");
  return `${data}.${sig}`;
}

function readSessionToken(token) {
  if (!token || !token.includes(".")) return null;
  const [data, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", SESSION_SECRET).update(data).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  header.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx > -1) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  });
  return out;
}

// Seed default users (daniel & bella) from env
async function seedUsers() {
  const users = [
    {
      username: "daniel",
      displayName: "Daniel",
      password: process.env.DANIEL_PASSWORD || "TrocaDaniel2026!"
    },
    {
      username: "bella",
      displayName: "Bella",
      password: process.env.BELLA_PASSWORD || "TrocaBella2026!"
    }
  ];

  for (const u of users) {
    const hash = hashPassword(u.password);
    await pool.query(
      `INSERT INTO users (username, display_name, password_hash)
       VALUES ($1, $2, $3)
       ON CONFLICT (username) DO UPDATE
       SET display_name = EXCLUDED.display_name,
           password_hash = EXCLUDED.password_hash`,
      [u.username, u.displayName, hash]
    );
  }
}

const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "15mb" }));

// Block search engines at HTTP header level too
app.use((req, res, next) => {
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
  next();
});

// Auth middleware
function requireAuth(req, res, next) {
  const cookies = parseCookies(req.headers.cookie);
  const session = readSessionToken(cookies[COOKIE_NAME]);
  if (!session) {
    return res.status(401).json({ error: "Não autenticado" });
  }
  req.user = session;
  next();
}

// Health check
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, db: "postgresql" });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Auth routes
app.get("/api/me", (req, res) => {
  const cookies = parseCookies(req.headers.cookie);
  const session = readSessionToken(cookies[COOKIE_NAME]);
  if (!session) return res.json({ authenticated: false });
  res.json({
    authenticated: true,
    user: { username: session.username, displayName: session.displayName }
  });
});

app.post("/api/login", async (req, res) => {
  try {
    const username = String(req.body.username || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const result = await pool.query(
      "SELECT username, display_name, password_hash FROM users WHERE username = $1",
      [username]
    );
    const user = result.rows[0];
    if (!user || !verifyPassword(password, user.password_hash)) {
      return res.status(401).json({ error: "Utilizador ou palavra-passe incorretos." });
    }

    const token = createSessionToken({
      username: user.username,
      displayName: user.display_name,
      exp: Date.now() + 30 * 24 * 60 * 60 * 1000 // 30 dias
    });

    const cookieFlags = [
      `${COOKIE_NAME}=${encodeURIComponent(token)}`,
      "Path=/",
      "HttpOnly",
      "SameSite=Lax",
      `Max-Age=${30 * 24 * 60 * 60}`
    ];
    if (COOKIE_SECURE) cookieFlags.push("Secure");
    res.setHeader("Set-Cookie", cookieFlags.join("; "));
    res.json({ ok: true, user: { username: user.username, displayName: user.display_name } });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Erro interno ao autenticar." });
  }
});

app.post("/api/logout", (req, res) => {
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
  res.json({ ok: true });
});

// Load entire workspace state from normalized PostgreSQL tables
app.get("/api/state", requireAuth, async (req, res) => {
  try {
    const [
      products,
      sales,
      expenses,
      shopping,
      checklist,
      patterns,
      fixedCosts,
      clients,
      notes,
      legalSteps
    ] = await Promise.all([
      pool.query("SELECT * FROM products ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM sales ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM expenses ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM shopping_items ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM checklist_items ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM patterns ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM fixed_costs ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM clients ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM notes ORDER BY sort_order ASC"),
      pool.query("SELECT * FROM legal_steps ORDER BY sort_order ASC")
    ]);

    const isEmpty =
      products.rows.length === 0 &&
      shopping.rows.length === 0 &&
      checklist.rows.length === 0 &&
      patterns.rows.length === 0;

    if (isEmpty) {
      return res.json({ empty: true });
    }

    res.json({
      empty: false,
      data: {
        presentProducts: products.rows.map((r) => ({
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
        sales: sales.rows.map((r) => ({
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
        expenses: expenses.rows.map((r) => ({
          id: r.id,
          date: r.exp_date,
          desc: r.description,
          cat: r.cat,
          amount: Number(r.amount),
          who: r.paid_by,
          nif: r.has_nif
        })),
        shopping: shopping.rows.map((r) => ({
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
        checklist: checklist.rows.map((r) => ({
          id: r.id,
          phase: r.phase,
          cat: r.cat,
          title: r.title,
          detail: r.detail,
          owner: r.owner,
          priority: r.priority,
          done: r.done
        })),
        patterns: patterns.rows.map((r) => ({
          id: r.id,
          name: r.name,
          level: r.level,
          fabric: r.fabric,
          hours: r.hours,
          measures: r.measures,
          tip: r.tip,
          status: r.status
        })),
        fixedCosts: fixedCosts.rows.map((r) => ({
          id: r.id,
          name: r.name,
          amount: Number(r.amount)
        })),
        clients: clients.rows.map((r) => ({
          id: r.id,
          name: r.name,
          piece: r.piece,
          measures: r.measures,
          status: r.status,
          price: Number(r.price)
        })),
        notes: notes.rows.map((r) => ({
          id: r.id,
          text: r.text,
          author: r.author,
          date: r.note_date
        })),
        legalSteps: legalSteps.rows.map((r) => ({
          id: r.id,
          title: r.title,
          desc: r.description,
          done: r.done
        }))
      }
    });
  } catch (err) {
    console.error("GET /api/state error:", err);
    res.status(500).json({ error: "Erro ao ler base de dados." });
  }
});

// Save entire workspace state atomically into PostgreSQL tables
app.put("/api/state", requireAuth, async (req, res) => {
  const d = req.body;
  if (!d || typeof d !== "object") {
    return res.status(400).json({ error: "Payload inválido." });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    await client.query(
      "TRUNCATE products, sales, expenses, shopping_items, checklist_items, patterns, fixed_costs, clients, notes, legal_steps"
    );

    const prods = Array.isArray(d.presentProducts) ? d.presentProducts : [];
    for (let i = 0; i < prods.length; i++) {
      const p = prods[i];
      await client.query(
        `INSERT INTO products (id, name, cat, skill, cost, price, stock, materials, image, tip, status, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
        [
          p.id,
          p.name || "",
          p.cat || "Decoração",
          p.skill || "",
          Number(p.cost) || 0,
          Number(p.price) || 0,
          Math.max(0, Number(p.stock) || 0),
          p.materials || "",
          p.image || "",
          p.tip || "",
          p.status || "Por testar",
          i
        ]
      );
    }

    const sales = Array.isArray(d.sales) ? d.sales : [];
    for (let i = 0; i < sales.length; i++) {
      const s = sales[i];
      await client.query(
        `INSERT INTO sales (id, sale_date, buyer, product_id, product_name, qty, unit_cost, total, method, paid, invoiced, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
        [
          s.id,
          s.date || "",
          s.buyer || "",
          s.productId || "__custom__",
          s.productName || "",
          Math.max(1, Number(s.qty) || 1),
          Number(s.unitCost) || 0,
          Number(s.total) || 0,
          s.method || "MB WAY",
          s.paid || "Pago",
          s.invoiced || "Não",
          i
        ]
      );
    }

    const expenses = Array.isArray(d.expenses) ? d.expenses : [];
    for (let i = 0; i < expenses.length; i++) {
      const ex = expenses[i];
      await client.query(
        `INSERT INTO expenses (id, exp_date, description, cat, amount, paid_by, has_nif, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
        [
          ex.id,
          ex.date || "",
          ex.desc || "",
          ex.cat || "Materiais",
          Number(ex.amount) || 0,
          ex.who || "Conta Projeto",
          ex.nif || "Sim",
          i
        ]
      );
    }

    const shopping = Array.isArray(d.shopping) ? d.shopping : [];
    for (let i = 0; i < shopping.length; i++) {
      const s = shopping[i];
      await client.query(
        `INSERT INTO shopping_items (id, phase, name, cat, tier, qty, price, note, bought, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
        [
          s.id,
          s.phase || "Futuro",
          s.name || "",
          s.cat || "Artesanato & Decoração",
          s.tier || "Essencial",
          Math.max(1, Number(s.qty) || 1),
          Number(s.price) || 0,
          s.note || "",
          Boolean(s.bought),
          i
        ]
      );
    }

    const checklist = Array.isArray(d.checklist) ? d.checklist : [];
    for (let i = 0; i < checklist.length; i++) {
      const c = checklist[i];
      await client.query(
        `INSERT INTO checklist_items (id, phase, cat, title, detail, owner, priority, done, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [
          c.id,
          c.phase || "Futuro",
          c.cat || "Geral",
          c.title || "",
          c.detail || "",
          c.owner || "Ambos",
          c.priority || "Média",
          Boolean(c.done),
          i
        ]
      );
    }

    const patterns = Array.isArray(d.patterns) ? d.patterns : [];
    for (let i = 0; i < patterns.length; i++) {
      const p = patterns[i];
      await client.query(
        `INSERT INTO patterns (id, name, level, fabric, hours, measures, tip, status, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [
          p.id,
          p.name || "",
          p.level || "",
          p.fabric || "",
          p.hours || "",
          p.measures || "",
          p.tip || "",
          p.status || "Por estudar",
          i
        ]
      );
    }

    const fixed = Array.isArray(d.fixedCosts) ? d.fixedCosts : [];
    for (let i = 0; i < fixed.length; i++) {
      const f = fixed[i];
      await client.query(
        `INSERT INTO fixed_costs (id, name, amount, sort_order) VALUES ($1,$2,$3,$4)`,
        [f.id, f.name || "", Number(f.amount) || 0, i]
      );
    }

    const clients = Array.isArray(d.clients) ? d.clients : [];
    for (let i = 0; i < clients.length; i++) {
      const c = clients[i];
      await client.query(
        `INSERT INTO clients (id, name, piece, measures, status, price, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [
          c.id,
          c.name || "",
          c.piece || "",
          c.measures || "",
          c.status || "Orçamento",
          Number(c.price) || 0,
          i
        ]
      );
    }

    const notes = Array.isArray(d.notes) ? d.notes : [];
    for (let i = 0; i < notes.length; i++) {
      const n = notes[i];
      await client.query(
        `INSERT INTO notes (id, text, author, note_date, sort_order) VALUES ($1,$2,$3,$4,$5)`,
        [n.id, n.text || "", n.author || "Ambos", n.date || "", i]
      );
    }

    const legal = Array.isArray(d.legalSteps) ? d.legalSteps : [];
    for (let i = 0; i < legal.length; i++) {
      const l = legal[i];
      await client.query(
        `INSERT INTO legal_steps (id, title, description, done, sort_order) VALUES ($1,$2,$3,$4,$5)`,
        [l.id, l.title || "", l.desc || "", Boolean(l.done), i]
      );
    }

    await client.query("COMMIT");
    res.json({ ok: true });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("PUT /api/state error:", err);
    res.status(500).json({ error: "Erro ao gravar na base de dados." });
  } finally {
    client.release();
  }
});

// Serve static frontend files (never expose server.js, .env, db/)
const ALLOWED_STATIC = new Set([
  "/",
  "/index.html",
  "/styles.css",
  "/data.js",
  "/app.js",
  "/robots.txt"
]);

app.use((req, res, next) => {
  if (ALLOWED_STATIC.has(req.path)) {
    const file = req.path === "/" ? "index.html" : req.path.slice(1);
    return res.sendFile(path.join(__dirname, file));
  }
  next();
});

app.use((req, res) => {
  res.status(404).send("Not found");
});

// Start server after seeding users
seedUsers()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Bella & Daniel Atelier Server ativo na porta ${PORT} (PostgreSQL ligado)`);
    });
  })
  .catch((err) => {
    console.error("Falha ao inicializar PostgreSQL:", err);
    process.exit(1);
  });
