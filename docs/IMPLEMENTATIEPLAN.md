# FleetCare Connect — Implementatieplan MVP

> **Laatst bijgewerkt**: 2026-02-26
> **Status**: Sprint 0 — Afgerond ✓ | Sprint 1 — Niet gestart
> **Bronnen**: [CLAUDE.md](../CLAUDE.md) | [PRD](./FleetCare_Connect_PRD.md) | [.claude/rules/](../.claude/rules/)

## Hoe dit plan te gebruiken

- Elke taak heeft een checkbox `[ ]` → wordt `[x]` wanneer afgerond
- Bij het starten van een sprint: lees dit bestand, zoek de eerste onafgeronde `[ ]` taak
- Na afronding van een taak: update de checkbox naar `[x]` en de datum
- De **Voortgang** sectie bovenaan geeft een snel overzicht per sprint

---

## Voortgang

| Sprint | Onderwerp | Status | Taken |
|--------|-----------|--------|-------|
| 0 | Development Infrastructure | `afgerond` | 20/20 |
| 1 | Foundation — Auth, DB & Voertuigen | `niet gestart` | 0/35 |
| 2 | Ticketing & Matching | `niet gestart` | 0/30 |
| 3 | Communicatie & Operator-modus | `niet gestart` | 0/28 |
| 4 | Facturatie & Betalingen | `niet gestart` | 0/18 |
| 5 | Rapportages, Analytics & Admin | `niet gestart` | 0/20 |
| 6 | Polish, Security & Launch | `niet gestart` | 0/18 |

---

## Sprint 0: Development Infrastructure

**Doel**: Ontwikkelomgeving compleet maken zodat elke volgende sprint kan bouwen, testen en deployen.

### 0.1 ESLint + Prettier

- [x] Maak `packages/config/eslint-config.mjs` — Shared ESLint 9 flat config (TypeScript strict, no-any, no-console, React/RN plugins, import ordering ESM)
- [x] Maak `.prettierrc` in project root — (singleQuote, trailingComma, semi)
- [x] Voeg `lint` script toe aan elke package.json
- [x] Installeer devdeps: `eslint@9`, `prettier`, `eslint-config-prettier`, `typescript-eslint`, `eslint-plugin-import-x`, `eslint-plugin-react`, `eslint-plugin-react-hooks`

### 0.2 Vitest + Testing Library

