---
paths:
  - "apps/web/app/api/**"
---

# API Route Rules

- Alle endpoints: input validatie met Zod schemas
- RBAC check op elke route: verifieer gebruikersrol via Supabase Auth
- Standaard error format: `{ error: string, code: string, details?: unknown }`
- Rate limiting op alle publieke endpoints
- Audit logging voor data-mutaties (wie, wat, wanneer)
- Gebruik Next.js Route Handlers (app/api/), geen Pages API
- Response types altijd gedefinieerd in `packages/shared/types/`
