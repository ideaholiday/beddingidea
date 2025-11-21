## IdeaHoliday — Architecture Overview

### Platform goals
- Multi-tenant PMS + Channel Manager capable of instant OTA sync, manual walk-ins, and settlements.
- Secure API + webhook surface area for OTAs, partners, admin tooling, and sandbox connectors.
- Observable, horizontally scalable services with deterministic inventory control.

### Service layout
| Layer | Components | Notes |
| --- | --- | --- |
| Edge | API Gateway/Load Balancer, CDN for frontend assets | Terminates TLS, injects tracing headers. |
| Auth & Identity | OAuth2/JWT service, RBAC policies, session refresh endpoints | Optional 2FA; issues scoped tokens for services/webhooks. |
| Core Backend (`backend/`) | Express/Nest modules for Hotels, Users, RoomTypes, RatePlans, Inventory, Bookings, Settlements, Documents, Notifications | Organized by bounded contexts under `src/routes/*`, `repositories/*`. |
| Channel Sync (`services/channel-sync/`) | Worker consuming booking/inventory events, pushes updates to OTA APIs, handles inbound OTA webhooks | Uses message queue + Redis locks for dedupe. |
| Frontend (`frontend/`) | Next.js dashboard for admin/partner/agent, SSR-friendly widgets for calendars, bookings, rates | Middleware-enforced auth + role gates. |
| Supporting services | Queue (RabbitMQ/Kafka/Redis Streams), Redis cache/locks, S3-compatible object storage | Queue ensures event-driven propagation; Redis handles distributed locking + token buckets. |

### Data & storage
- PostgreSQL (primary): normalized schema for hotels, users, room types, rate plans, inventory, bookings, settlements, channels, audits.
- Redis: caching frequently accessed reference data, CSRF tokens, rate limits, distributed locks for inventory rows.
- Object storage (S3/Spaces): property photos, documents, OTA logs.
- Message bus: booking/inventory events, webhook retries, notification fan-out.

### Key flows
1. **Booking creation**
   - API receives request with idempotency key → validates availability via inventory table (lock row using `SELECT ... FOR UPDATE` + `version` column).
   - On success: inventory decremented, booking persisted, event emitted `booking.created`.
   - Channel-sync worker listens → updates connected OTAs; notifications service sends email/SMS/webhook.
2. **OTA inbound booking**
   - OTA hits `/api/v1/channels/webhook` with HMAC signature + timestamp.
   - Signature verified, payload normalized, booking service invoked with same idempotency key (OTA reference).
   - Conflicts handled via optimistic locking; audit trail stored.
3. **Manual walk-in**
   - Partner UI triggers `inventory/{id}/adjust` API to mark sold; API emits event to queue to broadcast change.
   - Channel-sync updates OTAs within <5 seconds.

### Integration & concurrency safeguards
- Idempotency keys required on booking/inventory writes.
- Optimistic locking via `version` column on inventory; fallback to serialized transactions.
- Webhook delivery table tracks attempts, exponential backoff, DLQ worker for manual replay.
- Sandbox OTA connector (mock server) mirrors OTA payloads for local/E2E testing.

### Observability & security
- Logging: structured JSON logs (request, correlation IDs, user, hotel, latency).
- Metrics: Prometheus exporters for API latency, booking throughput, webhook success, OTA lag.
- Tracing: OpenTelemetry instrumentation across backend + channel-sync.
- Alerts: Grafana/Sentry for error budgets, webhook failure spikes, inventory drift.
- Secrets: managed via environment injection (Vault/SM), channel credentials encrypted at rest.
- Compliance: PCI handled via tokenized payments; PII encrypted columns (guest phone/email) using pgcrypto.

### Deployment & environments
- Local dev: docker-compose (DB, Redis, queue, mock OTA) + `npm run dev`.
- CI: lint/test, run unit/integration suites, generate OpenAPI + Prisma/SQL migrations, build Docker images.
- Environments: `dev` (feature flags open), `staging` (mirrors prod, OTA sandbox), `prod` (multi-AZ Postgres, autoscaled services).
- Feature flags stored in DB/ConfigCat to guard risky launches (channel sync, auto payout, etc.).

