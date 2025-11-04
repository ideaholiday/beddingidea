# 🏨 Idea Holiday Platform - Project Documentation

---

## 📋 PHASE 1: AUDIT & PLANNING - COMPLETED ✅

A comprehensive audit of the existing system and detailed rebuild planning has been completed.

### 📄 Key Documents

1. **[📊 Audit Completion Summary](AUDIT-COMPLETE.md)** ⭐ **START HERE** - Quick reference guide
2. **[📈 Executive Summary](docs/EXECUTIVE-SUMMARY.md)** - Stakeholder overview (10-min read)
3. **[📚 Full Audit & Planning Document](docs/PHASE1-AUDIT-AND-PLANNING.md)** - Complete technical analysis (60-min read)

**Investment Required:** $260,000 - $320,000 (₹2.2 - 2.8 Crores)  
**Timeline:** 26 weeks (6 months) with full team  
**Status:** ✅ Ready for stakeholder approval  

---

Perfect ✅ — here’s the **ready-to-use version of your full development prompt** — formatted for **Cursor, Copilot, or GitHub project README** style.
It’s clean, modular, and fully aligned with your brand **Idea Holiday Pvt Ltd**, excluding Channel Manager for now (kept scalable for future integration).

---

```markdown
# 🏨 Idea Holiday Pvt Ltd — Hotel Partner Management & Booking System (OYO-Style Model)

## 🎯 Objective
Build a complete **hotel booking and management ecosystem** similar to **OYO**, focused on **Partner Dashboard**, **Property Management System (PMS)**, **B2B Agent Booking**, and **Admin Controls** — *without Channel Manager integration for now (planned in future phase).*

---

## 🧩 Core Modules

### 1. 🏢 Property Management System (PMS)
- Manage all booking types (online, offline, walk-in, corporate, group).
- Room/bed allocation and availability control in real-time.
- Dynamic pricing (weekday, weekend, or seasonal rate plans).
- Handle cancellations, check-in/out, and guest profiles (with KYC & ID verification).
- Auto-generate reports for occupancy, ADR, RevPAR, and revenue tracking.

---

### 2. 💼 Partner Dashboard (Like OYO OS / Co-OYO)
- Add/update rooms, pricing, policies, amenities, and images.
- Manage live inventory and view real-time booking updates.
- View booking history, analytics, and earnings reports.
- Manage housekeeping and maintenance tasks.
- Upload property verification documents (GST, PAN, Bank details).
- View payment settlements and pending payouts.

---

### 3. 🤝 B2B Booking Engine (Agent Portal)
- Login system for travel agents and distributors.
- Agents can search, filter, and instantly book hotels.
- Manage commission-based pricing and credit/wallet balance.
- View booking/cancellation history, invoices, and agent-specific offers.
- Optional loyalty/rewards feature for high-performing agents.

---

### 4. 🧑‍💼 Admin Dashboard (Super Admin Control)
- Centralized control of all hotels, partners, agents, and users.
- Monitor revenue, occupancy, and payouts (OYO-style weekly settlements).
- Approve or reject property onboarding after document verification.
- Manage offers, banners, coupons, notifications, and reports.
- Create sub-admin or staff roles with restricted permissions.

---

### 5. ⭐ Review & Rating System
- Guests can post reviews after checkout.
- Reviews appear on property profile pages (with admin moderation).
- Spam/fraud prevention tools for fake feedback.

---

### 6. 🔔 Automated Notification System
- Instant alerts for:
  - Booking confirmation/cancellation
  - Payment settlement updates
  - Low inventory or pending verification
- Integration with **Email, SMS, and WhatsApp API** for auto notifications.

---

### 7. 💳 Payment & Settlement Integration
- Multi-payment gateway support (UPI, Credit/Debit Cards, Netbanking, Wallets).
- Auto-refunds for cancellations.
- Generate weekly/monthly settlement reports for hotel partners.
- Commission calculation system for admin.

---

### 8. 🆘 Support & Helpdesk System
- Integrated support ticket module for hotels, agents, and guests.
- Track and manage issue categories (payments, bookings, tech support).
- Live chat widget (optional).
- Loyalty/reward system for frequent B2B partners (like OYO Wizard).

---

### 9. 📄 Document & Policy Management
- Upload & verify important documents (PAN, GST, Bank proof).
- Admin verification workflow for onboarding.
- Define policy templates for cancellation, refund, and guest behavior.

---

### 10. 🌐 Multi-Language Support
- English & Hindi UI (expandable to more languages).
- Dynamic text management for localization.

---

### 11. 📊 Analytics & Insights
- Interactive charts for:
  - Occupancy rate
  - Average Daily Rate (ADR)
  - Revenue by date/property
  - Booking source analytics
- Exportable reports (PDF, CSV, Excel).

---

### 12. 🖼️ Photo & Gallery Management
- Upload & manage high-quality property images.
- Auto resize, watermark, and optimize photos for faster load.
- Gallery displayed dynamically on partner dashboard & website.

---

## 🚀 Optional Future Features
- Mobile app for partner, manager, and B2B agents.
- GST-compliant invoices & real-time accounting integration.
- AI-based fraud detection for duplicate or false listings.
- Role-based access for staff and sub-admins.
- Inventory hold/release for group bookings.

---

## 🧠 Tech Stack Recommendation
- **Backend:** Laravel / Node.js (API-based modular architecture)
- **Frontend:** React / Next.js / Vue.js
- **Database:** MySQL / PostgreSQL
- **Hosting:** Plesk / DigitalOcean / AWS
- **Integration:** WhatsApp API, Payment Gateway (Razorpay, PayU), SMS/Email APIs
- **Optional:** Redis caching, AWS S3 for images, JWT Authentication, Laravel Passport

---

## ⚙️ System Flow Summary

**Partner (Hotel Owner)**
→ Registers property → Uploads details → Awaits approval  
→ Once approved → Manages rooms, rates, bookings, and settlements  

**Agent (B2B)**
→ Logs in → Searches hotels → Books instantly → Gets commission and invoice  

**Admin (Idea Holiday)**
→ Controls all hotels, agents, users, and financial flow  
→ Manages verification, reports, and system analytics  

---

## 🏁 Summary
This system will allow **Idea Holiday Pvt Ltd** to manage an end-to-end hotel ecosystem with:
✅ PMS  
✅ Partner Dashboard  
✅ B2B Booking Engine  
✅ Admin Panel  
✅ Review System  
✅ Notifications  
✅ Payments  
✅ Support Desk  
✅ Analytics  

> **Channel Manager integration** will be developed in the next phase for OTA connectivity (Booking.com, Agoda, Expedia, etc.).

---

**Author:** Idea Holiday Pvt Ltd  
**Goal:** Build India’s most intelligent and scalable B2B + Partner Hotel Management Platform.
```

