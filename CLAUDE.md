# FleetCare Connect

B2B SaaS-platform voor aftersales en onderhoud van Light Electric Vehicle (LEV) vloten. Koppelt vloteigenaren aan servicepartners via intelligent matching.

## Tech Stack

- **Monorepo**: Turborepo met shared packages
- **Web**: Next.js 15 (App Router) + Tailwind CSS v4
- **Mobile**: Expo (React Native) + Expo Router + NativeWind
- **Cross-platform bridge**: Solito (gedeelde navigatie/hooks)
- **Backend**: Supabase (PostgreSQL, Auth, Realtime, Storage)
- **ORM**: Prisma (schema in `packages/db/`)
- **Payments**: Mollie (alleen abonnementen in MVP)
- **Maps**: Mapbox
- **Email**: Resend
- **Monitoring**: Sentry
- **Push**: Firebase Cloud Messaging
- **Language**: TypeScript (strict mode), geen `any`

## Monorepo Structuur

```
fleetcare-connect/
├── apps/
│   ├── web/                  # Next.js 15 — App Router pages
│   └── mobile/               # Expo — Expo Router screens
├── packages/
│   ├── ui/                   # Gedeelde UI-componenten (web + native)
│   ├── shared/               # Hooks, types, utils, constants, supabase client
│   ├── db/                   # Prisma schema, migrations, seed
│   └── config/               # Tailwind config, tsconfig base
├── turbo.json
└── CLAUDE.md
```

**Kernregel**: 95% code in `packages/`. Apps bevatten alleen routing en platform-specifieke config.

## Commands

```bash
# Development
turbo dev                     # Start web + mobile
turbo dev --filter=web        # Alleen webapp
turbo dev --filter=mobile     # Alleen mobiele app

# Validatie (ALTIJD draaien na wijzigingen)
turbo typecheck               # TypeScript strict check
turbo lint                    # ESLint + Prettier
turbo test                    # Unit tests (Vitest)
turbo build                   # Production build

# Database
npx prisma migrate dev        # Migratie aanmaken
npx prisma generate           # Types genereren
npx prisma db seed            # Seed data laden

# Mobile
npx expo start                # Dev server
eas build --platform ios      # iOS build
eas build --platform android  # Android build
```

## Architectuur Beslissingen

- **Twee data-domeinen**: `identity` (persoonsgegevens, strikt RBAC) en `operations` (geanonimiseerd, AI-toegankelijk). Houd deze scheiding ALTIJD intact.
- **Row Level Security**: Elke tabel heeft RLS policies voor org-isolatie. Vergeet NOOIT RLS bij nieuwe tabellen.
- **Matching-algoritme**: Twee-laags (harde filters → gewogen scoring). Logica in `packages/shared/`.
- **MVP facturatie**: Betalingen lopen NIET via het platform (PSD2-vermijding). Alleen abonnementsfacturatie via Mollie.
- **Real-time**: Supabase Realtime voor ticket-updates en chat. Client logic in `packages/shared/supabase/`.
- **Vier gebruikersrollen**: `fleetowner`, `operator`, `servicepartner`, `admin` — RBAC op elke endpoint.

## Code Conventies

- ES Modules (import/export), nooit CommonJS
- Named exports, geen default exports (behalve Next.js pages/layouts)
- Functionele componenten met hooks
- Gedeelde componenten in `packages/ui/`, NOOIT in een app-folder
- Business logic in custom hooks (`packages/shared/hooks/`)
- Supabase queries in `packages/shared/supabase/`, NOOIT direct in componenten
- Cross-platform navigatie via Solito hooks (`useRouter`, `useLink`, `useParams`)
- i18n: Nederlands (primair) en Engels via vertaalbestanden

## Prohibities

- GEEN `any` in TypeScript — gebruik `unknown` + type guards
- GEEN directe Supabase calls in componenten — altijd via shared hooks/queries
- GEEN platform-specifieke code in `packages/` — dat hoort in `apps/`
- GEEN nieuwe tabel zonder RLS policy
- GEEN identity-data in het operations-domein
- GEEN `.env` files committen
- GEEN `console.log` in productie — gebruik Sentry
- GEEN inline styles — gebruik Tailwind/NativeWind classes

## Ticket Systeem

- Status flow: `new` → `matched` → `accepted` → `in_progress` → `completed` → `invoiced`
- Prioriteiten: `critical`, `high`, `normal`, `low`
- Ticket ID format: `FCC-YYYYMMDD-XXXX`
- SLA timers gekoppeld aan prioriteit

## Testing

- Unit tests: Vitest + React Testing Library
- E2E: Playwright (web), Detox (mobile)
- Minimum 80% coverage op nieuwe code
- Test files naast bronbestanden: `Component.test.tsx`

## PRD Referentie

Voor uitgebreide functionele specificaties, user stories en procesflows: zie `docs/FleetCare_Connect_PRD.md`
