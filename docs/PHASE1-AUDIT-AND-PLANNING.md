# IDEA HOLIDAY PLATFORM - PHASE 1: AUDIT & PLANNING DOCUMENT

**Project:** Idea Holiday Platform - Complete Rebuild  
**Company:** Idea Holiday Pvt Ltd  
**Tagline:** Complete Hotel Booking Solution  
**Document Version:** 1.0  
**Date:** November 4, 2025  
**Prepared By:** Technical Architecture Team

---

## EXECUTIVE SUMMARY

This document presents a comprehensive audit of the existing Idea Holiday platform and provides a detailed roadmap for rebuilding it into a modern, scalable hotel booking and management system. The current MVP demonstrates solid foundational architecture but requires significant enhancements to meet the requirements outlined in the project brief.

**Key Findings:**
- ✅ Current MVP has good authentication, basic PMS, and settlement features
- ⚠️ Missing critical features: approval workflows, media uploads, room blocking, advanced analytics
- ⚠️ Database schema needs expansion for complete feature set
- ⚠️ UI/UX requires complete redesign for modern, intuitive experience
- ✅ Technology foundation (Node.js, Next.js, PostgreSQL) is solid but needs optimization

**Recommended Approach:** Iterative rebuild with phased rollout, preserving existing authentication and database infrastructure while adding new modules systematically.

---

## TABLE OF CONTENTS

