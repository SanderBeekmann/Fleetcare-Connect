---
paths:
  - "**/*.test.ts"
  - "**/*.test.tsx"
  - "**/*.spec.ts"
  - "**/*.spec.tsx"
  - "e2e/**"
---

# Testing Rules

- Unit tests: Vitest + React Testing Library
- Test files naast bronbestanden: `Component.test.tsx`
- Gebruik `describe` > `it` structuur met Nederlandse of Engelse beschrijvingen
- Mock Supabase client via `vi.mock`, nooit echte DB calls in unit tests
- Test ALTIJD de vier gebruikersrollen: fleetowner, operator, servicepartner, admin
- Ticket status flow testen: elke transitie moet gevalideerd worden
- E2E tests: operator ticket-flow moet < 2 minuten doorlooptijd valideren
- Coverage minimum: 80% op nieuwe code
