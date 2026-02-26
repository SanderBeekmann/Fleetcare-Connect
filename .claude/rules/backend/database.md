---
paths:
  - "packages/db/**"
  - "packages/shared/supabase/**"
  - "supabase/**"
---

# Database & Supabase Rules

- Schema wijzigingen ALTIJD via Prisma migrations, nooit handmatig
- Elke nieuwe tabel MOET een RLS policy hebben voor org-isolatie
- Identity-domein tabellen: `users`, `org_members`, `profiles` — strikt RBAC, geen AI-toegang
- Operations-domein: `vehicles`, `tickets`, `matches`, `service_logs` — geanonimiseerd, AI-ready
- Foreign keys altijd met `ON DELETE CASCADE` of `ON DELETE SET NULL` (bewust kiezen)
- Timestamps: `created_at` en `updated_at` op elke tabel (auto via trigger)
- Soft deletes via `deleted_at` kolom waar relevant
- Supabase Realtime subscriptions: altijd cleanup in useEffect return
- Gebruik `supabase.rpc()` voor complexe queries, niet raw SQL in de client