---

Would you like me to make a **next version** of this prompt — formatted as a **structured project blueprint (JSON schema)** for developers (so Copilot/Cursor can auto-generate folders, APIs, and database structure)?


---

## 🚀 Quick Start Guide

This repository contains a working MVP for Idea Holiday: backend API (Express + Postgres) and frontend (Next.js) with auth (JWT + HttpOnly cookies), PMS basics, partners/agents/admin flows, analytics, and settlements.

### 1) Requirements
- Node.js 18+
- PostgreSQL 13+

### 2) Setup database
1. Create a Postgres database (default name: `idea_holiday`).
2. Apply schema:
   - File: `database/schema.sql`
   - Example:
     - psql: `psql -U postgres -h localhost -d idea_holiday -f database/schema.sql`

### 3) Configure environment
- Copy `env.example` to `.env` (in repo root or export envs when running backend):
  - `APP_NAME=IdeaHoliday`
  - `PORT=4000`
  - `DB_HOST=localhost`, `DB_PORT=5432`, `DB_NAME=idea_holiday`, `DB_USER=postgres`, `DB_PASSWORD=postgres`
  - `JWT_SECRET=change-me`, `JWT_EXPIRES_IN=7d`
  - Optional: `JWT_REFRESH_SECRET`, `JWT_REFRESH_EXPIRES_IN`

### 4) Install & run
- Backend
  - `cd backend`
  - `npm install`
  - `npm run dev`
  - Health: `http://localhost:4000/health`
- Frontend
  - `cd frontend`
  - `npm install`
  - `npm run dev`
  - Open: `http://localhost:3000`

---

## 🔐 Authentication

- Auth mode: JWT access token (HttpOnly cookie) + refresh token + CSRF (double-submit cookie + `x-csrf-token` header for non-GET).
- Login/register endpoints:
  - `POST /api/auth/register` { email, password, role }
  - `POST /api/auth/login` { email, password }
  - `POST /api/auth/refresh` { refreshToken? } (also reads cookie)
  - `POST /api/auth/logout`
  - `GET /api/auth/csrf` (optional helper)
- Frontend pages:
  - `http://localhost:3000/register`
  - `http://localhost:3000/login`

### Test users (create via API once)
Use these requests to create initial accounts (or register via UI):

