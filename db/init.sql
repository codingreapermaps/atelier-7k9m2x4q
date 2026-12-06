-- Schema PostgreSQL real para Bella & Daniel Atelier ERP
-- Valores monetários em NUMERIC(10,2), timestamps em TIMESTAMPTZ, constraints e índices.

CREATE TABLE IF NOT EXISTS users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  cat TEXT NOT NULL DEFAULT 'Decoração',
  skill TEXT NOT NULL DEFAULT '',
  cost NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (cost >= 0),
  price NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  materials TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '',
  tip TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Por testar',
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sales (
  id TEXT PRIMARY KEY,
  sale_date TEXT NOT NULL,
  buyer TEXT NOT NULL,
  product_id TEXT NOT NULL DEFAULT '__custom__',
  product_name TEXT NOT NULL,
  qty INTEGER NOT NULL DEFAULT 1 CHECK (qty >= 1),
  unit_cost NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (unit_cost >= 0),
  total NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (total >= 0),
  method TEXT NOT NULL DEFAULT 'MB WAY',
  paid TEXT NOT NULL DEFAULT 'Pago',
  invoiced TEXT NOT NULL DEFAULT 'Não',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS expenses (
  id TEXT PRIMARY KEY,
  exp_date TEXT NOT NULL,
  description TEXT NOT NULL,
  cat TEXT NOT NULL DEFAULT 'Materiais',
  amount NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (amount >= 0),
  paid_by TEXT NOT NULL DEFAULT 'Conta Projeto',
  has_nif TEXT NOT NULL DEFAULT 'Sim',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS shopping_items (
  id TEXT PRIMARY KEY,
  phase TEXT NOT NULL DEFAULT 'Presente',
  name TEXT NOT NULL,
  cat TEXT NOT NULL DEFAULT 'Artesanato & Decoração',
  tier TEXT NOT NULL DEFAULT 'Essencial',
  qty INTEGER NOT NULL DEFAULT 1 CHECK (qty >= 1),
  price NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (price >= 0),
  note TEXT NOT NULL DEFAULT '',
  bought BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS checklist_items (
  id TEXT PRIMARY KEY,
  phase TEXT NOT NULL DEFAULT 'Presente',
  cat TEXT NOT NULL,
  title TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT '',
  owner TEXT NOT NULL DEFAULT 'Ambos',
  priority TEXT NOT NULL DEFAULT 'Média',
  done BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS patterns (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  level TEXT NOT NULL,
  fabric TEXT NOT NULL DEFAULT '',
  hours TEXT NOT NULL DEFAULT '',
  measures TEXT NOT NULL DEFAULT '',
  tip TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Por estudar',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS fixed_costs (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  amount NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (amount >= 0),
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS clients (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  piece TEXT NOT NULL,
  measures TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Orçamento',
  price NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (price >= 0),
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY,
  text TEXT NOT NULL,
  author TEXT NOT NULL DEFAULT 'Ambos',
  note_date TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS legal_steps (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  done BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_shopping_phase ON shopping_items (phase);
CREATE INDEX IF NOT EXISTS idx_checklist_phase ON checklist_items (phase);
CREATE INDEX IF NOT EXISTS idx_sales_created ON sales (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_expenses_created ON expenses (created_at DESC);
