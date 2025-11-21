# 🏨 IdeaHoliday Partner Dashboard + PMS + Channel Manager

End-to-end developer prompt for building the IdeaHoliday Partner Platform. Captures multi-tenant PMS, real-time channel sync, settlements, and integrations—ready for Cursor/Copilot ingestion plus a working MVP quick-start.

---

## 🎯 Goal
Deliver a modular Partner Dashboard that unifies PMS, channel manager, settlements, APIs/webhooks, and manager-friendly UI so every hotel can manage rates, allotments, bookings (OTA/manual), payouts, and audits without double-booking.

---

## 📘 Product Blueprint (Developer Prompt)

### 1) High-level requirements
- Multi-tenant hotels with RBAC (owner, manager, front-desk, accountant, admin).
- Room-type + rate-plan CRUD, inventory calendars, bulk allotment updates.
- Real-time booking lifecycle from IdeaHoliday, OTAs, websites, and manual walk-ins.
- Bi-directional channel manager: push availability/rates, ingest OTA bookings via secure webhooks.
- Booking states: confirm, modify, cancel, no-show, refund, voucher/PNR generation.
- Financials: settlements ledger, commissions, payouts, adjustable fees/taxes.
- Notifications: Email/SMS/WhatsApp + in-app feed for bookings, cancellations, payouts.
- Auditability: every change to inventory, pricing, bookings, users.
- Security: OAuth2/JWT auth, encryption at rest/in transit, PCI considerations via tokenized payments.

### 2) Non-functional requirements
- Highly available stateless services, horizontally scalable with DB clustering.
- Event-driven sync (MQ/webhooks) to avoid race conditions; optimistic locking + idempotency keys.
- Sub-second booking confirmation for local ops; OTA sync <5s for walk-ins.
- Observability: structured logs, tracing, Prometheus metrics, Grafana dashboards, Sentry alerts.
- Containerized (Docker + optional Helm), CI/CD ready, feature flags for risky launches.

### 3) Suggested tech stack
- Backend: Node.js (NestJS/Express modular services) or Laravel; microservices for Booking, Inventory, Channel Sync, Accounting.
- Frontend: React + TypeScript + Next.js dashboard.
- Data: PostgreSQL primary, Redis for caching + distributed locks, RabbitMQ/Kafka/Redis Streams for events, S3-compatible object storage.
- Auth: OAuth2/JWT with refresh tokens + optional 2FA, RBAC service.
- Hosting: Docker/Kubernetes (DO, AWS, GCP). Monitoring: Prometheus, Grafana, ELK/Sentry.

### 4) Core data model (outline)
- `Hotel { id, name, owner_id, timezone, currency, settings }`
- `User { id, name, email, role, hotel_id, last_active }`
- `RoomType { id, hotel_id, code, name, capacity, amenities, photos }`
- `RatePlan { id, hotel_id, room_type_id, code, name, base_price, restrictions }`
- `Inventory { id, room_type_id, date, total_rooms, available_rooms, blocked_rooms, source, version }`
- `Booking { id, hotel_id, guest, room_type_id, rate_plan_id, checkin, checkout, status, source, amount, commission, audit_log }`
- `Channel { id, hotel_id, name, credentials (encrypted), mapping_rules, status, webhook_secret }`
- `Settlement { id, hotel_id, period_start, period_end, gross_amount, commission, payouts, status }`
- Support tables: Notifications, Documents, AuditLog, WebhookDelivery, FeatureFlags.

### 5) API design & webhooks
- Auth: `POST /api/v1/auth/login`, `POST /api/v1/auth/refresh`.
- Hotels/settings: `GET/PUT /api/v1/hotels/{hotelId}`.
- Room types: `GET/POST/PUT /api/v1/hotels/{hotelId}/room-types`.
- Inventory: `GET /api/v1/hotels/{hotelId}/inventory?from=&to=`, `POST /inventory/bulk`, `PATCH /inventory/{id}/adjust`.
- Bookings: `POST /api/v1/bookings` (idempotency-key header), `GET/PATCH /api/v1/bookings/{id}`.
- Channel manager: `GET /api/v1/hotels/{hotelId}/channels`, `POST /channels/{channelId}/sync`, `POST /api/v1/channels/webhook` (signature validation, retries, replay protection).
- Financials: `GET /api/v1/hotels/{hotelId}/settlements`, `POST /payouts/approve`.
- Notifications, documents, audits, OTA sandbox connectors exposed via `/api/v1/*`.
- Booking webhook payload (to hotel or OTA):