1. [Current System Audit](#1-current-system-audit)
2. [Database Schema Analysis](#2-database-schema-analysis)
3. [Identified Bugs & Technical Issues](#3-identified-bugs--technical-issues)
4. [Feature Gap Analysis](#4-feature-gap-analysis)
5. [Competitor Benchmarking](#5-competitor-benchmarking)
6. [Technology Stack Recommendations](#6-technology-stack-recommendations)
7. [Proposed Architecture](#7-proposed-architecture)
8. [Implementation Roadmap](#8-implementation-roadmap)
9. [Cost & Timeline Estimates](#9-cost--timeline-estimates)
10. [Success Metrics](#10-success-metrics)

---

## 1. CURRENT SYSTEM AUDIT

### 1.1 Technology Stack (Current)

**Backend:**
- Framework: Express.js (Node.js)
- Database: PostgreSQL 14
- Authentication: JWT with HttpOnly cookies + CSRF protection
- Security: Helmet, CORS, bcrypt password hashing
- Rate Limiting: express-rate-limit

**Frontend:**
- Framework: Next.js 14.2.4
- Styling: Tailwind CSS 3.4.18
- State Management: React hooks (local state)
- UI: Custom components (no UI library)

**Infrastructure:**
- Database: PostgreSQL via Docker Compose
- Environment: Development (localhost)
- No production deployment configuration found

### 1.2 Current Features Inventory

#### ✅ **Implemented Features**

**Authentication & Authorization:**
- User registration and login
- JWT-based authentication with refresh tokens
- Role-based access control (admin, partner, agent)
- CSRF protection for state-changing operations
- Secure cookie-based session management

**Partner Management:**
- Basic partner creation with legal details (GST, PAN, bank info)
- Partner listing with search/filter
- Verification flag (not yet functional)

**Property Management:**
- Create and list properties
- Basic property details (name, address, city, state, country)
- Search properties by name and city

**Room Type Management:**
- Create room types with pricing and capacity
- List room types per property

**Booking Management (PMS):**
- Create bookings with guest details
- List bookings with filters (property, status, date range, guest name)
- Booking statuses: created, confirmed, checked_in, checked_out, cancelled
- Booking sources: partner, agent, walkin, online

**Analytics:**
- Revenue calculation
- Occupancy rate
- ADR (Average Daily Rate)
- RevPAR (Revenue Per Available Room)
- Daily time-series data
- Property-specific analytics

**Settlements:**
- Weekly settlement calculations
- Commission-based payout computation
- Settlement status tracking (pending, settled, paid)
- Settlement audit log
- CSV export functionality

**Agent Portal:**
- Property search with filters
- Quick booking capability
- Room type visibility per property

**Admin Dashboard:**
- Basic KPI display (revenue, occupancy, ADR, RevPAR)
- Time-series charts
- Property filtering

#### ❌ **Missing Critical Features**

**Module 1: Hotel Partner Dashboard**
- ❌ Self-service onboarding workflow
- ❌ Media upload (room photos, videos)
- ❌ Room inventory management (individual rooms)
- ❌ Room blocking for specific dates
- ❌ Amenities management (room-level and property-level)
- ❌ Meal plan options
- ❌ Detailed room attributes (size, view, floor, etc.)
- ❌ Financial dashboard (invoices, vouchers)
- ❌ Housekeeping management
- ❌ Maintenance tracking

**Module 2: Admin Dashboard**
- ❌ Approval workflow for partner onboarding
- ❌ Approval workflow for property/room changes
- ❌ Manual publish/unpublish controls
- ❌ Markup management (percentage or fixed)
- ❌ Advanced reporting and exports
- ❌ Partner performance metrics
- ❌ Commission configuration per partner

**Module 3: PMS Features**
- ❌ Central reservation calendar
- ❌ Room status management (cleaning, maintenance, available, occupied)
- ❌ Guest check-in/check-out workflow
- ❌ Guest profile management with KYC
- ❌ Group booking handling
- ❌ Dynamic pricing rules
- ❌ Rate plans (seasonal, weekend, weekday)

**Module 4: Agent Dashboard**
- ❌ Agent profile management
- ❌ Commission tracking
- ❌ Wallet/credit balance
- ❌ Booking history and invoices
- ❌ Agent-specific offers
- ❌ Commission reports

**Additional Missing Features:**
- ❌ Review & rating system (backend exists, no frontend)
- ❌ Payment integration (Razorpay API not connected)
- ❌ Notification system (stubs only - no real email/SMS/WhatsApp)
- ❌ Document verification workflow
- ❌ Support ticket system (backend exists, no frontend)
- ❌ Multi-language support
- ❌ Gallery management (backend exists, no frontend)
- ❌ Mobile responsiveness (partially implemented)

### 1.3 Code Quality Assessment

**Strengths:**
- ✅ Clean, modular architecture with separation of concerns
- ✅ Repository pattern for data access
- ✅ Async error handling middleware
- ✅ Security best practices (CSRF, JWT, password hashing)
- ✅ Database connection pooling
- ✅ Consistent API response formats

**Areas for Improvement:**
- ⚠️ No input validation library (manual validation only)
- ⚠️ No database migrations system
- ⚠️ Limited error messages (not user-friendly)
- ⚠️ No logging framework
- ⚠️ No API documentation (OpenAPI spec is incomplete)
- ⚠️ No unit or integration tests
- ⚠️ Frontend components need better organization
- ⚠️ No form validation library
- ⚠️ Hardcoded API base URLs
- ⚠️ No environment-based configuration for frontend

---

## 2. DATABASE SCHEMA ANALYSIS

### 2.1 Current Schema Evaluation

**Existing Tables:** 14 tables with basic relationships

**Well-Designed:**
- ✅ Users, Partners, Agents with proper foreign keys
- ✅ Properties and Room Types structure
- ✅ Bookings with status tracking
- ✅ Settlements with audit log
- ✅ Appropriate indexes on frequently queried fields

**Schema Gaps & Required Additions:**

#### 2.1.1 **Missing Tables**

```sql
-- Amenities (for rooms and properties)
CREATE TABLE amenities (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT,
  category TEXT, -- 'room' | 'property'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Property Amenities (junction table)
CREATE TABLE property_amenities (
  property_id INTEGER NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  amenity_id INTEGER NOT NULL REFERENCES amenities(id) ON DELETE CASCADE,
  PRIMARY KEY (property_id, amenity_id)
);

-- Room Type Amenities (junction table)
CREATE TABLE room_type_amenities (
  room_type_id INTEGER NOT NULL REFERENCES room_types(id) ON DELETE CASCADE,
  amenity_id INTEGER NOT NULL REFERENCES amenities(id) ON DELETE CASCADE,
  PRIMARY KEY (room_type_id, amenity_id)
);

-- Media/Gallery (enhanced)
CREATE TABLE media (
  id SERIAL PRIMARY KEY,
  entity_type TEXT NOT NULL, -- 'property' | 'room_type' | 'room'
  entity_id INTEGER NOT NULL,
  media_type TEXT NOT NULL, -- 'image' | 'video'
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  caption TEXT,
  display_order INTEGER DEFAULT 0,
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Meal Plans
CREATE TABLE meal_plans (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL, -- 'EP', 'CP', 'MAP', 'AP'
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Room Type Meal Plans (pricing per meal plan)
CREATE TABLE room_type_meal_plans (
  id SERIAL PRIMARY KEY,
  room_type_id INTEGER NOT NULL REFERENCES room_types(id) ON DELETE CASCADE,
  meal_plan_id INTEGER NOT NULL REFERENCES meal_plans(id) ON DELETE CASCADE,
  additional_price NUMERIC(10,2) NOT NULL DEFAULT 0,
  UNIQUE(room_type_id, meal_plan_id)
);

-- Room Inventory (individual rooms)
-- Note: Current 'rooms' table exists but needs enhancement
ALTER TABLE rooms ADD COLUMN room_status TEXT DEFAULT 'available' 
  CHECK (room_status IN ('available', 'occupied', 'cleaning', 'maintenance', 'blocked'));
ALTER TABLE rooms ADD COLUMN floor TEXT;
ALTER TABLE rooms ADD COLUMN view_type TEXT;
ALTER TABLE rooms ADD COLUMN size_sqft INTEGER;

-- Room Blocking
CREATE TABLE room_blocks (
  id SERIAL PRIMARY KEY,
  room_id INTEGER REFERENCES rooms(id) ON DELETE CASCADE,
  property_id INTEGER REFERENCES properties(id) ON DELETE CASCADE,
  room_type_id INTEGER REFERENCES room_types(id),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason TEXT,
  blocked_by INTEGER REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CHECK (end_date >= start_date)
);

-- Approval Workflows
CREATE TABLE approval_requests (
  id SERIAL PRIMARY KEY,
  entity_type TEXT NOT NULL, -- 'partner' | 'property' | 'room_type' | 'document'
  entity_id INTEGER NOT NULL,
  requested_by INTEGER REFERENCES users(id),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by INTEGER REFERENCES users(id),
  review_notes TEXT,
  requested_at TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ
);

-- Partner Financials (invoices, vouchers)
CREATE TABLE partner_invoices (
  id SERIAL PRIMARY KEY,
  partner_id INTEGER NOT NULL REFERENCES partners(id) ON DELETE CASCADE,
  invoice_number TEXT UNIQUE NOT NULL,
  settlement_id INTEGER REFERENCES settlements(id),
  amount NUMERIC(12,2) NOT NULL,
  tax_amount NUMERIC(12,2) DEFAULT 0,
  total_amount NUMERIC(12,2) NOT NULL,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'paid', 'cancelled')),
  issued_date DATE,
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notification Log
CREATE TABLE notifications (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  channel TEXT NOT NULL CHECK (channel IN ('email', 'sms', 'whatsapp', 'in_app')),
  template TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  metadata JSONB,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Guest Profiles (for PMS)
CREATE TABLE guests (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  id_type TEXT, -- 'passport', 'aadhaar', 'license'
  id_number TEXT,
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Link guests to bookings
ALTER TABLE bookings ADD COLUMN guest_id INTEGER REFERENCES guests(id);
ALTER TABLE bookings ADD COLUMN guest_count INTEGER DEFAULT 1;
ALTER TABLE bookings ADD COLUMN special_requests TEXT;

-- Rate Plans
CREATE TABLE rate_plans (
  id SERIAL PRIMARY KEY,
  room_type_id INTEGER NOT NULL REFERENCES room_types(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- 'Weekday', 'Weekend', 'Peak Season'
  start_date DATE,
  end_date DATE,
  price NUMERIC(10,2) NOT NULL,
  min_nights INTEGER DEFAULT 1,
  max_nights INTEGER,
  days_of_week INTEGER[], -- [0,1,2,3,4,5,6] where 0=Sunday
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Agent Commission Configuration
ALTER TABLE agents ADD COLUMN wallet_balance NUMERIC(10,2) DEFAULT 0;
ALTER TABLE agents ADD COLUMN credit_limit NUMERIC(10,2) DEFAULT 0;
ALTER TABLE agents ADD COLUMN is_active BOOLEAN DEFAULT TRUE;

CREATE TABLE agent_commissions (
  id SERIAL PRIMARY KEY,
  agent_id INTEGER NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  booking_id INTEGER NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  commission_amount NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid')),
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Partner Markups (admin control)
CREATE TABLE partner_markups (
  id SERIAL PRIMARY KEY,
  partner_id INTEGER REFERENCES partners(id) ON DELETE CASCADE,
  property_id INTEGER REFERENCES properties(id) ON DELETE CASCADE,
  room_type_id INTEGER REFERENCES room_types(id) ON DELETE CASCADE,
  markup_type TEXT NOT NULL CHECK (markup_type IN ('percentage', 'fixed')),
  markup_value NUMERIC(10,2) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activity Log (for audit trail)
CREATE TABLE activity_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  action TEXT NOT NULL, -- 'create', 'update', 'delete', 'approve', 'reject'
  entity_type TEXT NOT NULL,
  entity_id INTEGER,
  changes JSONB,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### 2.1.2 **Required Alterations to Existing Tables**

```sql
-- Properties: Add more fields
ALTER TABLE properties ADD COLUMN description TEXT;
ALTER TABLE properties ADD COLUMN phone TEXT;
ALTER TABLE properties ADD COLUMN email TEXT;
ALTER TABLE properties ADD COLUMN website TEXT;
ALTER TABLE properties ADD COLUMN star_rating INTEGER CHECK (star_rating BETWEEN 1 AND 5);
ALTER TABLE properties ADD COLUMN latitude NUMERIC(10,8);
ALTER TABLE properties ADD COLUMN longitude NUMERIC(11,8);
ALTER TABLE properties ADD COLUMN check_in_time TIME DEFAULT '14:00:00';
ALTER TABLE properties ADD COLUMN check_out_time TIME DEFAULT '11:00:00';
ALTER TABLE properties ADD COLUMN is_published BOOLEAN DEFAULT FALSE;
ALTER TABLE properties ADD COLUMN published_at TIMESTAMPTZ;

-- Partners: Add verification details
ALTER TABLE partners ADD COLUMN contact_person TEXT;
ALTER TABLE partners ADD COLUMN phone TEXT;
ALTER TABLE partners ADD COLUMN email TEXT;
ALTER TABLE partners ADD COLUMN address TEXT;
ALTER TABLE partners ADD COLUMN city TEXT;
ALTER TABLE partners ADD COLUMN state TEXT;
ALTER TABLE partners ADD COLUMN verification_status TEXT DEFAULT 'pending' 
  CHECK (verification_status IN ('pending', 'documents_uploaded', 'under_review', 'approved', 'rejected'));
ALTER TABLE partners ADD COLUMN verified_by INTEGER REFERENCES users(id);
ALTER TABLE partners ADD COLUMN verified_at TIMESTAMPTZ;

-- Room Types: Add more attributes
ALTER TABLE room_types ADD COLUMN description TEXT;
ALTER TABLE room_types ADD COLUMN size_sqft INTEGER;
ALTER TABLE room_types ADD COLUMN max_adults INTEGER DEFAULT 2;
ALTER TABLE room_types ADD COLUMN max_children INTEGER DEFAULT 0;
ALTER TABLE room_types ADD COLUMN bed_type TEXT; -- 'single', 'double', 'queen', 'king'
ALTER TABLE room_types ADD COLUMN num_beds INTEGER DEFAULT 1;
ALTER TABLE room_types ADD COLUMN view_type TEXT; -- 'city', 'sea', 'garden', 'pool'
ALTER TABLE room_types ADD COLUMN is_active BOOLEAN DEFAULT TRUE;

-- Documents: Enhance tracking
ALTER TABLE documents ADD COLUMN verified_by INTEGER REFERENCES users(id);
ALTER TABLE documents ADD COLUMN verified_at TIMESTAMPTZ;
ALTER TABLE documents ADD COLUMN rejection_reason TEXT;
ALTER TABLE documents ADD COLUMN created_at TIMESTAMPTZ DEFAULT NOW();

-- Reviews: Add guest and booking reference
ALTER TABLE reviews ADD COLUMN booking_id INTEGER REFERENCES bookings(id);
ALTER TABLE reviews ADD COLUMN guest_name TEXT;
ALTER TABLE reviews ADD COLUMN is_verified BOOLEAN DEFAULT FALSE;
ALTER TABLE reviews ADD COLUMN is_published BOOLEAN DEFAULT FALSE;
ALTER TABLE reviews ADD COLUMN reviewed_by INTEGER REFERENCES users(id);

-- Tickets: Enhance support system
ALTER TABLE tickets ADD COLUMN priority TEXT DEFAULT 'medium' 
  CHECK (priority IN ('low', 'medium', 'high', 'urgent'));
ALTER TABLE tickets ADD COLUMN assigned_to INTEGER REFERENCES users(id);
ALTER TABLE tickets ADD COLUMN resolved_at TIMESTAMPTZ;
ALTER TABLE tickets ADD COLUMN resolution_notes TEXT;
```

### 2.2 Database Migration Strategy

**Recommendation:** Implement a database migration system using one of:
1. **node-pg-migrate** (lightweight, SQL-based)
2. **Knex.js** (more features, query builder included)
3. **Prisma** (modern ORM with auto-migrations)

**Migration Plan:**
1. Create baseline migration from current schema
2. Incremental migrations for each new feature
3. Version control all migrations
4. Rollback strategy for failed deployments

---

## 3. IDENTIFIED BUGS & TECHNICAL ISSUES

### 3.1 Critical Issues

| # | Issue | Severity | Impact | Location |
|---|-------|----------|--------|----------|
| 1 | No database migration system | High | Schema changes cause data loss risk | Backend/DB |
| 2 | CSRF token not persisted across page refreshes | Medium | Auth failures on hard refresh | Frontend auth |
| 3 | Rate limiter blocks legitimate users in dev | Medium | Development friction | Backend middleware |
| 4 | Hardcoded API base URL in multiple files | Medium | Environment switching issues | Frontend |
| 5 | No validation on numeric inputs (partnerId, amounts) | High | Potential SQL injection, data corruption | Frontend forms |
| 6 | Missing error boundaries in React | Medium | App crashes on component errors | Frontend |
| 7 | No pagination on large result sets | Medium | Performance degradation | Backend repositories |
| 8 | Insecure JWT secret in env.example | High | Production security risk | Config |
| 9 | No database connection retry logic | Medium | Service downtime on DB restart | Backend DB layer |
| 10 | File uploads not implemented (images table exists) | High | Core feature missing | Backend/Frontend |

### 3.2 Functional Gaps

| # | Gap | Impact | Required For |
|---|-----|--------|--------------|
| 1 | No approval workflow | High | Admin oversight |
| 2 | Cannot upload property/room images | Critical | Partner onboarding |
| 3 | No room inventory tracking | Critical | PMS functionality |
| 4 | No room blocking mechanism | High | Inventory management |
| 5 | Payment integration incomplete | Critical | Revenue collection |
| 6 | No email/SMS notifications | High | User engagement |
| 7 | No KYC document upload | High | Compliance |
| 8 | Agent commission not calculated | High | Agent engagement |
| 9 | No invoice generation | Medium | Financial operations |
| 10 | Review system not accessible | Medium | Trust building |

### 3.3 UX/UI Issues

| # | Issue | Impact |
|---|-------|--------|
| 1 | Inconsistent design language across pages | Poor user experience |
| 2 | No loading states on data fetches | User confusion |
| 3 | Forms lack proper validation feedback | User errors |
| 4 | No breadcrumb navigation | Poor navigation |
| 5 | Mobile responsiveness incomplete | Mobile users excluded |
| 6 | No empty states for lists | Confusion on empty data |
| 7 | Date picker uses plain text input | Error-prone input |
| 8 | No confirmation dialogs for destructive actions | Accidental data loss |
| 9 | Poor error messages ("Request failed") | User frustration |
| 10 | No dashboard widgets/cards | Information overload |

### 3.4 Performance Issues

| # | Issue | Impact | Solution |
|---|-------|--------|----------|
| 1 | N+1 queries in agent search | Slow response | Optimize with JOIN queries |
| 2 | No database query optimization | Increasing latency | Add indexes, query analysis |
| 3 | Large result sets not paginated | Memory issues | Implement cursor pagination |
| 4 | No caching layer | Repeated DB hits | Add Redis cache |
| 5 | Images not optimized | Slow page loads | Image processing pipeline |

---

## 4. FEATURE GAP ANALYSIS

### 4.1 Gap Analysis Matrix

| Feature Category | Required | Current Status | Priority | Effort |
|-----------------|----------|----------------|----------|--------|
| **Partner Onboarding** |
| Self-service registration | ✅ | ✅ Implemented | - | - |
| Document upload (KYC) | ✅ | ❌ Missing | P0 | Medium |
| Admin approval workflow | ✅ | ❌ Missing | P0 | High |
| Profile completion wizard | ✅ | ❌ Missing | P1 | Medium |
| **Property Management** |
| Add/edit properties | ✅ | ✅ Implemented | - | - |
| Upload property images | ✅ | ❌ Missing | P0 | High |
| Upload property videos | ✅ | ❌ Missing | P1 | Medium |
| Set amenities | ✅ | ❌ Missing | P0 | Medium |
| Location on map | ✅ | ❌ Missing | P1 | Low |
| Publish/unpublish control | ✅ | ❌ Missing | P0 | Low |
| **Room Management** |
| Create room types | ✅ | ✅ Implemented | - | - |
| Individual room inventory | ✅ | ⚠️ Partial | P0 | Medium |
| Room images/videos | ✅ | ❌ Missing | P0 | High |
| Room amenities | ✅ | ❌ Missing | P0 | Medium |
| Meal plan options | ✅ | ❌ Missing | P0 | Medium |
| Dynamic pricing/rate plans | ✅ | ❌ Missing | P1 | High |
| Room blocking | ✅ | ❌ Missing | P0 | Medium |
| **Booking Management (PMS)** |
| Create bookings | ✅ | ✅ Implemented | - | - |
| Central calendar view | ✅ | ❌ Missing | P0 | High |
| Check-in/check-out | ✅ | ❌ Missing | P0 | Medium |
| Guest profiles with KYC | ✅ | ❌ Missing | P0 | High |
| Room status tracking | ✅ | ❌ Missing | P0 | Medium |
| Group bookings | ✅ | ❌ Missing | P2 | High |
| Cancellation workflow | ✅ | ⚠️ Partial | P1 | Low |
| **Admin Controls** |
| Approval workflows | ✅ | ❌ Missing | P0 | High |
| Markup management | ✅ | ❌ Missing | P0 | Medium |
| Invoice generation | ✅ | ❌ Missing | P1 | Medium |
| Advanced analytics | ✅ | ⚠️ Partial | P1 | Medium |
| Export reports | ✅ | ⚠️ Partial | P1 | Low |
| **Agent Portal** |
| Property search | ✅ | ✅ Implemented | - | - |
| Instant booking | ✅ | ✅ Implemented | - | - |
| Commission tracking | ✅ | ❌ Missing | P0 | Medium |
| Wallet/credit balance | ✅ | ❌ Missing | P1 | Medium |
| Booking history | ✅ | ❌ Missing | P0 | Low |
| Agent-specific offers | ✅ | ❌ Missing | P2 | Medium |
| **Financials** |
| Settlement calculation | ✅ | ✅ Implemented | - | - |
| Settlement tracking | ✅ | ✅ Implemented | - | - |
| Invoice generation | ✅ | ❌ Missing | P1 | Medium |
| Payment gateway | ✅ | ❌ Missing | P0 | High |
| Automated refunds | ✅ | ❌ Missing | P1 | Medium |
| **Other Features** |
| Reviews & ratings | ✅ | ⚠️ Backend only | P1 | Medium |
| Notifications (Email/SMS) | ✅ | ❌ Missing | P0 | High |
| Support tickets | ✅ | ⚠️ Backend only | P1 | Medium |
| Multi-language | ✅ | ❌ Missing | P2 | High |
| Mobile app | Optional | ❌ Missing | P3 | Very High |

**Priority Legend:**
- **P0:** Critical - Required for MVP launch
- **P1:** Important - Launch soon after MVP
- **P2:** Nice to have - Can be deferred
- **P3:** Future - Post-v1.0

**Effort Legend:**
- **Low:** 1-3 days
- **Medium:** 4-10 days
- **High:** 2-4 weeks
- **Very High:** 1-3 months

---

## 5. COMPETITOR BENCHMARKING

### 5.1 OYO OS (Partner Management System)

**Strengths to Emulate:**
1. **Intuitive Partner Dashboard**
   - Clean, mobile-first design
   - Single-page navigation with tabs
   - Real-time inventory status
   - Quick action buttons (block dates, update prices)

2. **Smart Onboarding**
   - Step-by-step wizard (5 steps: Basic Info → Property Details → Rooms → Pricing → Go Live)
   - Progress indicator
   - In-context help tooltips
   - Document upload with preview

3. **Dynamic Pricing**
   - Calendar-based rate editor
   - Bulk date updates
   - Weekday/weekend differential
   - Festival/event-based pricing
   - Smart pricing suggestions based on demand

4. **Inventory Management**
   - Visual calendar (color-coded availability)
   - Drag-to-block functionality
   - Overbooking alerts
   - Automatic room allocation

5. **Financial Transparency**
   - Daily settlement preview
   - Downloadable invoices
   - GST-compliant billing
   - Payment timeline visibility

**Features We Can Improve:**
- More flexible commission models
- Better analytics (competitor rate comparison)
- Customizable reports
- Multi-property management dashboard
- Automated WhatsApp notifications

### 5.2 MakeMyTrip Extranet

**Key Features:**
1. Multi-channel inventory sync
2. Rate parity monitoring
3. Cancellation policy builder
4. Package creation tools
5. Marketing campaign management

**Adoption for Idea Holiday:**
- Rate parity alerts (if channel manager added later)
- Flexible cancellation policy configurator
- Promotional offer creator

### 5.3 Booking.com Partner Hub

**Standout Features:**
1. Performance insights (visibility score, conversion rate)
2. Guest review response system
3. Upselling tools (room upgrades, add-ons)
4. Competitor benchmarking
5. Opportunity score (suggests rate changes)

**Adoption for Idea Holiday:**
- Partner performance scoring
- Review management with auto-responses
- Revenue opportunity alerts

### 5.4 Airbnb Host Dashboard

**Best Practices:**
1. Beautiful, minimalist UI
2. Smart photo upload (auto-crop, ordering)
3. Instant booking settings
4. House rules builder
5. Guided pricing tool

**Adoption for Idea Holiday:**
- Image upload with smart editing
- Rule/policy builder UI
- Guided setup wizards

### 5.5 Feature Comparison Table

| Feature | OYO OS | MMT Extranet | Booking.com | Airbnb Host | Idea Holiday (Current) | Idea Holiday (Target) |
|---------|--------|--------------|-------------|-------------|------------------------|----------------------|
| Onboarding Wizard | ✅ | ✅ | ⚠️ | ✅ | ❌ | ✅ |
| Room Blocking | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| Dynamic Pricing | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| Media Upload | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| Visual Calendar | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| Analytics Dashboard | ✅ | ✅ | ✅ | ⚠️ | ⚠️ | ✅ |
| Review Management | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| B2B Agent Portal | ❌ | ⚠️ | ❌ | ❌ | ⚠️ | ✅ |
| PMS Integration | ✅ | ⚠️ | ⚠️ | ❌ | ⚠️ | ✅ |
| WhatsApp Notifications | ✅ | ⚠️ | ⚠️ | ❌ | ❌ | ✅ |
| Multi-language | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ (Phase 2) |

---

## 6. TECHNOLOGY STACK RECOMMENDATIONS

### 6.1 Backend Stack

**✅ Keep (Current Stack is Good):**
- **Node.js with Express:** Lightweight, fast, large ecosystem
- **PostgreSQL:** Robust, ACID-compliant, excellent for relational data
- **JWT Authentication:** Industry standard, secure when implemented correctly

**🔄 Enhance/Add:**

1. **ORM/Query Builder:** 
   - **Recommended:** Prisma (modern, type-safe, auto-migrations)
   - **Alternative:** Knex.js (lighter, more control)
   - **Benefit:** Type safety, easier schema changes, auto-completion

2. **Validation:** 
   - **Recommended:** Zod (TypeScript-first, composable)
   - **Alternative:** Joi (mature, widely used)
   - **Benefit:** Consistent validation, better error messages

3. **File Upload:** 
   - **Recommended:** Multer + Sharp (image processing)
   - **Storage:** AWS S3 / DigitalOcean Spaces / Cloudinary
   - **Benefit:** Handle large files, automatic optimization

4. **Email Service:** 
   - **Recommended:** Resend or SendGrid
   - **Alternative:** Amazon SES, Mailgun
   - **Benefit:** Reliable delivery, templates, analytics

5. **SMS/WhatsApp:** 
   - **Recommended:** Twilio (SMS + WhatsApp)
   - **Alternative:** MSG91 (India-focused, cheaper)
   - **Benefit:** Multi-channel notifications, delivery tracking

6. **Payment Gateway:** 
   - **Recommended:** Razorpay (already in env config)
   - **Alternative:** Stripe (international), Cashfree
   - **Benefit:** UPI, cards, wallets, auto-refunds

7. **Logging:** 
   - **Recommended:** Winston + Morgan
   - **Benefit:** Structured logs, different transport layers

8. **Caching:** 
   - **Recommended:** Redis (also for rate limiting)
   - **Benefit:** Faster queries, reduced DB load

9. **Task Queue:** 
   - **Recommended:** BullMQ (Redis-based)
   - **Use Cases:** Email sending, report generation, invoice creation
   - **Benefit:** Async processing, retries, scheduling

10. **API Documentation:** 
    - **Recommended:** OpenAPI 3.0 (Swagger UI)
    - **Tool:** swagger-jsdoc or tsoa
    - **Benefit:** Auto-generated docs, client SDK generation

### 6.2 Frontend Stack

**✅ Keep:**
- **Next.js 14:** Server-side rendering, excellent DX, good SEO
- **Tailwind CSS:** Utility-first, fast development, consistent design

**🔄 Enhance/Add:**

1. **UI Component Library:** 
   - **Recommended:** shadcn/ui (Tailwind-based, copy-paste components)
   - **Alternative:** Radix UI + Headless UI (more control)
   - **Benefit:** Accessible, consistent, faster development

2. **Form Handling:** 
   - **Recommended:** React Hook Form + Zod
   - **Benefit:** Better performance, less re-renders, schema validation

3. **State Management:** 
   - **Recommended:** Zustand (for global state) + React Query (for server state)
   - **Benefit:** Simpler than Redux, automatic caching, refetching

4. **Data Fetching:** 
   - **Recommended:** TanStack Query (React Query)
   - **Benefit:** Automatic caching, optimistic updates, refetch on window focus

5. **Date Handling:** 
   - **Recommended:** date-fns + react-day-picker
   - **Benefit:** Date range selection, calendar UI, lightweight

6. **Charts:** 
   - **Recommended:** Recharts or Chart.js
   - **Benefit:** Beautiful, responsive charts for analytics

7. **File Upload UI:** 
   - **Recommended:** react-dropzone + custom preview
   - **Benefit:** Drag-and-drop, multi-file, progress bars

8. **Icons:** 
   - **Recommended:** Lucide React (formerly Feather Icons)
   - **Benefit:** Consistent, tree-shakeable, customizable

9. **Notifications/Toasts:** 
   - **Recommended:** sonner or react-hot-toast
   - **Benefit:** Better UX than current Toast component

10. **TypeScript:** 
    - **Recommended:** Migrate to TypeScript
    - **Benefit:** Type safety, fewer runtime errors, better DX

### 6.3 Infrastructure & DevOps

**Recommended Setup:**

1. **Version Control:** Git + GitHub (with branch protection)
2. **CI/CD:** GitHub Actions
3. **Hosting:** 
   - **Backend:** Railway, Render, or DigitalOcean App Platform
   - **Frontend:** Vercel (Next.js native) or Netlify
   - **Database:** Managed PostgreSQL (DigitalOcean, Supabase, or Neon)
4. **File Storage:** AWS S3, DigitalOcean Spaces, or Cloudinary
5. **CDN:** Cloudflare (free SSL, DDoS protection, caching)
6. **Monitoring:** 
   - **Application:** Sentry (error tracking)
   - **Uptime:** BetterUptime or Pingdom
   - **Analytics:** PostHog or Mixpanel
7. **Backups:** 
   - **Database:** Automated daily backups (managed service handles this)
   - **Media:** S3 versioning enabled

### 6.4 Development Tools

**Recommended:**
1. **Code Quality:** ESLint + Prettier
2. **Git Hooks:** Husky + lint-staged
3. **Testing:** 
   - **Unit:** Vitest (faster than Jest)
   - **Integration:** Supertest (API testing)
   - **E2E:** Playwright (better than Cypress)
4. **Database Migrations:** Prisma Migrate or node-pg-migrate
5. **Environment Management:** dotenv-vault (encrypted .env files)
6. **API Testing:** Bruno or Postman

### 6.5 Recommended Tech Stack Summary

```yaml
Backend:
  Runtime: Node.js 18+ (LTS)
  Framework: Express.js
  Database: PostgreSQL 14+
  ORM: Prisma
  Validation: Zod
  Auth: JWT + bcrypt
  File Upload: Multer + Sharp
  Storage: AWS S3 / Cloudinary
  Email: Resend / SendGrid
  SMS/WhatsApp: Twilio / MSG91
  Payments: Razorpay
  Caching: Redis
  Task Queue: BullMQ
  Logging: Winston
  API Docs: OpenAPI 3.0

Frontend:
  Framework: Next.js 14 (App Router)
  Language: TypeScript
  Styling: Tailwind CSS
  UI Components: shadcn/ui
  Forms: React Hook Form + Zod
  State: Zustand + React Query
  Date Picker: react-day-picker
  Charts: Recharts
  Icons: Lucide React
  Notifications: sonner

Infrastructure:
  Hosting: Vercel (FE) + Railway/Render (BE)
  Database: Managed PostgreSQL
  Storage: AWS S3 / Cloudinary
  CDN: Cloudflare
  Monitoring: Sentry
  CI/CD: GitHub Actions

Development:
  Code Quality: ESLint + Prettier
  Testing: Vitest + Playwright
  Git Hooks: Husky
  Migrations: Prisma Migrate
```

---

## 7. PROPOSED ARCHITECTURE

### 7.1 High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         PRESENTATION LAYER                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Partner    │  │    Admin     │  │    Agent     │          │
│  │  Dashboard   │  │  Dashboard   │  │   Portal     │          │
│  │  (Next.js)   │  │  (Next.js)   │  │  (Next.js)   │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                  │                   │
│         └─────────────────┼──────────────────┘                   │
│                           │                                      │
│                    ┌──────▼───────┐                              │
│                    │   API Client  │                             │
│                    │ (React Query) │                             │
│                    └──────┬───────┘                              │
└───────────────────────────┼──────────────────────────────────────┘
                            │
                            │ HTTPS / JWT
                            │
┌───────────────────────────▼──────────────────────────────────────┐
│                      APPLICATION LAYER                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              Express.js API Server                       │   │
│  │  ┌────────────┐ ┌────────────┐ ┌────────────┐           │   │
│  │  │  Auth      │ │   Partner  │ │   Admin    │           │   │
│  │  │  Routes    │ │   Routes   │ │   Routes   │           │   │
│  │  └────────────┘ └────────────┘ └────────────┘           │   │
│  │  ┌────────────┐ ┌────────────┐ ┌────────────┐           │   │
│  │  │   Agent    │ │    PMS     │ │ Analytics  │           │   │
│  │  │   Routes   │ │   Routes   │ │   Routes   │           │   │
│  │  └────────────┘ └────────────┘ └────────────┘           │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │           Middleware Layer                       │    │   │
│  │  │  • Auth (JWT)  • CSRF  • Rate Limit  • Logging  │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │           Service Layer                          │    │   │
│  │  │  • Business Logic  • Validation  • Calculations  │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │          Repository Layer (Prisma)               │    │   │
│  │  │  • Data Access  • Queries  • Transactions        │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
└───────────────────────────┬──────────────────────────────────────┘
                            │
            ┌───────────────┼───────────────┐
            │               │               │
┌───────────▼───┐  ┌────────▼────────┐  ┌──▼───────────┐
│  PostgreSQL   │  │  Redis Cache    │  │  BullMQ      │
│   (Primary    │  │  • Sessions     │  │  (Jobs)      │
│    Store)     │  │  • Rate Limits  │  │  • Emails    │
│               │  │  • Temp Data    │  │  • Reports   │
└───────────────┘  └─────────────────┘  └──────────────┘
                                                    
┌─────────────────────────────────────────────────────────────────┐
│                      EXTERNAL SERVICES                           │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │
│  │   AWS    │  │  Razorpay│  │  Twilio  │  │  Resend  │        │
│  │    S3    │  │ (Payment)│  │(SMS/WA)  │  │  (Email) │        │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │
└─────────────────────────────────────────────────────────────────┘
```

### 7.2 Database Schema (ER Diagram - Key Entities)

```
┌──────────────┐
│    Users     │
│──────────────│
│ id (PK)      │──┐
│ email        │  │
│ password_hash│  │
│ role         │  │
└──────────────┘  │
                  │
       ┌──────────┼──────────┬──────────┐
       │          │          │          │
┌──────▼───────┐  │   ┌──────▼───────┐  │
│   Partners   │  │   │    Agents    │  │
│──────────────│  │   │──────────────│  │
│ id (PK)      │  │   │ id (PK)      │  │
│ user_id (FK) │  │   │ user_id (FK) │  │
│ legal_name   │  │   │ company      │  │
│ verified     │  │   │ commission%  │  │
└──────┬───────┘  │   └──────────────┘  │
       │          │                     │
       │          │                     │
┌──────▼────────────┐            ┌──────▼────────┐
│   Properties      │            │  Activity_Logs│
│───────────────────│            │───────────────│
│ id (PK)           │            │ id (PK)       │
│ partner_id (FK)   │            │ user_id (FK)  │
│ name              │            │ action        │
│ city              │            │ entity_type   │
│ is_published      │            │ changes       │
└──────┬────────────┘            └───────────────┘
       │
       │
┌──────▼────────────┐
│   Room_Types      │
│───────────────────│
│ id (PK)           │────┐
│ property_id (FK)  │    │
│ name              │    │
│ base_price        │    │
│ capacity          │    │
└───────────────────┘    │
                         │
                  ┌──────▼──────────┐
                  │     Rooms       │
                  │─────────────────│
                  │ id (PK)         │
                  │ property_id(FK) │
                  │ room_type_id(FK)│
                  │ room_number     │
                  │ status          │
                  └──────┬──────────┘
                         │
                         │
                  ┌──────▼──────────┐
                  │    Bookings     │
                  │─────────────────│
                  │ id (PK)         │
                  │ property_id(FK) │
                  │ room_id (FK)    │
                  │ guest_id (FK)   │
                  │ check_in        │
                  │ check_out       │
                  │ status          │
                  │ total_amount    │
                  └─────────────────┘
```

### 7.3 Modular Architecture (Folders)

```
backend/
├── src/
│   ├── config/
│   │   ├── env.js              # Environment configuration
│   │   ├── database.js         # Database connection config
│   │   └── services.js         # External service configs
│   ├── middleware/
│   │   ├── auth.js             # JWT authentication
│   │   ├── roles.js            # Role-based access control
│   │   ├── csrf.js             # CSRF protection
│   │   ├── rateLimiter.js      # Rate limiting
│   │   ├── validator.js        # Request validation
│   │   └── errorHandler.js     # Global error handling
│   ├── routes/
│   │   ├── index.js            # Route aggregator
│   │   ├── auth.js             # Authentication routes
│   │   ├── partners.js         # Partner management
│   │   ├── properties.js       # Property management
│   │   ├── roomTypes.js        # Room type management
│   │   ├── bookings.js         # Booking/PMS routes
│   │   ├── agents.js           # Agent portal
│   │   ├── admin.js            # Admin controls
│   │   ├── analytics.js        # Analytics & reports
│   │   ├── media.js            # File uploads
│   │   ├── notifications.js    # Notification management
│   │   ├── payments.js         # Payment integration
│   │   └── reviews.js          # Review management
│   ├── services/
│   │   ├── auth.service.js     # Auth business logic
│   │   ├── partner.service.js  # Partner operations
│   │   ├── booking.service.js  # Booking logic
│   │   ├── media.service.js    # Image upload/processing
│   │   ├── email.service.js    # Email sending
│   │   ├── sms.service.js      # SMS sending
│   │   ├── payment.service.js  # Payment processing
│   │   └── analytics.service.js# Analytics calculations
│   ├── repositories/
│   │   ├── user.repo.js        # User data access
│   │   ├── partner.repo.js     # Partner data access
│   │   ├── property.repo.js    # Property data access
│   │   ├── booking.repo.js     # Booking data access
│   │   └── ...                 # Other repositories
│   ├── models/                 # Prisma schema
│   │   └── schema.prisma
│   ├── validators/             # Zod schemas
│   │   ├── auth.validator.js
│   │   ├── partner.validator.js
│   │   └── ...
│   ├── utils/
│   │   ├── logger.js           # Winston logger
│   │   ├── asyncHandler.js     # Async error wrapper
│   │   ├── response.js         # Standardized responses
│   │   └── helpers.js          # Utility functions
│   ├── workers/                # BullMQ job processors
│   │   ├── email.worker.js
│   │   ├── report.worker.js
│   │   └── notification.worker.js
│   └── server.js               # App entry point
├── prisma/
│   ├── schema.prisma           # Database schema
│   ├── migrations/             # Database migrations
│   └── seed.js                 # Seed data
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── package.json
└── .env

frontend/
├── src/
│   ├── app/                    # Next.js 14 App Router
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── admin/
│   │   │   ├── dashboard/
│   │   │   ├── partners/
│   │   │   ├── properties/
│   │   │   ├── approvals/
│   │   │   └── analytics/
│   │   ├── partner/
│   │   │   ├── dashboard/
│   │   │   ├── properties/
│   │   │   ├── bookings/
│   │   │   ├── settlements/
│   │   │   └── profile/
│   │   ├── agent/
│   │   │   ├── search/
│   │   │   ├── bookings/
│   │   │   └── commissions/
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── forms/              # Form components
│   │   ├── layouts/            # Layout components
│   │   └── shared/             # Shared components
│   ├── lib/
│   │   ├── api.ts              # API client
│   │   ├── auth.ts             # Auth helpers
│   │   ├── utils.ts            # Utility functions
│   │   └── validations.ts      # Client-side validation
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useBookings.ts
│   │   └── ...
│   ├── store/                  # Zustand stores
│   │   ├── authStore.ts
│   │   └── uiStore.ts
│   └── types/                  # TypeScript types
│       ├── api.ts
│       └── models.ts
├── public/
│   └── assets/
├── package.json
└── .env.local
```

---

## 8. IMPLEMENTATION ROADMAP

### 8.1 Phase Breakdown

We recommend a **4-phase iterative approach** with incremental releases:

```
Phase 1: Foundation & Core Features (6-8 weeks)
Phase 2: Advanced Features (6-8 weeks)
Phase 3: Integrations & Automation (4-6 weeks)
Phase 4: Polish & Launch (3-4 weeks)
```

---

### **PHASE 1: FOUNDATION & CORE FEATURES** (6-8 weeks)

**Goal:** Build solid foundation with essential partner onboarding and property management

#### Week 1-2: Setup & Infrastructure

**Tasks:**
- [ ] Set up TypeScript migration
- [ ] Integrate Prisma ORM
- [ ] Create database migration system
- [ ] Set up development, staging, production environments
- [ ] Configure CI/CD pipeline (GitHub Actions)
- [ ] Set up error tracking (Sentry)
- [ ] Implement Winston logging
- [ ] Set up Redis for caching

**Deliverables:**
- Fully configured development environment
- Automated deployment pipeline
- Database migration system
- Monitoring and logging infrastructure

#### Week 3-4: Authentication & Authorization Overhaul

**Tasks:**
- [ ] Enhance user registration with email verification
- [ ] Add password reset functionality
- [ ] Implement refresh token rotation
- [ ] Add "Remember me" functionality
- [ ] Create role-based permission system (granular)
- [ ] Add activity logging for all user actions
- [ ] Build admin user management UI

**Deliverables:**
- Enhanced authentication system
- User management dashboard
- Activity audit logs

#### Week 5-6: Partner Onboarding & Profile

**Tasks:**
- [ ] Design onboarding wizard UI (5 steps)
  - Step 1: Basic Info (name, email, phone, address)
  - Step 2: Legal Details (GST, PAN, bank account)
  - Step 3: Document Upload (certificates, ID proof, bank proof)
  - Step 4: Property Setup (first property creation)
  - Step 5: Review & Submit for Approval
- [ ] Build document upload system (KYC)
  - File upload with preview
  - Supported formats: PDF, JPG, PNG
  - File size validation
  - Secure storage (S3)
- [ ] Create admin approval workflow
  - Approval dashboard
  - Document viewer
  - Approve/reject with notes
  - Email notifications
- [ ] Partner profile management
  - Edit profile
  - Update bank details
  - View verification status

**Deliverables:**
- Complete partner onboarding flow
- Document upload and verification system
- Admin approval dashboard

#### Week 7-8: Property & Room Management (Enhanced)

**Tasks:**
- [ ] Property creation/editing with full details
  - Basic info (name, description, address, location)
  - Contact details (phone, email, website)
  - Star rating, check-in/out times
  - Map integration (Google Maps Embed)
- [ ] Property image/video upload
  - Multi-image upload (drag-and-drop)
  - Image optimization (Sharp)
  - Set primary image
  - Image ordering (drag-to-reorder)
  - Video upload (URL or file)
- [ ] Property amenities selection
  - Predefined amenity list
  - Custom amenities
  - Amenity icons
- [ ] Room type creation with full details
  - Description, size, capacity (adults/children)
  - Bed type and count
  - View type
  - Room-specific amenities
  - Base pricing
- [ ] Room type image upload
  - Same as property images
- [ ] Meal plan configuration
  - Select applicable meal plans (EP, CP, MAP, AP)
  - Set pricing for each plan
- [ ] Room inventory management
  - Add individual rooms (room numbers)
  - Link to room types
  - Set floor, view, etc.
  - Room status tracking
- [ ] Publish/unpublish control (admin only)

**Deliverables:**
- Complete property management system
- Media upload and management
- Room inventory system
- Amenities and meal plan configuration

**Database Migrations:**
```sql
-- Week 7-8 migrations
- Add amenities table
- Add property_amenities junction table
- Add room_type_amenities junction table
- Add meal_plans table
- Add room_type_meal_plans table
- Add media table
- Alter properties table (description, phone, etc.)
- Alter room_types table (description, size, etc.)
- Alter rooms table (status, floor, view, etc.)
```

---

### **PHASE 2: ADVANCED FEATURES** (6-8 weeks)

**Goal:** Build complete PMS, agent portal, and financial systems

#### Week 9-10: Room Blocking & Inventory Control

**Tasks:**
- [ ] Visual calendar UI
  - Month view with availability grid
  - Color-coded room status
  - Click-to-select date range
- [ ] Room blocking functionality
  - Block specific rooms or room types
  - Block by date range
  - Add blocking reason
  - View all blocks
  - Unblock rooms
- [ ] Availability calculation
  - Real-time availability checks
  - Prevent overbooking
  - Show available room count
- [ ] Inventory dashboard
  - View all properties and room status
  - Filter by property, date, status

**Deliverables:**
- Room blocking system
- Visual availability calendar
- Inventory control dashboard

#### Week 11-12: Booking Management & PMS

**Tasks:**
- [ ] Enhanced booking creation
  - Select property, room type, dates
  - Guest information form
  - Room allocation
  - Pricing calculation with meal plans
  - Special requests
- [ ] Guest profile management
  - Create guest profiles
  - Store KYC details (ID type, ID number)
  - Link guests to bookings
- [ ] Booking workflow
  - Create → Confirm → Check-in → Check-out → Cancelled
  - Status update UI
  - Automatic email notifications per status
- [ ] Central reservation calendar
  - Timeline view (Gantt-style)
  - Filter by property, room type, status
  - Drag-and-drop to reschedule (optional)
- [ ] Check-in/check-out module
  - Quick check-in (scan booking ID)
  - Verify guest details
  - Assign room
  - Update room status
  - Generate booking confirmation
- [ ] Room status management
  - Available, Occupied, Cleaning, Maintenance, Blocked
  - Housekeeping dashboard
  - Maintenance request tracking

**Deliverables:**
- Complete PMS system
- Guest profile management
- Reservation calendar
- Check-in/check-out workflow
- Housekeeping module

#### Week 13-14: Agent Portal Enhancement

**Tasks:**
- [ ] Agent registration and profile
  - Company details
  - Commission rate setup (admin)
  - Wallet balance initialization
- [ ] Enhanced property search
  - Advanced filters (city, star rating, amenities, price range)
  - Sort options (price, rating, availability)
  - Map view
- [ ] Booking creation for agents
  - Same as partner booking flow
  - Automatic commission calculation
  - Booking confirmation with invoice
- [ ] Agent booking history
  - List all bookings
  - Filter by status, date, property
  - Download invoices
- [ ] Commission tracking
  - View earned commissions
  - Pending vs. paid commissions
  - Commission reports (monthly, quarterly)
- [ ] Wallet management
  - View wallet balance
  - Credit/debit transactions
  - Top-up requests
  - Payment history

**Deliverables:**
- Enhanced agent portal
- Commission tracking system
- Wallet management
- Agent reports

#### Week 15-16: Admin Controls & Financials

**Tasks:**
- [ ] Partner markup management
  - Set markups per partner, property, or room type
  - Percentage or fixed amount
  - Effective date ranges
  - Markup history
- [ ] Invoice generation
  - Auto-generate invoices for settlements
  - GST-compliant format
  - PDF generation
  - Email invoices to partners
- [ ] Settlement enhancements
  - Commission rate per partner (override default)
  - Settlement preview before finalizing
  - Bulk settlement processing
  - Payment method selection (bank transfer, cheque, etc.)
- [ ] Financial reports
  - Revenue by property, partner, date range
  - Commission payouts report
  - Tax reports (GST)
  - Export to Excel/CSV
- [ ] Advanced analytics
  - Partner performance metrics
  - Property performance comparison
  - Occupancy trends
  - Revenue forecasting
  - Booking source analysis

**Deliverables:**
- Markup management system
- Automated invoice generation
- Enhanced settlements
- Financial reporting dashboard

**Database Migrations:**
```sql
-- Week 9-16 migrations
- Add room_blocks table
- Add guests table
- Add agent_commissions table
- Add partner_markups table
- Add partner_invoices table
- Alter bookings table (guest_id, guest_count, special_requests)
- Alter agents table (wallet_balance, credit_limit, is_active)
```

---

### **PHASE 3: INTEGRATIONS & AUTOMATION** (4-6 weeks)

**Goal:** Integrate external services and automate workflows

#### Week 17-18: Payment Gateway Integration

**Tasks:**
- [ ] Razorpay integration
  - API key configuration
  - Payment order creation
  - Payment verification
  - Webhook handling
- [ ] Payment flows
  - Agent advance payment (booking)
  - Partner payout processing
  - Refund processing
- [ ] Payment tracking
  - Payment history
  - Failed payment alerts
  - Reconciliation dashboard

**Deliverables:**
- Complete payment integration
- Payment tracking system

#### Week 19-20: Notification System

**Tasks:**
- [ ] Email service integration (Resend/SendGrid)
  - SMTP configuration
  - Email templates (Handlebars or React Email)
  - Templates: Welcome, Booking Confirmation, Check-in Reminder, Invoice, etc.
- [ ] SMS integration (Twilio/MSG91)
  - API setup
  - SMS templates
- [ ] WhatsApp integration (Twilio WhatsApp API)
  - Template approval
  - WhatsApp message sending
- [ ] Notification triggers
  - Booking created → Email + SMS to guest & partner
  - Booking confirmed → WhatsApp + Email
  - Check-in reminder (1 day before)
  - Settlement completed → Email invoice
  - Document approved/rejected → Email to partner
- [ ] Notification preferences
  - User can enable/disable channels
  - Admin can configure triggers
- [ ] Notification log
  - Track all sent notifications
  - Delivery status
  - Retry failed notifications

**Deliverables:**
- Multi-channel notification system
- Automated workflows
- Notification tracking

#### Week 21-22: Reviews & Ratings + Support System

**Tasks:**
- [ ] Review submission (post-checkout)
  - Rating (1-5 stars)
  - Review text
  - Photos (optional)
  - Automatic email trigger after checkout
- [ ] Review moderation
  - Admin approval workflow
  - Spam detection
  - Publish/unpublish control
- [ ] Review display
  - Property page reviews section
  - Average rating calculation
  - Review filters (verified, rating)
- [ ] Partner response to reviews
  - Reply to reviews
  - Mark as helpful
- [ ] Support ticket system (enhancement)
  - Create ticket (guest, partner, agent)
  - Category selection (booking, payment, technical, etc.)
  - Priority setting
  - Admin assignment
  - Ticket resolution
  - Email notifications on updates
- [ ] Knowledge base (optional)
  - FAQ section
  - Help articles

**Deliverables:**
- Review and rating system
- Review moderation dashboard
- Support ticket system

**Database Migrations:**
```sql
-- Week 17-22 migrations
- Add approval_requests table
- Add notifications table
- Alter payments table (enhance tracking)
- Alter reviews table (booking_id, guest_name, is_verified, is_published)
- Alter tickets table (priority, assigned_to, resolved_at)
```

---

### **PHASE 4: POLISH & LAUNCH** (3-4 weeks)

**Goal:** UI/UX refinement, testing, documentation, and production deployment

#### Week 23: UI/UX Redesign

**Tasks:**
- [ ] Design system finalization
  - Color palette
  - Typography scale
  - Spacing system
  - Component library (shadcn/ui)
- [ ] Responsive design
  - Mobile-first approach
  - Tablet and desktop layouts
  - Touch-friendly interactions
- [ ] Accessibility (WCAG 2.1 AA)
  - Keyboard navigation
  - Screen reader support
  - Color contrast
  - Focus indicators
- [ ] Animations and micro-interactions
  - Page transitions
  - Button hover states
  - Loading animations
  - Toast notifications
- [ ] Empty states and placeholders
  - No data states
  - Error states
  - Loading skeletons

**Deliverables:**
- Consistent design system
- Fully responsive UI
- Accessible interface

#### Week 24: Testing & Bug Fixes

**Tasks:**
- [ ] Unit tests (Vitest)
  - Services, utilities, validators
  - Target: 70% code coverage
- [ ] Integration tests (Supertest)
  - API endpoints
  - Authentication flows
  - Booking workflows
- [ ] E2E tests (Playwright)
  - Critical user journeys
  - Partner onboarding
  - Property creation
  - Booking flow
  - Admin approval
- [ ] Manual testing
  - Cross-browser testing (Chrome, Firefox, Safari, Edge)
  - Mobile device testing (iOS, Android)
  - Usability testing with real users
- [ ] Bug tracking and fixing
  - Sentry error monitoring
  - User-reported issues
  - QA test cases
- [ ] Performance optimization
  - Lighthouse audit
  - Database query optimization
  - Image lazy loading
  - Code splitting
  - Bundle size reduction

**Deliverables:**
- Test suite with good coverage
- Bug-free application
- Performance benchmarks

#### Week 25: Documentation & Training

**Tasks:**
- [ ] API documentation (OpenAPI/Swagger)
  - Complete endpoint documentation
  - Request/response examples
  - Authentication guide
- [ ] User guides
  - Partner user manual (PDF + in-app help)
  - Agent user manual
  - Admin user manual
- [ ] Video tutorials
  - Partner onboarding walkthrough
  - How to create a property
  - How to manage bookings
  - How to view settlements
- [ ] Developer documentation
  - Setup instructions
  - Architecture overview
  - Database schema
  - API integration guide
- [ ] Training sessions
  - Admin team training
  - Partner webinar
  - Agent training

**Deliverables:**
- Complete documentation suite
- Training materials
- Video tutorials

#### Week 26: Production Deployment & Launch

**Tasks:**
- [ ] Production environment setup
  - Domain and SSL certificate
  - Database provisioning (managed PostgreSQL)
  - Redis instance
  - S3 bucket setup
  - Email/SMS service configuration
  - Payment gateway (live mode)
- [ ] Production deployment
  - Deploy backend to Railway/Render
  - Deploy frontend to Vercel
  - Configure environment variables
  - Database migrations
  - Seed initial data (amenities, meal plans, etc.)
- [ ] Monitoring setup
  - Sentry (error tracking)
  - Uptime monitoring (BetterUptime)
  - Performance monitoring (Vercel Analytics)
  - Database monitoring
- [ ] Backup strategy
  - Automated database backups (daily)
  - S3 versioning
  - Disaster recovery plan
- [ ] Security audit
  - Penetration testing
  - Vulnerability scanning
  - SSL/TLS verification
  - Rate limiting verification
- [ ] Soft launch (beta)
  - Invite 5-10 pilot partners
  - Monitor closely
  - Gather feedback
  - Fix critical issues
- [ ] Official launch
  - Marketing announcement
  - Partner outreach
  - Agent onboarding
  - Press release

**Deliverables:**
- Production-ready application
- Monitoring and alerting
- Backup and recovery system
- Successful launch

---

### 8.2 Sprint Structure (Agile Methodology)

We recommend **2-week sprints** with the following structure:

```
Sprint Structure:
├── Day 1: Sprint Planning
│   ├── Review sprint goals
│   ├── Break down tasks
│   └── Estimate effort (story points)
├── Day 2-9: Development
│   ├── Daily standups (15 min)
│   ├── Code reviews
│   └── Pair programming (when needed)
├── Day 10: Testing & QA
│   ├── Automated tests
│   ├── Manual testing
│   └── Bug fixes
├── Day 11: Sprint Review (Demo)
│   ├── Show completed features
│   └── Stakeholder feedback
└── Day 12: Sprint Retrospective
    ├── What went well
    ├── What needs improvement
    └── Action items for next sprint
```

### 8.3 Team Composition (Recommended)

For optimal velocity, we recommend the following team:

```
Core Team (Full-time):
├── 1x Product Manager / Owner
├── 1x UI/UX Designer
├── 2x Full-stack Developers (Node.js + React)
├── 1x QA Engineer
└── 1x DevOps Engineer (part-time, 50%)

Optional (Part-time / As-needed):
├── 1x Technical Writer (documentation)
└── 1x Marketing Manager (launch)
```

**Alternative (Leaner Team):**
```
Lean Team:
├── 1x Product Owner (part-time)
├── 2x Full-stack Developers (one can handle DevOps)
└── 1x UI/UX Designer (part-time)
```

### 8.4 Risk Management

| Risk | Probability | Impact | Mitigation Strategy |
|------|-------------|--------|---------------------|
| Scope creep | High | High | Strict sprint planning, defer non-critical features |
| Third-party API issues (Razorpay, Twilio) | Medium | High | Have fallback providers, mock APIs for testing |
| Database performance degradation | Medium | High | Regular performance audits, indexing, caching |
| Team member unavailability | Medium | Medium | Knowledge sharing, documentation, pair programming |
| Security vulnerabilities | Low | Critical | Security audits, penetration testing, OWASP guidelines |
| Integration failures | Medium | Medium | Incremental integration, thorough testing |
| Deployment issues | Low | High | Staging environment, rollback strategy, CI/CD |

---

## 9. COST & TIMELINE ESTIMATES

### 9.1 Development Cost Estimate

**Assumptions:**
- Developer rate: $50-75/hour (or ₹4,000-6,000/hour for India-based team)
- Designer rate: $40-60/hour
- QA Engineer rate: $30-50/hour

#### Option 1: Full Team (Faster, 26 weeks)

| Role | Hours/week | Weeks | Total Hours | Cost (USD) |
|------|-----------|-------|-------------|------------|
| Product Manager | 20 | 26 | 520 | $26,000 |
| UI/UX Designer | 30 | 26 | 780 | $31,200 |
| Full-stack Dev 1 | 40 | 26 | 1,040 | $62,400 |
| Full-stack Dev 2 | 40 | 26 | 1,040 | $62,400 |
| QA Engineer | 40 | 26 | 1,040 | $41,600 |
| DevOps Engineer | 20 | 26 | 520 | $26,000 |
| **Total** | | | **4,940** | **$249,600** |

**India-based team (₹):** ₹1,97,60,000 - ₹2,96,40,000

#### Option 2: Lean Team (Slower, 36 weeks)

| Role | Hours/week | Weeks | Total Hours | Cost (USD) |
|------|-----------|-------|-------------|------------|
| Product Owner | 10 | 36 | 360 | $18,000 |
| UI/UX Designer | 20 | 36 | 720 | $28,800 |
| Full-stack Dev 1 | 40 | 36 | 1,440 | $86,400 |
| Full-stack Dev 2 | 40 | 36 | 1,440 | $86,400 |
| **Total** | | | **3,960** | **$219,600** |

**India-based team (₹):** ₹1,58,40,000 - ₹2,37,60,000

#### Option 3: Agency/Outsourcing (Fixed Price)

Typical outsourcing agencies charge fixed prices for projects of this scope:

| Tier | Cost Range (USD) | Timeline |
|------|------------------|----------|
| Budget Agency (India/Eastern Europe) | $80,000 - $120,000 | 6-8 months |
| Mid-tier Agency | $150,000 - $250,000 | 5-7 months |
| Premium Agency (US/Western Europe) | $300,000 - $500,000 | 4-6 months |

### 9.2 Infrastructure & Operational Costs (Annual)

| Service | Tier | Monthly Cost | Annual Cost |
|---------|------|--------------|-------------|
| **Hosting** |
| Vercel (Frontend) | Pro | $20 | $240 |
| Railway/Render (Backend) | Pro | $25 | $300 |
| Managed PostgreSQL | 2GB RAM | $15 | $180 |
| Redis (Upstash) | Pro | $10 | $120 |
| **Storage** |
| AWS S3 / Spaces | 100GB | $10 | $120 |
| Cloudinary (Images) | Pro | $89 | $1,068 |
| **Services** |
| Razorpay | 2% per transaction | Variable | ~$2,400* |
| Twilio (SMS/WhatsApp) | Per message | Variable | ~$1,200* |
| Resend (Email) | 50k emails/mo | $20 | $240 |
| **Monitoring** |
| Sentry | Team | $26 | $312 |
| BetterUptime | Pro | $20 | $240 |
| **Security** |
| Cloudflare | Pro | $20 | $240 |
| SSL Certificates | Free (Let's Encrypt) | $0 | $0 |
| **Total** | | **~$275/mo** | **~$6,660/year** |

*Estimated based on 1000 transactions/month @ 2% fee and 1000 messages/month

**Note:** Costs scale with usage. Above estimates are for small-to-medium scale (500-1000 active properties).

### 9.3 Total Project Cost Summary

| Component | Cost Range (USD) |
|-----------|------------------|
| Development (Full Team, 26 weeks) | $220,000 - $280,000 |
| Development (Lean Team, 36 weeks) | $180,000 - $250,000 |
| Infrastructure (Year 1) | $6,000 - $10,000 |
| Contingency (15%) | $27,000 - $42,000 |
| **Total (Year 1)** | **$233,000 - $332,000** |

**India-based Development (₹):**
- Full Team: ₹1.8 - 2.5 Crores
- Lean Team: ₹1.5 - 2.0 Crores
- Infrastructure: ₹5 - 8 Lakhs/year

### 9.4 Timeline Summary

```
Option 1: Full Team (Recommended for faster launch)
├── Phase 1: Foundation (8 weeks)
├── Phase 2: Advanced Features (8 weeks)
├── Phase 3: Integrations (6 weeks)
└── Phase 4: Polish & Launch (4 weeks)
Total: 26 weeks (~6 months)

Option 2: Lean Team (Budget-conscious)
├── Phase 1: Foundation (10 weeks)
├── Phase 2: Advanced Features (12 weeks)
├── Phase 3: Integrations (8 weeks)
└── Phase 4: Polish & Launch (6 weeks)
Total: 36 weeks (~8-9 months)
```

**Recommended:** Full team approach with 6-month timeline to capture market opportunity quickly.

---

## 10. SUCCESS METRICS

### 10.1 Technical KPIs

| Metric | Target | Measurement |
|--------|--------|-------------|
| Page Load Time | < 2 seconds (desktop), < 3 seconds (mobile) | Lighthouse, WebPageTest |
| API Response Time | < 200ms (p50), < 500ms (p95) | Application logs, APM |
| Uptime | > 99.5% | Uptime monitoring (BetterUptime) |
| Error Rate | < 1% of requests | Sentry error tracking |
| Test Coverage | > 70% | Vitest coverage report |
| Lighthouse Score | > 90 (all categories) | Lighthouse CI |
| Security Vulnerabilities | 0 critical, < 5 medium | OWASP ZAP, npm audit |

### 10.2 Business KPIs (Post-Launch)

| Metric | 3-Month Target | 6-Month Target | 12-Month Target |
|--------|---------------|----------------|-----------------|
| Active Partners | 25 | 75 | 200 |
| Active Properties | 40 | 120 | 350 |
| Active Agents | 15 | 50 | 150 |
| Monthly Bookings | 100 | 500 | 2,000 |
| Monthly Revenue (GMV) | ₹5 Lakhs | ₹25 Lakhs | ₹1 Crore |
| Partner Satisfaction (NPS) | 40 | 50 | 60 |
| Agent Satisfaction (NPS) | 35 | 45 | 55 |

### 10.3 User Experience KPIs

| Metric | Target | Measurement |
|--------|--------|-------------|
| Partner Onboarding Completion Rate | > 80% | Analytics funnel |
| Average Onboarding Time | < 15 minutes | User session tracking |
| Property Listing Approval Time | < 24 hours | Admin dashboard metrics |
| Booking Conversion Rate (Agent Search) | > 15% | Analytics |
| User Retention (Monthly Active Users) | > 60% | Analytics |
| Support Ticket Resolution Time | < 12 hours | Support system metrics |

---

## 11. NEXT STEPS & RECOMMENDATIONS

### 11.1 Immediate Actions (Week 1)

1. **Stakeholder Approval**
   - Review this planning document with all stakeholders
   - Finalize scope and priorities
   - Approve budget and timeline

2. **Team Assembly**
   - Hire or assign development team
   - Onboard team members
   - Set up communication channels (Slack, project management tool)

3. **Development Environment Setup**
   - Set up Git repository structure
   - Configure development, staging, production environments
   - Set up CI/CD pipeline

4. **Kick-off Meeting**
   - Introduce team
   - Walk through project plan
   - Assign initial tasks
   - Schedule first sprint planning

### 11.2 Decision Points

**Critical Decisions Needed:**

1. **Team Composition:** Full team vs. Lean team?
2. **Timeline:** 6-month aggressive vs. 9-month conservative?
3. **Feature Prioritization:** Any P0 features to defer?
4. **Technology:** Approve recommended tech stack?
5. **Budget:** Approve estimated costs?
6. **Infrastructure:** Self-hosted vs. fully managed services?

### 11.3 Recommendations

**High Priority:**
1. ✅ **Approve full team approach** for faster time-to-market
2. ✅ **Migrate to TypeScript** for better code quality and DX
3. ✅ **Use Prisma ORM** for type-safe database access
4. ✅ **Implement shadcn/ui** for consistent, accessible UI components
5. ✅ **Set up comprehensive monitoring** from Day 1 (Sentry, logging)

**Medium Priority:**
6. ✅ **Write tests as you go** (don't defer to end)
7. ✅ **Involve real partners in beta testing** after Phase 1
8. ✅ **Conduct weekly demos** to stakeholders
9. ✅ **Document as you build** (don't defer to end)

**Nice to Have:**
10. ⚠️ **Consider GraphQL instead of REST** for flexible queries (can defer)
11. ⚠️ **Add internationalization (i18n) from start** if multi-language is confirmed
12. ⚠️ **Explore React Native for mobile app** in Phase 5 (post-launch)

---

## 12. CONCLUSION

The existing Idea Holiday platform has a solid foundation but requires significant enhancement to meet the requirements outlined in your project brief. This comprehensive audit and planning document provides:

✅ **Clear understanding** of current state (features, tech stack, gaps)  
✅ **Detailed roadmap** with 4 phases over 6-9 months  
✅ **Realistic cost estimates** ($220k-$330k USD or ₹1.5-2.5 Cr)  
✅ **Technology recommendations** (TypeScript, Prisma, shadcn/ui, etc.)  
✅ **Risk mitigation strategies**  
✅ **Success metrics** to track progress  

**Our Recommendation:** Proceed with the **Full Team approach** (26 weeks / 6 months) to achieve faster time-to-market and capitalize on the hotel management software opportunity. The additional upfront investment in team resources will pay off through:

- Faster revenue generation (launch 2-3 months earlier)
- Higher quality product (dedicated QA, better architecture)
- Better partner experience (polished UI/UX from day 1)
- Competitive advantage (beat competitors to market)

**Next Step:** Schedule a planning session with all stakeholders to review this document, finalize the scope, approve the budget, and kick off Phase 1.

---

**Prepared By:** Technical Architecture Team  
**Date:** November 4, 2025  
**Version:** 1.0  
**Status:** Draft - Pending Stakeholder Approval

---

## APPENDICES

### Appendix A: Technology Comparison Matrix

| Aspect | Current | Recommended | Rationale |
|--------|---------|-------------|-----------|
| Language | JavaScript | TypeScript | Type safety, better DX, fewer runtime errors |
| ORM | Raw SQL (pg) | Prisma | Auto-migrations, type-safe queries, better DX |
| Validation | Manual | Zod | Consistent, composable, TypeScript-first |
| UI Components | Custom | shadcn/ui | Accessible, customizable, Tailwind-based |
| Forms | useState | React Hook Form | Better performance, less re-renders |
| State Management | useState | Zustand + React Query | Global state + server state separation |
| File Upload | None | Multer + Sharp | Industry standard, image optimization |
| Email | None | Resend | Modern API, good deliverability |
| Payments | Stub | Razorpay | Already in config, India-focused |
| Caching | None | Redis | Faster queries, session storage |
| Logging | console.log | Winston | Structured logs, multiple transports |

### Appendix B: Database Schema Checklist

**Current Tables (14):**
- [x] users
- [x] partners
- [x] properties
- [x] room_types
- [x] rooms
- [x] agents
- [x] bookings
- [x] payments
- [x] reviews
- [x] documents
- [x] tickets
- [x] images
- [x] settlements
- [x] settlement_audits

**New Tables Needed (15):**
- [ ] amenities
- [ ] property_amenities
- [ ] room_type_amenities
- [ ] media
- [ ] meal_plans
- [ ] room_type_meal_plans
- [ ] room_blocks
- [ ] approval_requests
- [ ] partner_invoices
- [ ] notifications
- [ ] guests
- [ ] rate_plans
- [ ] agent_commissions
- [ ] partner_markups
- [ ] activity_logs

**Total Tables (Post-Rebuild):** 29 tables

### Appendix C: API Endpoints Checklist

**Authentication (5 endpoints):**
- [x] POST /api/auth/register
- [x] POST /api/auth/login
- [x] POST /api/auth/refresh
- [x] POST /api/auth/logout
- [ ] POST /api/auth/forgot-password
- [ ] POST /api/auth/reset-password

**Partners (10 endpoints):**
- [x] GET /api/partners (admin only)
- [x] POST /api/partners (admin only)
- [ ] GET /api/partners/:id
- [ ] PUT /api/partners/:id
- [ ] POST /api/partners/:id/documents (upload KYC)
- [ ] GET /api/partners/:id/documents
- [ ] POST /api/partners/:id/approve (admin only)
- [ ] POST /api/partners/:id/reject (admin only)
- [x] GET /api/partners/:id/settlements
- [ ] GET /api/partners/:id/invoices

**Properties (12 endpoints):**
- [x] GET /api/properties
- [x] POST /api/properties
- [ ] GET /api/properties/:id
- [ ] PUT /api/properties/:id
- [ ] DELETE /api/properties/:id
- [ ] POST /api/properties/:id/publish (admin)
- [ ] POST /api/properties/:id/unpublish (admin)
- [ ] POST /api/properties/:id/media (upload images/videos)
- [ ] GET /api/properties/:id/media
- [ ] DELETE /api/properties/:id/media/:mediaId
- [ ] PUT /api/properties/:id/amenities
- [ ] GET /api/properties/:id/availability

...and 50+ more endpoints needed.

### Appendix D: UI Component Checklist

**shadcn/ui Components to Install:**
- [ ] Button
- [ ] Input
- [ ] Select
- [ ] Checkbox
- [ ] Radio Group
- [ ] Switch
- [ ] Textarea
- [ ] Form (with react-hook-form integration)
- [ ] Card
- [ ] Dialog (Modal)
- [ ] Alert Dialog
- [ ] Dropdown Menu
- [ ] Popover
- [ ] Tooltip
- [ ] Toast
- [ ] Table
- [ ] Tabs
- [ ] Accordion
- [ ] Calendar
- [ ] Date Picker
- [ ] Badge
- [ ] Avatar
- [ ] Progress
- [ ] Skeleton
- [ ] Separator

**Custom Components to Build:**
- [ ] FileUpload (drag-and-drop)
- [ ] ImageGallery (with lightbox)
- [ ] AvailabilityCalendar
- [ ] PriceCalendar
- [ ] RoomStatusGrid
- [ ] BookingTimeline
- [ ] AnalyticsChart
- [ ] DashboardWidget
- [ ] StepWizard (for onboarding)
- [ ] DataTable (with sorting, filtering, pagination)

---

**END OF DOCUMENT**
