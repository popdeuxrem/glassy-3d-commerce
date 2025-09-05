# ⚡ Glassy 3D Commerce Platform

A **futuristic, enterprise-grade 3D e-commerce platform** for global businesses.  
Sell products, accept **crypto & fiat→USDC payments**, and showcase them in an **immersive glassy 3D storefront**.  

This repo scaffolds the project from **start → production**, with full architecture, dev instructions, and deliverables.

---

## 🚀 Features

- **3D Glassy Storefront** — React Three Fiber (R3F), Tailwind CSS, Framer Motion, ScrollReveal  
- **Crypto + Fiat Payments** — NOWPayments & XAIGATE (non-custodial, KYC-light)  
- **Dynamic Product Management** — External APIs (Shopify/Woo/Headless CMS), CRON + webhook sync  
- **Merchant Dashboard** — Analytics, product sync, settlement history  
- **Glassy UI** — Neon + frosted-glass design system, responsive & accessible  
- **Full Security** — Zod validation, secure headers, rate limiting, webhook verification  
- **Enterprise DevOps** — Dockerized, CI/CD with GitHub Actions, **AlmaLinux VPS** deployment with Caddy reverse proxy & SSL  

---

## 🧱 Architecture

**Frontend**  
- Next.js (App Router, TypeScript, SSR/ISR)  
- Tailwind CSS (glassy design tokens)  
- React Three Fiber (3D) + drei  
- Framer Motion & ScrollReveal  

**Backend**  
- Node.js with Fastify (or NestJS)  
- Prisma ORM with PostgreSQL  
- Zod validation everywhere  
- pino logs + OpenTelemetry  

**Infrastructure**  
- AlmaLinux 8/9 VPS  
- Docker + Docker Compose  
- Caddy (reverse proxy, auto TLS, HTTP/2/3)  
- Postgres (local container or Neon/Supabase)  
- Redis (optional, queues/caching)  

---

## 📦 Project Structure

```
apps/
  web/        # Next.js frontend
  api/        # Fastify/NestJS backend
packages/
  ui/         # Shared glassy UI components
  config/     # Shared TS config, eslint, etc
infra/
  docker/     # Dockerfiles
  compose/    # docker-compose.yml + Caddyfile
  ci/         # GitHub Actions workflows
```

---

## 🌐 Pages

- `/` — Animated **3D hero** (glassy CTA, neon grid, floating 3D object)  
- `/shop` — Filterable 3D product grid (fiat + USDC pricing)  
- `/product/[id]` — Detail with AR/3D model, live rates, Buy Now  
- `/checkout` — Dual checkout: NOWPayments / XAIGATE, WalletConnect optional  
- `/dashboard` — Merchant analytics, product sync, settlement history  
- `/about`, `/faq`, `/privacy`, `/terms`, `/support` — Auto-generated legal pages  

---

## 💸 Payments Integration

**Providers**  
- NOWPayments (300+ cryptos)  
- XAIGATE (multi-chain stablecoins, fiat→USDC)  

**Flow**  
- `POST /api/payments/initiate` → creates invoice, returns pay URL + fiat/USDC snapshot  
- `POST /api/payments/webhook` → validates signature, updates order (`PENDING → CONFIRMED/FAILED/EXPIRED`)  
- Idempotent retries & tamper-evident logs  

**Non-custodial**  
- Merchant wallets configurable in dashboard  
- Instant settlement supported  

---

## 🔐 Security & Compliance

- Zod schemas on all inputs  
- Secure headers with Helmet  
- CSRF + CORS on dashboard  
- Idempotency keys on payments/webhooks  
- Audit logs with hash chaining  
- Dependency scanning in CI (npm audit + osv-scanner)  

---

## 🎨 Glassy Visual System

- **Glasmorphism**: `backdrop-blur: 16px; background: rgba(255,255,255,0.06)`  
- **Neon accents**: Purple (`#9b5cff`), Cyan (`#00eaff`), Lime (`#8cff6f`)  
- **3D**: R3F scenes with LOD, SSR fallback, adaptive DPR  
- **Motion**: Framer Motion transitions + ScrollReveal  
- **Accessibility**: WCAG AA contrast, reduced-motion, ARIA  

