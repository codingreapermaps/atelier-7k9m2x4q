# Deploy na VPS Linux (PostgreSQL + HTTPS Automático + Login)

Este projeto corre em 3 contentores Docker leves:
1. **`db`** — **PostgreSQL 16** (base de dados relacional real com 11 tabelas normalizadas em `db/init.sql` e volume persistente `pgdata`).
2. **`app`** — **Node.js + Express** (`server.js`) com autenticação para o **Daniel** e a **Bella**, API REST ligada ao PostgreSQL e bloqueio `noindex` contra motores de busca.
3. **`caddy`** — **Caddy** com certificado **HTTPS (Let's Encrypt) automático**.

---

## 1. Requisitos na VPS Linux (Ubuntu / Debian)

Se ainda não tiveres Docker instalado na VPS:

```bash
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
```

Abre as portas **80** e **443** na firewall (ex: UFW):

```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
```

---

## 2. Clonar e configurar o `.env` na VPS

```bash
git clone https://github.com/codingreapermaps/atelier-7k9m2x4q.git bella-daniel
cd bella-daniel
cp .env.example .env
nano .env
```

Dentro do `.env`, altera:
- **`APP_DOMAIN`**:
  - Se tens domínio próprio: aponta um registo `A` para o IP da VPS (ex: `atelier.oteudominio.pt`).
  - Se **não** tens domínio próprio, podes usar `IP-DA-VPS.sslip.io` (ex: `123-45-67-89.sslip.io`) — o Caddy gera **HTTPS válido gratuito automaticamente**!
- **`POSTGRES_PASSWORD`**: uma password forte para o PostgreSQL.
- **`SESSION_SECRET`**: gera um segredo com `openssl rand -hex 32`.
- **`DANIEL_PASSWORD`** e **`BELLA_PASSWORD`**: as palavras-passe que tu e a Bella vão usar no ecrã de Login.

---

## 3. Arrancar tudo (1 comando!)

```bash
docker compose up -d --build
```

Verifica se está tudo operacional:

```bash
docker compose ps
docker compose logs -f app
```

Deves ver: `Bella & Daniel Atelier Server ativo na porta 3000 (PostgreSQL ligado)`.

Agora basta abrir `https://o-teu-dominio` no PC ou no telemóvel da Bella, fazer login (`daniel` ou `bella`), e **tudo sincroniza automaticamente com o PostgreSQL**!

---

## 4. Comandos úteis (Atualizar & Backup da BD)

**Atualizar após alterações no Git:**
```bash
git pull && docker compose up -d --build
```

**Fazer backup da base de dados PostgreSQL:**
```bash
docker compose exec db pg_dump -U atelier_user atelier_bd > backup_$(date +%F).sql
```