```bash
# Admin
curl -sS -X POST http://localhost:4000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"Passw0rd!","role":"admin"}'

# Partner
curl -sS -X POST http://localhost:4000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"partner@example.com","password":"Passw0rd!","role":"partner"}'

# Agent (B2B)
curl -sS -X POST http://localhost:4000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"agent@example.com","password":"Passw0rd!","role":"agent"}'
```

Then login from the frontend UI. Cookies will be set by the backend; CSRF is auto-handled by the frontend.

---

## 🧭 Product Flow (MVP)

- Admin
  - Dashboard: `http://localhost:3000/admin` (analytics KPIs and charts)
  - Partners: list/create `http://localhost:3000/partners`
  - Properties: list/create `http://localhost:3000/properties`
  - Room Types: list/create `http://localhost:3000/room-types`
  - Bookings: list/create `http://localhost:3000/pms/bookings`
  - Settlements: weekly report + settle/mark-paid `http://localhost:3000/partners/settlements`

- Partner
  - Portal: `http://localhost:3000/partner`
  - Property Analytics: `http://localhost:3000/partner/analytics` (choose from owned properties)
  - Bookings (PMS): `http://localhost:3000/pms/bookings`

- Agent
  - Search & Book: `http://localhost:3000/agent/search`

---

## 🔌 Key APIs (selection)

- Auth: `/api/auth/*`
- PMS: `/api/pms/bookings` (GET list, POST create)
- Partners: `/api/partners` (admin) (GET list with filters, POST create)
- Properties: `/api/properties` (partner/admin; `owned=true` shows current partner’s)
- Room Types: `/api/room-types` (partner/admin)
- Agents: `/api/agents/search`, `/api/agents/book`
- Analytics: `/api/analytics/metrics`, `/api/analytics/timeseries` (supports `from`, `to`, `propertyId`)
- Settlements:
  - GET `/api/partners/:partnerId/settlements?from=&to=&commissionRate=`
  - POST `/api/partners/:partnerId/settlements/settle` { year, week, commissionRate, grossAmount, reference? }
  - POST `/api/partners/:partnerId/settlements/paid` { year, week, reference? }

---

## 🧪 How to test quickly

1) Seed users (Admin/Partner/Agent) using the curl commands above (or register via UI).
2) As Admin:
   - Create a Partner at `/partners/new` (needs the userId of the partner user you created).
   - Create a Property at `/properties/new` (use the new partnerId).
   - Create Room Types at `/room-types/new` for that property.
   - Create a Booking at `/pms/bookings/new`.
3) As Partner:
   - Open `/partner/analytics`, pick your property, load KPIs/charts.
4) As Agent:
   - Use `/agent/search`, filter, and Book.
5) Settlements:
   - `/partners/settlements` → set commission %, Load, Settle week(s), Mark Paid, Export CSV.

---

## 🔧 Development notes

- Backend
  - Express modular routes under `backend/src/routes/*`
  - DB layer with `pg` in `backend/src/db/index.js`
  - Auth middlewares: `backend/src/middleware/auth.js`, roles: `roles.js`
  - CSRF middleware: `backend/src/middleware/csrf.js`
  - Rate limiting: global limiter in `backend/src/server.js`

- Frontend
  - Next.js pages under `frontend/pages/*`
  - API client with auto-refresh and CSRF header: `frontend/lib/api.js`
  - Route guards: `frontend/components/RequireAuth.js` + Next `middleware.js`
  - Tailwind scaffolded in `frontend/*`

---

## ✅ PR Summary Template

Title: <Feature/Module>: <short description>

Overview
- What was added/changed and why
- Affected areas: backend/frontend/routes/components

Setup/Install
- DB changes (migrations/schema.sql updates)
- New env vars (if any)

How to Run/Test
- Backend: `cd backend && npm install && npm run dev`
- Frontend: `cd frontend && npm install && npm run dev`
- Test steps:
  - [ ] Login as admin at `/login` (admin@example.com / Passw0rd!)
  - [ ] Create partner/property/room type
  - [ ] Create booking and verify endpoints
  - [ ] Confirm analytics / settlements

Security/Notes
- CSRF, cookies, roles touched? Any risks/limitations?

Screenshots (if UI)
- Before / After

---

## 👤 Default Test Logins (after you register them once)

- Admin
  - Email: `admin@example.com`
  - Password: `Passw0rd!`
- Partner
  - Email: `partner@example.com`
  - Password: `Passw0rd!`
- Agent
  - Email: `agent@example.com`
  - Password: `Passw0rd!`

Note: Use Register flow or the curl commands to create these on your local DB the first time.
