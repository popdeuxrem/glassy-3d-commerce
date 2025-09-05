# 📌 Glassy 3D Commerce Project Board

A Kanban board for tracking the 7-day build of the Glassy 3D Commerce + Admin/CRM platform, expanded with security, AI, and developer-experience enhancements.

---

## 🗂️ Backlog
### Core Build
- [ ] Generate full repo baseline (monorepo scaffold, infra, CI/CD, README)  
- [ ] Setup Prisma schema & migrations (Product, Order)  
- [x] Implement NOWPayments + XAIGATE integration ✅  
- [x] Add webhook idempotency + HMAC verification ✅  
- [ ] Design glassy storefront pages (/ , /shop, /product/[id])  
- [ ] Add 3D hero (R3F) + motion system (Framer Motion, ScrollReveal)  
- [ ] Harden backend security (Helmet, rate limiting, CSRF, CORS)  
- [ ] Configure Dockerfiles + docker-compose for AlmaLinux VPS  
- [ ] Scaffold admin dashboard (/dashboard/* routes)  
- [ ] Implement RBAC (Merchant, User, MerchantUser)  
- [ ] Build CRM features (Customers, Deals, Tickets, Campaigns)  
- [ ] Add analytics charts (KPIs, funnels, cohorts)  
- [ ] Style admin dashboard with glassy UI components  
- [ ] Create GitHub Actions workflow (deploy-vps.yml)  
- [ ] Configure AlmaLinux deployment (dnf, firewalld, SELinux, systemd)  
- [ ] Setup Postgres backup scripts (pg_dump + cron)  
- [ ] Deploy full stack to VPS and run E2E flow  

### Security Hardening (see [NOTES.md → Security Considerations](NOTES.md#-security-considerations))
- [ ] Enforce scoped API keys per merchant and integration  
- [ ] Add secrets rotation logic (JWT + HMAC keys)  
- [ ] Integrate monitoring/observability (Prometheus/Grafana or healthchecks.io)  
- [ ] Implement fraud detection engine (basic anomaly rules)  
- [ ] Add tamper-evident AuditLog with hash chaining  

### UI/UX Polish (see [NOTES.md → Design Ideas](NOTES.md#-design-ideas))
- [ ] Add dark/light mode toggle (Tailwind class strategy)  
- [ ] Add loading skeletons for 3D models and API data  
- [ ] Add keyboard shortcuts in dashboard (search, new order, assign ticket)  
- [ ] Enhance KPI cards with neon borders and glass blur  
- [ ] Add Storybook for `packages/ui` components  

### AI/Automation (see [NOTES.md → Business Extensions](NOTES.md#-business-extensions))
- [ ] Implement AI-powered support bot in `/support` (FAQ + docs)  
- [ ] Add product metadata generator (SEO, tags, alt text)  
- [ ] Add AI-powered product recommendations (similarity scores)  

### Developer Experience (see [NOTES.md → Future Enhancements](NOTES.md#-future-enhancements))
- [ ] Configure Prettier + ESLint + Husky for clean commits  
- [ ] Add GitHub Issue Templates (bug, feature)  
- [ ] Add Playwright snapshot tests for glassy UI  
- [ ] Add daily `CHANGELOG.md` generation in CI  
- [ ] Add Lighthouse CI budget checks (LCP, CLS, bundle size)  

---

## 🚧 In Progress
*(move tasks here while you’re working on them)*  

---

## ✅ Done
*(move tasks here when complete)*  

---

# 📅 Suggested Sprint Plan

### **Day 1 — Foundation (GPT-5)**
- [ ] Generate repo baseline  
- [ ] Verify repo tree completeness  

### **Day 2 — Database & Payments (GPT-5)**
- [x] Prisma migrations ✅  
- [x] Payment routes + webhook verification ✅  

### **Day 3 — Storefront UI (GPT-4o)**
- [ ] Glassy design tokens  
- [ ] 3D hero + animations  
- [ ] Add loading skeletons for product cards  

### **Day 4 — Security & Infra (GPT-5)**
- [ ] Harden backend (Helmet, rate limiting, CSRF, CORS)  
- [ ] Production Dockerfiles + Compose  
- [ ] Add scoped API keys + JWT rotation  

### **Day 5 — Admin Scaffolding (GPT-5)**
- [ ] Dashboard routes  
- [ ] RBAC + Prisma seed  
- [ ] AuditLog tamper-evident logging  

### **Day 6 — CRM + Analytics UI (GPT-4o)**
- [ ] Glassy tables + Kanban pipeline  
- [ ] Analytics charts  
- [ ] Add keyboard shortcuts in dashboard  

### **Day 7 — CI/CD + Deploy (GPT-5)**
- [ ] GitHub Actions pipeline  
- [ ] AlmaLinux setup + backup cron  
- [ ] VPS deployment & full E2E test  
- [ ] Lighthouse CI checks  
- [ ] Generate daily `CHANGELOG.md`  

---

## 🚀 Stretch Goals
- [ ] AI shopping assistant integrated into storefront  
- [ ] Marketplace mode (multi-tenant storefronts)  
- [ ] Mobile app with React Native (reuse packages/ui)  



## In Progress

- [x] Backend: Add JWT/OIDC auth, CSRF enforcement, RBAC server middleware
- [x] Worker: BullMQ queue with campaign + webhook retry jobs
- [ ] Wire up worker service in docker-compose.yml and deploy

## Done

- [x] Design /shop with filter + search
- [x] Add GlassTable, GlassBadge, GlassDialog, GlassStat to packages/ui
- [x] Apply GlassTable to /dashboard/orders
- [x] Apply GlassStat to /dashboard/analytics


## Done

- [x] Wire queue routes: /api/campaigns/launch + /api/webhooks/retry/:id
- [x] Compose: Add worker service, Redis volumes, restart policy
