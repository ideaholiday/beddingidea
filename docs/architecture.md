## Idea Holiday — Architecture Overview

- Backend: Node.js (Express) modular API under `backend/src/routes/*`
- Database: PostgreSQL with schema in `database/schema.sql`
- Auth: JWT (to be wired with real user store)
- Integrations: Razorpay, WhatsApp, Email SMTP, SMS (stubs now)

### Modules
- PMS: bookings, rooms, rates (future dynamic pricing)
- Partner: onboarding, settlements, property management
- Agent: search and instant booking with commission handling
- Admin: approvals, analytics, payouts
- Reviews: post-checkout feedback with moderation
- Notifications: Email/SMS/WhatsApp fan-out
- Payments: order creation, webhook handling
- Support: tickets by role
- Documents: KYC/Bank verification
- Analytics: occupancy, ADR, RevPAR, exports
- Gallery: property images with optimization (future)

### Next Steps
1. Implement real DB access layer (ORM/SQL)
2. Add JWT auth middleware and role-based authorization
3. Integrate Razorpay sandbox + webhook signature validation
4. Add localization scaffolding and multi-language copies
5. Spin up Next.js frontend apps for Partner, Admin, Agent