```json
{
  "event": "booking.created",
  "booking": {
    "id": "ih-2025-0001",
    "hotel_id": "h_123",
    "room_type": "Deluxe",
    "rate_plan": "NonRefund",
    "checkin": "2025-11-18",
    "checkout": "2025-11-20",
    "guest": { "name": "Amit Kumar", "phone": "+91..." },
    "total_amount": 8500,
    "status": "confirmed",
    "source": "booking.com",
    "created_at": "2025-11-03T10:15:00+05:30"
  },
  "signature": "HMAC256(payload,timestamp)"
}
```

### 6) Integration patterns & concurrency controls
- Inventory as single source of truth; updates require idempotency tokens + optimistic locking (`version` or `updated_at` checks).
- Event-driven choreography: booking updates emit events to queue → channel sync microservice updates OTAs or fan-outs to hotels.
- Webhooks: per-hotel configuration, HMAC signature, timestamp, replay window, exponential backoff + DLQ.
- Manual walk-in conflict resolution: last-write-wins with configurable lock window; walk-in updates push OTA sync within 5 seconds.

### 7) UI / wireframes deliverables
- Dashboard KPIs (occupancy today, ADR, revenue, upcoming check-ins, OTA statuses).
- Inventory calendar with drag-to-edit + bulk-edit modal.
- Booking list/detail (guest info, assign room, confirm/modify/cancel/no-show/refund).
- Channel Manager UI (connect/disconnect OTA, credentials, mapping).
- Rates & Offers (seasonal promos, derived rates).
- Settlements & Reports (monthly statements, CSV export).
- Settings (webhooks, sandbox mode, users, hotel profile, banking).
- Provide clickable Figma prototype, component library (forms, tables, chips, toasts).

### 8) Acceptance criteria & tests
- Booking creation instantly decrements `available_rooms`; concurrent last-room attempts allow only one confirmation.
- Manual walk-in reduces availability everywhere within 5 seconds.
- OTA webhook creates booking with mapped room/rate; signature mismatch rejected.
- Bulk inventory endpoint handles configurable day range, partial failures reported.
- Webhooks signed + timestamped; replay rejected beyond window.
- Unit tests for inventory math; integration tests for booking lifecycle; E2E tests (Cypress/Playwright) for channel sync with mock OTA.

### 9) Dev milestones
- M1: Auth, hotel/user onboarding, base CRUD for room types.
- M2: Inventory model, calendar UI, idempotent single-booking flow.
- M3: Booking lifecycle (modify/cancel/no-show), manual walk-in UI, audit logs.
- M4: Channel manager service, OTA webhooks, retry/DLQ, sandbox connector.
- M5: Rates & offers, settlements/reporting, notifications + templates.
- M6: Automated tests, observability, containerization, deployment scripts, full OpenAPI.

### 10) DevOps / CI-CD / monitoring
- Dockerfiles per service + docker-compose for local; optional Helm charts.
- CI (GitHub/GitLab) to lint/test/build, publish Docker images.
- Feature flags for staged rollouts.
- Observability stack: Prometheus, Grafana, Loki/ELK, Sentry.
- Secrets via Vault/Parameter Store; encrypted channel credentials.

### 11) Deliverables
1. Repo skeleton: `backend/`, `frontend/`, `services/channel-sync/`, `infrastructure/`.
2. Complete OpenAPI spec (REST + webhook schemas).
3. PostgreSQL schema + seeds (`database/schema.sql` + fixtures).
4. Figma wireframes + exported assets.
5. OTA mock connector (sandbox server + scripts).
6. E2E test scenarios (Cypress/Playwright) with CI hooks.
7. README (this file) with dev/prod run instructions.

### 12) Additional notes
- Timezone-aware computations; per-hotel timezone stored.
- Do not store raw card data; rely on tokenized payments.
- Configurable OTA mapping (room/rate code overrides).
- Sandbox mode for risk-free OTA sync.
- Admin super-user actions to force sync / rollback inventory.