---

## 📊 Data Model (Prisma)

```prisma
model Product {
  id          String   @id @default(cuid())
  slug        String   @unique
  title       String
  description String
  priceFiat   Decimal
  stock       Int
  modelUrl    String?
  images      Json
  attributes  Json
  active      Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Order {
  id         String   @id @default(cuid())
  productId  String
  qty        Int
  rateUSDC   Decimal
  amountFiat Decimal
  amountUSDC Decimal
  status     String   // PENDING|CONFIRMED|FAILED|EXPIRED
  provider   String   // NOWPAYMENTS|XAIGATE|WALLET
  invoiceId  String?  @unique
  walletTo   String?
  meta       Json
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  product    Product  @relation(fields: [productId], references: [id])
}
```

---

## 🧪 Testing & CI/CD

**Unit Tests**: Vitest + React Testing Library  
**E2E Tests**: Playwright → simulate checkout → webhook → confirmed order  
**Visual Regression**: Storybook + Chromatic  
**Performance Budgets (Lighthouse CI)**:  
- LCP ≤ 2.8s  
- TTI ≤ 3.5s  
- CLS ≤ 0.1  
- JS bundle ≤ 220KB gz  

**CI Pipeline**  
- Build → lint, typecheck, tests  
- Security → audit, osv, license scan  
- Deploy → Docker image build & push + SSH rollout to VPS  

---

## 🖥️ VPS Deployment (AlmaLinux 8/9)

### System Prep
```bash
sudo dnf -y update
sudo dnf -y install curl git vim epel-release
```

### Firewall
```bash
sudo systemctl enable --now firewalld
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
```

### Docker + Compose
```bash
sudo dnf -y remove podman buildah || true
sudo dnf config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
sudo dnf -y install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
newgrp docker
```

### SELinux Adjustments
```bash
sudo setsebool -P httpd_can_network_connect 1
sudo setsebool -P httpd_can_network_connect_db 1
sudo chcon -Rt svirt_sandbox_file_t /opt/glassy/volumes
```

### Directory Layout
```
/opt/glassy/
  env/.env
  compose/docker-compose.yml
  compose/Caddyfile
  volumes/caddy
  volumes/postgres
  backups/
```

### Deployment
```bash
cd /opt/glassy/compose
docker compose --env-file ../env/.env up -d
```

### Migrations
```bash
docker compose exec api npx prisma migrate deploy
```

### Systemd (auto-start)
```ini
[Unit]
Description=Glassy 3D Commerce
After=docker.service
Requires=docker.service

[Service]
WorkingDirectory=/opt/glassy/compose
ExecStart=/usr/bin/docker compose --env-file ../env/.env up -d
ExecStop=/usr/bin/docker compose down
Restart=always

[Install]
WantedBy=multi-user.target
```
```bash
sudo systemctl daemon-reload
sudo systemctl enable --now glassy
```

### Backups (pg_dump daily 02:30)
```bash
#!/usr/bin/env bash
set -Eeuo pipefail
STAMP=$(date +%F_%H%M)
docker exec $(docker ps --format '{{.Names}}' | grep postgres)   pg_dump -U user -d glassy | gzip > /opt/glassy/backups/pg_${STAMP}.sql.gz
find /opt/glassy/backups -type f -mtime +7 -delete
```
```bash
chmod +x /opt/glassy/backups/backup.sh
(crontab -l; echo "30 2 * * * /opt/glassy/backups/backup.sh") | crontab -
```

---

## ✅ Definition of Done

- All pages content-complete (no placeholders).  
- Payments fully integrated (NP + XAIGATE test keys).  
- Webhooks idempotent & retry-safe.  
- Glassy UI meets accessibility + performance budgets.  
- CI/CD builds + deploys to AlmaLinux VPS.  
- HTTPS auto-renew active via Caddy.  
- README clear and deployable.  

---

## 📜 License

MIT — free to build, remix, and deploy.
