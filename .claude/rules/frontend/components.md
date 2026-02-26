---
paths:
  - "packages/ui/**/*.tsx"
  - "apps/web/**/*.tsx"
  - "apps/mobile/**/*.tsx"
---

# Frontend Component Rules

- Componenten in `packages/ui/` moeten werken op BEIDE web en native
- Gebruik NativeWind classes (Tailwind syntax) voor styling
- Platform-specifieke rendering via `Platform.select()` of `Platform.OS` check
- Props altijd typed met interface, niet inline
- Gebruik `forwardRef` bij componenten die refs accepteren
- Responsive breakpoints: 375px (mobile), 768px (tablet), 1024px (desktop), 1440px (wide)
- WCAG 2.1 AA: altijd `accessibilityLabel` (native) en `aria-label` (web)
- Operator-modus componenten: grote knoppen, minimale navigatie, max 3 stappen