### 13) Task board (short form)
> Build IdeaHoliday Partner Dashboard (PMS + Channel Manager). Deliver multi-tenant app with room-type CRUD, inventory calendar, booking lifecycle (API + UI), channel sync with webhooks + queue, settlements, RBAC, OpenAPI spec, Postgres schema, Redis cache, message queue, Figma wireframes, idempotent bookings, optimistic locking, webhook signatures, tests, containerization, CI/CD, sandbox OTA connector, docs.

---

## 🚀 Repo Quick Start (Current MVP)

This repo ships an Express + Postgres backend and Next.js frontend that already covers auth, PMS basics, partners/agents/admin flows, analytics, and settlements. Extend it to satisfy the blueprint above.

### 1) Requirements
- Node.js 18+
- PostgreSQL 13+

### 2) Setup database
1. Create database `idea_holiday`.
2. Apply schema via `database/schema.sql`, e.g.  
   `psql -U postgres -h localhost -d idea_holiday -f database/schema.sql`

### 3) Configure environment
- Copy `env.example` to `.env` (or export vars):
  - `APP_NAME=IdeaHoliday`
  - `PORT=4000`
  - `DB_HOST=localhost`, `DB_PORT=5432`, `DB_NAME=idea_holiday`, `DB_USER=postgres`, `DB_PASSWORD=postgres`
  - `JWT_SECRET=change-me`, `JWT_EXPIRES_IN=7d`
  - Optional refresh token secrets, Redis, queue, S3 vars.

### 4) Install & run
- Backend  
  ```
  cd backend
  npm install
  npm run dev
  # health check: http://localhost:4000/health
  ```
- Frontend  
  ```
  cd frontend
  npm install
  npm run dev
  # open http://localhost:3000
  ```

---

## 🔐 Authentication
- JWT access token (HttpOnly cookie) + refresh token + CSRF double-submit cookie.
- Endpoints: `POST /api/auth/register`, `/login`, `/refresh`, `/logout`, `GET /api/auth/csrf`.
- Frontend routes: `/register`, `/login`.

### Seed users (run once)
```bash
# Admin
curl -sS -X POST http://localhost:4000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"Passw0rd!","role":"admin"}'

# Partner
curl -sS -X POST http://localhost:4000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"partner@example.com","password":"Passw0rd!","role":"partner"}'

# Agent
curl -sS -X POST http://localhost:4000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"agent@example.com","password":"Passw0rd!","role":"agent"}'
```

---

## 🧭 Product flow (MVP UI)
- Admin: `/admin`, manage partners `/partners`, properties `/properties`, room types `/room-types`, bookings `/pms/bookings`, settlements `/partners/settlements`.
- Partner: `/partner`, analytics `/partner/analytics`, bookings `/pms/bookings`.
- Agent: search + booking at `/agent/search`.

---

## 🔌 Key APIs (current selection)
- Auth: `/api/auth/*`
- PMS bookings: `/api/pms/bookings`
- Partners: `/api/partners`
- Properties: `/api/properties`
- Room types: `/api/room-types`
- Agents: `/api/agents/search`, `/api/agents/book`
- Analytics: `/api/analytics/metrics`, `/api/analytics/timeseries`
- Settlements: `/api/partners/:partnerId/settlements`, `/settle`, `/paid`

---

## 🧪 Quick test loop
1. Seed admin/partner/agent.
2. As admin create partner → property → room types → booking.
3. As partner view analytics + bookings.
4. As agent search + book.
5. Verify settlements workflow.

---

## 🔧 Development notes
- Backend: Express routes in `backend/src/routes/*`, DB via `backend/src/db/index.js`, auth middleware `backend/src/middleware/auth.js`, roles `middleware/roles.js`, CSRF `middleware/csrf.js`, rate limiting in `src/server.js`.
- Frontend: Next.js pages in `frontend/pages/*`, API lib `frontend/lib/api.js`, guards `frontend/components/RequireAuth.js`, Tailwind config under `frontend`.

---

## ✅ PR checklist template
- Overview: what/why + affected areas.
- Setup: migrations/envs.
- How to test: backend + frontend steps, checkboxes for flows (login, CRUD, bookings, analytics, channel sync if touched).
- Security: CSRF/JWT/roles/webhooks touched? mitigations?
- Screenshots: before/after for UI.

---

## 👤 Default test logins
- Admin: `admin@example.com` / `Passw0rd!`
- Partner: `partner@example.com` / `Passw0rd!`
- Agent: `agent@example.com` / `Passw0rd!`

Register via UI or curl before using them.