- [x] Maak `packages/config/vitest.config.ts` — Shared Vitest config
- [x] Maak `packages/shared/vitest.config.ts` — extends shared
- [x] Maak `packages/ui/vitest.config.ts` — extends shared, jsdom environment
- [x] Installeer devdeps: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`
- [x] Voeg `test` script toe aan relevante package.json bestanden

### 0.3 Supabase Local Development

- [x] Maak `supabase/config.toml` — Supabase local config
- [x] Maak `supabase/seed.sql` — Initial seed data (leeg placeholder)

### 0.4 i18n Infrastructure

- [x] Maak `packages/shared/i18n/index.ts` — i18n configuratie (i18next)
- [x] Maak `packages/shared/i18n/locales/nl.json` — Nederlandse vertalingen (skeleton keys)
- [x] Maak `packages/shared/i18n/locales/en.json` — Engelse vertalingen (skeleton keys)
- [x] Maak `packages/shared/hooks/useTranslation.ts` — Vertaalhook
- [x] Installeer dep: `i18next`, `react-i18next`

### 0.5 Sentry Setup (skeleton)

- [x] Maak `packages/shared/monitoring/sentry.ts` — Sentry init helper
- [x] Maak `apps/web/app/error.tsx` — Error boundary met Sentry
- [x] Installeer dep: `@sentry/nextjs`

### 0.6 GitHub Actions CI

- [x] Maak `.github/workflows/ci.yml` — CI pipeline (typecheck, lint, test, build op Node 20)

### Verificatie Sprint 0

- [x] `turbo lint` draait zonder errors
- [x] `turbo typecheck` slaagt
- [x] `turbo test` draait (0 tests, framework werkt)
- [x] `turbo build` produceert werkende builds

---

## Sprint 1: Foundation — Auth, Database & Voertuigbeheer

**Doel**: Gebruikers kunnen inloggen, organisaties aanmaken en voertuigen registreren.

### 1.1 Database Schema (Prisma)

Bestand: `packages/db/prisma/schema.prisma`

- [ ] Enum `UserRole` — fleetowner, operator, servicepartner, admin
- [ ] Enum `OrgType` — fleet, service_partner, admin
- [ ] Enum `VehicleType` — cargobike, lev_scooter, utility_vehicle
- [ ] Enum `VehicleStatus` — operational, in_repair, out_of_service
- [ ] Model `Organization` uitbreiden — type, kvk_number, address, billing_email, subscription_plan, phone, logo_url, deleted_at
- [ ] Model `User` — id, email, name, phone, avatar_url, role, language_pref, two_fa_enabled, org relatie, timestamps
- [ ] Model `OrgMember` — user_id, org_id, role, invited_by, accepted_at, timestamps
- [ ] Model `Vehicle` — org_id, brand, model, vehicle_type, year, serial_number, license_plate, motor_type, battery_type, battery_capacity_wh, soh_percentage, soh_updated_at, km_stand, km_updated_at, warranty_expiry, status, qr_code, timestamps, deleted_at
- [ ] Model `VehicleEvent` — vehicle_id, event_type, data (Json), recorded_at, source
- [ ] `npx prisma migrate dev` uitvoeren
- [ ] `npx prisma generate` uitvoeren

### 1.2 Supabase Auth + RBAC

- [ ] Maak `packages/shared/supabase/client.ts` — createBrowserClient() + createServerClient()
- [ ] Maak `packages/shared/supabase/auth.ts` — signUp, signIn, signOut, getSession, getUser, resetPassword
- [ ] Maak `packages/shared/hooks/useAuth.ts` — Auth state hook met onAuthStateChange, user + role + org context
- [ ] Maak `packages/shared/types/auth.ts` — AuthUser, AuthSession, SignUpPayload, SignInPayload
- [ ] Installeer deps: `@supabase/supabase-js`, `@supabase/ssr`

### 1.3 RLS Policies

- [ ] Maak `supabase/migrations/001_rls_policies.sql` — Org-isolatie op organizations, users, vehicles, vehicle_events
- [ ] Admin-rol policy: admin ziet alles

### 1.4 Auth Pages (Web)

- [ ] Maak `apps/web/app/(auth)/layout.tsx` — Auth layout (geen sidebar)
- [ ] Maak `apps/web/app/(auth)/login/page.tsx` — Login pagina
- [ ] Maak `apps/web/app/(auth)/register/page.tsx` — Registratie pagina
- [ ] Maak `apps/web/app/(auth)/forgot-password/page.tsx` — Wachtwoord vergeten
- [ ] Maak `apps/web/app/(auth)/verify/page.tsx` — Email verificatie
- [ ] Maak `apps/web/app/(dashboard)/layout.tsx` — Dashboard layout met sidebar + header
- [ ] Maak `apps/web/middleware.ts` — Auth middleware (redirect unauth → login)

### 1.5 Auth Screens (Mobile)

- [ ] Maak `apps/mobile/app/(auth)/_layout.tsx` — Auth stack layout
- [ ] Maak `apps/mobile/app/(auth)/login.tsx` — Login screen
- [ ] Maak `apps/mobile/app/(auth)/register.tsx` — Register screen
- [ ] Maak `apps/mobile/app/(tabs)/_layout.tsx` — Tab navigatie voor ingelogde users

### 1.6 Shared UI Componenten

Locatie: `packages/ui/src/` — Elke component: typed props interface, NativeWind styling, WCAG 2.1 AA, werkt op web + native.

- [ ] `Button.tsx` — Primary, secondary, danger, ghost variants
- [ ] `Input.tsx` — Text input met label, error state
- [ ] `Card.tsx` — Container card met shadow
- [ ] `Badge.tsx` — Status badges (ticket status, priority)
- [ ] `Avatar.tsx` — User avatar
- [ ] `Modal.tsx` — Cross-platform modal
- [ ] `LoadingSpinner.tsx` — Loading indicator
- [ ] `EmptyState.tsx` — Lege lijst placeholder
- [ ] `index.ts` bijwerken — Alle exports

### 1.7 Voertuigbeheer

- [ ] Maak `packages/shared/supabase/vehicles.ts` — getVehicles, getVehicle, createVehicle, updateVehicle, deleteVehicle
- [ ] Maak `packages/shared/hooks/useVehicles.ts` — CRUD hook met caching/refetch
- [ ] Maak `packages/shared/types/vehicle.ts` — Vehicle, VehicleFormData, VehicleStatus, VehicleType
- [ ] Maak `packages/shared/utils/validators.ts` — Zod schemas voor vehicle, user, org validatie
- [ ] Maak `apps/web/app/(dashboard)/vehicles/page.tsx` — Vlootoverzicht
- [ ] Maak `apps/web/app/(dashboard)/vehicles/[id]/page.tsx` — Voertuigdetail
- [ ] Maak `apps/web/app/(dashboard)/vehicles/new/page.tsx` — Voertuig toevoegen
- [ ] Maak `apps/web/app/api/vehicles/route.ts` — GET (list), POST (create) met Zod + RBAC
- [ ] Maak `apps/web/app/api/vehicles/[id]/route.ts` — GET, PATCH, DELETE met Zod + RBAC

### 1.8 Onboarding Wizard

- [ ] Maak `packages/ui/src/OnboardingWizard.tsx` — Multi-step wizard component
- [ ] Maak `packages/shared/hooks/useOnboarding.ts` — Onboarding state

### Verificatie Sprint 1

- [ ] User kan registreren, inloggen en uitloggen (web + mobile)
- [ ] RBAC: fleetowner ziet alleen eigen org data
- [ ] Voertuig CRUD werkt op web
- [ ] RLS policies gevalideerd: org-isolatie werkt
- [ ] `turbo typecheck && turbo lint && turbo test` slaagt
- [ ] Unit tests geschreven voor auth hooks, vehicle hooks, UI components (≥80% coverage)

---

## Sprint 2: Ticketing & Matching-algoritme

**Doel**: Operators kunnen tickets aanmaken. Servicepartners worden automatisch gematcht.

### 2.1 Database Uitbreiding

Toevoegen aan `packages/db/prisma/schema.prisma`:

- [ ] Enum `TicketCategory` — mechanical, electrical, frame, tires, battery, other
- [ ] Enum `TicketStatus` — new, matched, accepted, in_progress, completed, invoiced
- [ ] Enum `TicketPriority` — critical, high, normal, low
- [ ] Enum `MatchStatus` — pending, accepted, rejected, expired
- [ ] Enum `CapabilityType` — mechanical, electrical, frame, tires, battery, general
- [ ] Model `Ticket` — display_id (FCC-YYYYMMDD-XXXX), vehicle_id, org_id, created_by, category, subcategory, description, priority, status, diagnosis, parts_used, repair_notes, cost_estimate, actual_cost, duration_hours, sla_deadline, sla_breached, location_lat, location_lng, timestamps, deleted_at
- [ ] Model `TicketMedia` — ticket_id, file_url, file_type, file_size, timestamps
- [ ] Model `Match` — ticket_id, partner_id, score, parameters (Json), status, timestamps
- [ ] Model `PartnerCapability` — partner_id, brand, models (String[]), capability_type, oem_certified, experience_level
- [ ] Model `PartnerAvailability` — partner_id, day_of_week, start_time, end_time, is_available
- [ ] Model `SlaRecord` — ticket_id, sla_type, deadline, actual_completion, breached
- [ ] `npx prisma migrate dev` uitvoeren

### 2.2 Ticket ID Generator & SLA

- [ ] Maak `packages/shared/utils/ticketId.ts` — Format FCC-YYYYMMDD-XXXX (gebruikt `TICKET_ID_PREFIX` constant)
- [ ] Maak `packages/shared/utils/sla.ts` — SLA deadline berekening per prioriteit + breach check

### 2.3 Ticketing Systeem

- [ ] Maak `packages/shared/types/ticket.ts` — Ticket, TicketFormData, TicketFilters, TicketMedia
- [ ] Maak `packages/shared/supabase/tickets.ts` — createTicket, getTickets, getTicket, updateTicketStatus, getTicketsByVehicle
- [ ] Maak `packages/shared/hooks/useTickets.ts` — Ticket CRUD + filters + realtime status
- [ ] Maak `packages/shared/hooks/useTicketStatus.ts` — Realtime subscription op ticket status (Supabase Realtime)

### 2.4 File Upload

- [ ] Maak `packages/shared/supabase/storage.ts` — uploadTicketMedia, getTicketMediaUrls (max 3 bestanden, 30MB)

### 2.5 Matching-algoritme

Locatie: `packages/shared/matching/`

- [ ] Maak `packages/shared/matching/types.ts` — MatchResult, MatchParameters, ScoringWeights
- [ ] Maak `packages/shared/matching/filters.ts` — Laag 1: Harde filters (merk/model, capability, OEM-garantie, beschikbaarheid, geo radius via Mapbox)
- [ ] Maak `packages/shared/matching/scoring.ts` — Laag 2: Gewogen scoring (specialisatie 25%, afstand 20%, beschikbaarheid 20%, historie 15%, SLA 10%, kosten+rating 10%)
- [ ] Maak `packages/shared/matching/index.ts` — findBestMatch(ticket) → top-3 resultaten

### 2.6 Servicepartner Profiel

- [ ] Maak `packages/shared/supabase/partners.ts` — getPartnerProfile, updatePartnerProfile, updateCapabilities, updateAvailability
- [ ] Maak `packages/shared/hooks/usePartnerProfile.ts`

### 2.7 Web Pagina's

- [ ] Maak `apps/web/app/(dashboard)/tickets/page.tsx` — Ticket overzicht (filters, zoeken)
- [ ] Maak `apps/web/app/(dashboard)/tickets/new/page.tsx` — Ticket aanmaken
- [ ] Maak `apps/web/app/(dashboard)/tickets/[id]/page.tsx` — Ticket detail + status timeline
- [ ] Maak `apps/web/app/(dashboard)/partner/page.tsx` — Servicepartner dashboard
- [ ] Maak `apps/web/app/(dashboard)/partner/profile/page.tsx` — Partner profiel bewerken
- [ ] Maak `apps/web/app/(dashboard)/partner/availability/page.tsx` — Beschikbaarheid

### 2.8 UI Componenten

Locatie: `packages/ui/src/`

- [ ] `TicketCard.tsx` — Ticket preview card met status badge
- [ ] `TicketForm.tsx` — Ticket aanmaakformulier
- [ ] `StatusTimeline.tsx` — Visuele ticket status flow
- [ ] `PriorityBadge.tsx` — Priority indicator
- [ ] `SlaCountdown.tsx` — SLA timer component
- [ ] `FileUpload.tsx` — Foto/video upload (cross-platform)
- [ ] `MatchCard.tsx` — Match resultaat card

### 2.9 API Routes

- [ ] Maak `apps/web/app/api/tickets/route.ts` — GET, POST
- [ ] Maak `apps/web/app/api/tickets/[id]/route.ts` — GET, PATCH
- [ ] Maak `apps/web/app/api/tickets/[id]/media/route.ts` — POST (upload)
- [ ] Maak `apps/web/app/api/tickets/[id]/match/route.ts` — POST (trigger matching)
- [ ] Maak `apps/web/app/api/partners/route.ts` — GET (list)
- [ ] Maak `apps/web/app/api/partners/[id]/route.ts` — GET, PATCH

### Verificatie Sprint 2

- [ ] Ticket aanmaken met foto upload werkt
- [ ] Matching-algoritme retourneert top-3 binnen < 10 seconden
- [ ] Ticket status: new → matched werkt automatisch na matching
- [ ] SLA deadlines correct berekend per prioriteit
- [ ] Partner kan capabilities en beschikbaarheid instellen
- [ ] Unit tests: matching (filters + scoring), ticket CRUD (≥80% coverage)
- [ ] `turbo typecheck && turbo lint && turbo test` slaagt

---

## Sprint 3: Communicatie & Operator-modus

**Doel**: Real-time chat, notificaties, en een vereenvoudigde operator interface.

### 3.1 Database Uitbreiding

- [ ] Enum `NotificationType` — ticket_created, ticket_matched, ticket_accepted, status_change, sla_warning, sla_breach, new_message, invoice_ready
- [ ] Enum `NotificationChannel` — push, email, in_app, sms
- [ ] Model `Message` — ticket_id, sender_id, content, attachments (Json[]), read_at, timestamps
- [ ] Model `Notification` — user_id, type, title, body, data (Json), read_at, channel, timestamps
- [ ] `npx prisma migrate dev` uitvoeren

### 3.2 Real-time Chat

- [ ] Maak `packages/shared/supabase/messages.ts` — sendMessage, getMessages, markAsRead
- [ ] Maak `packages/shared/hooks/useTicketChat.ts` — Realtime subscription, optimistic updates, cleanup in useEffect return
- [ ] Maak `packages/ui/src/Chat/ChatWindow.tsx` — Volledig chatvenster
- [ ] Maak `packages/ui/src/Chat/ChatBubble.tsx` — Bericht bubble
- [ ] Maak `packages/ui/src/Chat/ChatInput.tsx` — Input met bestandsupload
- [ ] Maak `packages/ui/src/Chat/ChatAttachment.tsx` — Bestandsweergave

### 3.3 Notificatie Engine

- [ ] Maak `packages/shared/notifications/types.ts` — NotificationEvent per PRD event-tabel
- [ ] Maak `packages/shared/notifications/handler.ts` — Event → notificatie mapping
- [ ] Maak `supabase/functions/notify/index.ts` — Edge Function: push (Expo/FCM) + email (Resend)
- [ ] Maak `packages/shared/hooks/useNotifications.ts` — In-app notificaties + realtime subscription
- [ ] Maak `apps/web/app/(dashboard)/notifications/page.tsx` — Notificatie centrum

### 3.4 Email Templates

- [ ] Maak `packages/shared/email/templates/ticket-created.tsx` — React Email template
- [ ] Maak `packages/shared/email/templates/ticket-matched.tsx`
- [ ] Maak `packages/shared/email/templates/status-change.tsx`
- [ ] Maak `packages/shared/email/templates/sla-warning.tsx`
- [ ] Maak `packages/shared/email/send.ts` — Resend API wrapper
- [ ] Installeer deps: `resend`, `@react-email/components`

### 3.5 Operator-modus (Mobile-first)

- [ ] Maak `apps/mobile/app/(tabs)/index.tsx` — Home: "Meld een Issue" grote knop + mijn tickets
- [ ] Maak `apps/mobile/app/(tabs)/report/index.tsx` — Stap 1: Voertuig selecteren (QR scan of lijst)
- [ ] Maak `apps/mobile/app/(tabs)/report/category.tsx` — Stap 2: Categorie + beschrijving + foto's
- [ ] Maak `apps/mobile/app/(tabs)/report/confirm.tsx` — Stap 3: Bevestigen en versturen
- [ ] Maak `apps/mobile/app/(tabs)/tickets/index.tsx` — Eigen gemelde tickets
- [ ] Maak `apps/mobile/app/(tabs)/tickets/[id].tsx` — Ticket detail + chat
- [ ] Maak `packages/ui/src/QrScanner.tsx` — QR scanner (expo-camera native, HTML web)
- [ ] Maak `packages/ui/src/LargeButton.tsx` — Grote touch-target knoppen
- [ ] Maak `packages/ui/src/StepIndicator.tsx` — Wizard stappen indicator

### 3.6 Servicepartner Ticket Acceptatie

- [ ] Maak `apps/web/app/(dashboard)/partner/tickets/[id]/page.tsx` — Detail + accepteren/weigeren + status updates
- [ ] Implementeer automatische hermatching bij weigering (3 weigeringen → handmatig + admin notificatie)

### 3.7 Dashboard per Rol

- [ ] Maak `apps/web/app/(dashboard)/page.tsx` — Rol-specifiek dashboard (fleetowner/servicepartner/admin)
- [ ] Maak `packages/shared/hooks/useDashboard.ts` — Dashboard data per rol

### Verificatie Sprint 3

- [ ] Chat berichten verschijnen real-time bij beide partijen
- [ ] Operator kan ticket melden in ≤ 3 stappen (< 2 min)
- [ ] QR-code scan selecteert correct voertuig
- [ ] Push notificaties bij ticket status changes
- [ ] Email verzonden bij SLA-waarschuwing
- [ ] Servicepartner kan accepteren/weigeren, hermatching werkt
- [ ] Unit tests: chat hook, notification handler, operator flow (≥80% coverage)
- [ ] `turbo typecheck && turbo lint && turbo test` slaagt

---

## Sprint 4: Facturatie & Betalingen

**Doel**: Abonnementsbeheer via Mollie. Kostenregistratie per service-ticket.

### 4.1 Database Uitbreiding

- [ ] Enum `SubscriptionPlan` — standard, smart, enterprise
- [ ] Enum `SubscriptionStatus` — active, paused, cancelled, past_due
- [ ] Enum `InvoiceStatus` — draft, pending, paid, overdue, cancelled
- [ ] Model `Subscription` — org_id, plan, status, mollie_subscription_id, mollie_customer_id, period_start, period_end, timestamps
- [ ] Model `Invoice` — org_id, subscription_id, amount, currency, status, mollie_payment_id, billing_details (Json), pdf_url, timestamps
- [ ] Model `Review` — ticket_id, org_id, partner_org_id, rating (1-5), comment, comment_anonymized, exclude_partner, timestamps
- [ ] `npx prisma migrate dev` uitvoeren

### 4.2 Mollie Integratie

- [ ] Maak `packages/shared/payments/client.ts` — Mollie client init
- [ ] Maak `packages/shared/payments/subscriptions.ts` — createSubscription, cancelSubscription, getSubscription
- [ ] Maak `packages/shared/payments/payments.ts` — createPayment, getPaymentStatus
- [ ] Maak `apps/web/app/api/webhooks/mollie/route.ts` — Mollie webhook handler
- [ ] Maak `apps/web/app/api/subscriptions/route.ts` — Subscription management
- [ ] Installeer dep: `@mollie/api-client`

### 4.3 MVP Facturatie Flow

> **Let op**: Servicepartner stuurt zelf factuur (PSD2-vermijding). Platform registreert alleen kosten.

- [ ] Maak `packages/shared/supabase/invoices.ts` — Kostenspecificatie genereren, kosten opslaan in operations-domein
- [ ] Maak `packages/shared/hooks/useInvoices.ts`

### 4.4 Reviews & Ratings

- [ ] Maak `packages/shared/supabase/reviews.ts` — createReview, getPartnerRating
- [ ] Maak `packages/shared/hooks/useReviews.ts`
- [ ] Maak `packages/ui/src/StarRating.tsx` — Sterren rating component
- [ ] Maak `packages/ui/src/ReviewForm.tsx` — Review formulier na ticket completion

### 4.5 Web Pagina's

- [ ] Maak `apps/web/app/(dashboard)/billing/page.tsx` — Abonnement overzicht
- [ ] Maak `apps/web/app/(dashboard)/billing/plans/page.tsx` — Plan selectie
- [ ] Maak `apps/web/app/(dashboard)/billing/invoices/page.tsx` — Factuurhistorie
- [ ] Maak `apps/web/app/(dashboard)/partner/revenue/page.tsx` — Partner omzetoverzicht

### Verificatie Sprint 4

- [ ] Mollie sandbox: abonnement aanmaken werkt
- [ ] Webhook verwerkt betalingsstatus correct
- [ ] Servicepartner kan kosten invoeren bij ticket afronding
- [ ] Review systeem werkt na ticket completion
- [ ] `turbo typecheck && turbo lint && turbo test` slaagt

---

## Sprint 5: Rapportages, Analytics & Admin

**Doel**: Data-inzichten voor fleet managers. Admin panel voor platformbeheer.

### 5.1 Rapportages

- [ ] Maak `packages/shared/supabase/analytics.ts` — getFleetHealth, getCostReport, getPartnerPerformance, getSlaCompliance
- [ ] Maak `packages/shared/hooks/useAnalytics.ts`
- [ ] Maak `packages/ui/src/StatCard.tsx` — KPI kaart
- [ ] Maak `packages/ui/src/Chart.tsx` — Grafiek wrapper (recharts)
- [ ] Maak `packages/ui/src/DataTable.tsx` — Sorteerbare data tabel met paginatie
- [ ] Maak `packages/ui/src/ExportButton.tsx` — CSV/PDF export
- [ ] Maak `apps/web/app/(dashboard)/reports/page.tsx` — Fleet health dashboard
- [ ] Maak `apps/web/app/(dashboard)/reports/costs/page.tsx` — Kostenrapportages
- [ ] Maak `apps/web/app/(dashboard)/reports/sla/page.tsx` — SLA compliance
- [ ] Installeer dep: `recharts`

### 5.2 Admin Panel

- [ ] Maak `apps/web/app/(dashboard)/admin/page.tsx` — Admin overzicht
- [ ] Maak `apps/web/app/(dashboard)/admin/users/page.tsx` — Gebruikersbeheer
- [ ] Maak `apps/web/app/(dashboard)/admin/organizations/page.tsx` — Organisatiebeheer
- [ ] Maak `apps/web/app/(dashboard)/admin/matching/page.tsx` — Matching configuratie (gewichten)
- [ ] Maak `apps/web/app/(dashboard)/admin/sla/page.tsx` — SLA monitoring
- [ ] Maak `apps/web/app/(dashboard)/admin/audit/page.tsx` — Audit log viewer
- [ ] Maak `packages/shared/supabase/admin.ts` — getUsers, getOrganizations, getAuditLog, updateMatchingWeights, deactivatePartner

### 5.3 CSV/Excel Import & Audit

- [ ] Maak `packages/shared/utils/csvImport.ts` — Vehicle bulk import (parse + Zod validatie + error per rij)
- [ ] Maak `apps/web/app/(dashboard)/vehicles/import/page.tsx` — Bulk import pagina
- [ ] Maak `supabase/migrations/xxx_audit_triggers.sql` — Database triggers + audit_log tabel

### Verificatie Sprint 5

- [ ] Fleet health dashboard toont correcte metrics
- [ ] CSV export werkt voor alle rapportages
- [ ] Admin kan gebruikers beheren en matching gewichten aanpassen
- [ ] Audit log registreert alle data-mutaties
- [ ] `turbo typecheck && turbo lint && turbo test` slaagt

---

## Sprint 6: Polish, Security & Launch Prep

**Doel**: Performance, security hardening, E2E tests, en deploy-readiness.

### 6.1 Security Hardening

- [ ] Rate limiting via middleware (`apps/web/middleware.ts`)
- [ ] Input sanitization audit op alle Zod schemas
- [ ] CORS configuratie
- [ ] CSP headers in `next.config.mjs`
- [ ] Certificate pinning setup (mobile)

### 6.2 Performance Optimalisatie

- [ ] Next.js: ISR/SSG waar mogelijk, image optimization
- [ ] Bundle analyse en code splitting
- [ ] Supabase query optimalisatie (indexen op veelgebruikte kolommen)
- [ ] Lazy loading voor charts, maps

### 6.3 E2E Tests

- [ ] Maak `e2e/web/auth.spec.ts` — Auth flow (register, login, logout)
- [ ] Maak `e2e/web/tickets.spec.ts` — Ticket lifecycle (create → match → accept → complete)
- [ ] Maak `e2e/web/vehicles.spec.ts` — Vehicle CRUD
- [ ] Maak `e2e/web/chat.spec.ts` — Chat real-time
- [ ] Installeer deps: `@playwright/test`

### 6.4 Deployment Setup

- [ ] Maak `vercel.json` — Vercel config (EU region)
- [ ] Maak `apps/mobile/eas.json` — EAS Build + Submit config
- [ ] Supabase production project configureren
- [ ] Environment variables per omgeving instellen

### 6.5 Database Seed

- [ ] Maak `packages/db/seed.ts` — Demo orgs, voertuigen, tickets, gebruikers per rol

### Verificatie Sprint 6

- [ ] Lighthouse: LCP < 2.5s, CLS < 0.1
- [ ] Alle E2E tests slagen
- [ ] Security headers correct
- [ ] `turbo build` succesvol (web + mobile)
- [ ] Staging deployment werkend

---

## Referentie

### Kritieke Bestanden

| Bestand | Doel |
|---------|------|
| `packages/db/prisma/schema.prisma` | Volledig datamodel |
| `packages/shared/supabase/client.ts` | Supabase client init |
| `packages/shared/supabase/auth.ts` | Auth functies |
| `packages/shared/matching/index.ts` | Matching-algoritme entry |
| `packages/shared/hooks/useAuth.ts` | Auth hook |
| `packages/shared/hooks/useTickets.ts` | Ticket management hook |
| `packages/shared/hooks/useTicketChat.ts` | Realtime chat hook |
| `packages/shared/types/` | Alle TypeScript interfaces |
| `packages/shared/utils/validators.ts` | Zod schemas |
| `packages/ui/src/` | Alle gedeelde UI componenten |
| `apps/web/middleware.ts` | Auth + RBAC middleware |
| `apps/web/app/(dashboard)/layout.tsx` | Dashboard shell |

### Bestaande Code (hergebruiken)

| Wat | Locatie |
|-----|---------|
| UserRole, TicketStatus, TicketPriority types | `packages/shared/types/index.ts` |
| APP_NAME, TICKET_ID_PREFIX constants | `packages/shared/constants/index.ts` |
| Tailwind theme (colors, fonts) | `packages/config/tailwind-theme.ts` |
| Container component | `packages/ui/src/container.tsx` |
| Organization model (uitbreiden) | `packages/db/prisma/schema.prisma` |
| TypeScript base config | `packages/config/tsconfig.base.json` |

### Globale Verificatie (na elke sprint)

1. `turbo typecheck` — Geen TypeScript errors
2. `turbo lint` — Geen lint errors
3. `turbo test` — Alle tests slagen, ≥80% coverage op nieuwe code
4. `turbo build` — Productie build succesvol
5. Handmatige check: kernflow testen per rol
