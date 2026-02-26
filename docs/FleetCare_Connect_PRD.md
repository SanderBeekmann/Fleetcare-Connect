# FleetCare Connect — Product Requirements Document

**Aftersales & Serviceplatform voor LEV-vloten**

Versie 2.0 | Februari 2026 | Status: Concept | Classificatie: Vertrouwelijk

---

## 1. Executive Summary

FleetCare Connect is een B2B SaaS-platform dat de aftersales en het onderhoud van Light Electric Vehicles (LEV's) centraliseert. Het platform koppelt vloteigenaren en hun operators automatisch aan gekwalificeerde servicepartners via een intelligent matching-algoritme, met als doel minimale voertuig-downtime en maximale operationele inzetbaarheid.

De LEV-markt groeit snel door verduurzaming van stedelijke logistiek en mobiliteit. Tegelijkertijd ontbreekt een gestandaardiseerde aftersales-infrastructuur. FleetCare Connect vult dit gat door een end-to-end serviceplatform te bieden dat ticketing, matching, planning, communicatie en facturatie integreert in één naadloze workflow.

### 1.1 Kerngegevens

| Kenmerk | Details |
|---------|---------|
| Productnaam | FleetCare Connect (FCC) |
| Producttype | B2B SaaS-platform (web + mobiel) |
| Domein | LEV aftersales & fleet maintenance |
| Primaire focus | Elektrische cargobikes, uitbreidbaar naar alle LEV's |
| Doelmarkt | Nederland (fase 1), Benelux/Europa (fase 2+) |
| Businessmodel | Abonnementen + transactiepercentage per servicejob |
| MVP-doelstelling | Werkend platform met kernfunctionaliteit voor 50 vloten |

### 1.2 Missie, Visie & Waarden

- **Missie**: Maximale inzetbaarheid van LEV-vloten realiseren door slim, geautomatiseerd servicebeheer.
- **Visie**: Het leidende Europese aftersales-netwerk voor Light Electric Vehicles worden, met landelijke dekking in Nederland als eerste stap.
- **Waarden**: Betrouwbaarheid, transparantie, minimale downtime, data-gedreven besluitvorming.

### 1.3 Succes-KPI's

| KPI | Doelstelling (jaar 1) | Meetmethode |
|-----|----------------------|-------------|
| Aangesloten vloten | 50+ vloteigenaren | Platformregistraties |
| Actieve servicepartners | 100+ partners | Partnerportal-activiteit |
| Gemiddelde matchingtijd | < 10 seconden | Systeemmonitoring |
| Ticketafhandeltijd | < 48 uur (gemiddeld) | Ticket lifecycle tracking |
| Klanttevredenheid (NPS) | > 40 | Post-service surveys |
| Platform uptime | ≥ 99% | Infrastructure monitoring |
| Maandelijkse actieve gebruikers | 500+ | Analytics dashboard |

---

## 2. Doelgroepen & Persona's

FleetCare Connect bedient vier primaire gebruikersrollen en meerdere marktsegmenten. Elk segment heeft unieke behoeften die het platform moet adresseren.

### 2.1 Gebruikersrollen

| Rol | Beschrijving | Primaire behoeften |
|-----|-------------|-------------------|
| Fleetowner / Fleet Manager | Beheert een vloot LEV's. Verantwoordelijk voor operationele continuiteit en kostenbeheersing. | Overzicht vlootstatus, snel issues melden, kostentransparantie, rapportages |
| Operator (Chauffeur) | Dagelijkse gebruiker van het voertuig. Meldt storingen en issues in het veld. | Snelle issue-melding (< 2 min), eenvoudige interface, foto/video upload, statusupdates |
| Servicepartner | Fietsenmaker, monteur of gespecialiseerd LEV-servicepunt dat reparaties uitvoert. | Inkomende tickets, werkplanning, communicatie met klant, facturatiebeheer |
| Admin (FCC) | FleetCare Connect platformbeheerder die het ecosysteem beheert. | Gebruikersbeheer, matching-configuratie, SLA-monitoring, analytics, systeemconfiguratie |

### 2.2 Marktsegmenten

| Segment | Voorbeelden | Vlootgrootte | Prioriteit |
|---------|------------|-------------|-----------|
| Leasemaatschappijen | Athlon, Arval, ALD Automotive | 100-5.000+ LEV's | Hoog |
| Fleetowners (logistiek) | Coolblue, DHL, Picnic, PostNL | 50-1.000+ LEV's | Hoog |
| Gemeenten & Overheid | Gemeentewerkers, stadsbeheer | 20-200 LEV's | Midden |
| OEM's / Producenten | Urban Arrow, Goupil, Spijkstaal | N.v.t. (partnerrol) | Midden |
| MKB-vloten | Lokale bezorgdiensten, horeca | 5-50 LEV's | Later |

### 2.3 Persona's

**Persona 1: Mark — Fleet Manager bij logistiek bedrijf**

| Kenmerk | Details |
|---------|---------|
| Functie | Operations Manager bij middelgroot bezorgbedrijf |
| Vloot | 85 elektrische cargobikes |
| Frustraties | Ongestructureerd onderhoud, geen centraal overzicht, lange downtime bij storingen |
| Doelen | Downtime minimaliseren, voorspelbaar onderhoudsbudget, compliance waarborgen |
| Technisch niveau | Gemiddeld — gebruikt dagelijks fleet management tools |

**Persona 2: Lisa — Cargobike koerier**

| Kenmerk | Details |
|---------|---------|
| Functie | Bezorger / koerier |
| Dagelijks gebruik | 6-8 uur per dag op de cargobike |
| Frustraties | Lang wachten op reparaties, ingewikkelde meldingsprocedures |
| Doelen | Snel weer operationeel zijn, eenvoudig problemen melden |
| Technisch niveau | Basis — comfortabel met smartphone-apps |

**Persona 3: Jan — Servicepartner**

| Kenmerk | Details |
|---------|---------|
| Bedrijf | Gespecialiseerde fietsenwerkplaats met 3 monteurs |
| Specialisatie | Elektrische (cargo)bikes, accu-reparaties |
| Frustraties | Onregelmatige opdrachten, onduidelijke SLA's, late betalingen |
| Doelen | Stabiele stroom opdrachten, duidelijke specificaties, eerlijke betaling |
| Technisch niveau | Gemiddeld — gebruikt al online boekingssystemen |

---

## 3. Functionele Eisen

### 3.1 Account & Gebruikersbeheer

Het platform ondersteunt meerdere gebruikersrollen met rolgebaseerde toegangscontrole (RBAC).

**User Stories**

- Als fleet manager wil ik een bedrijfsaccount aanmaken, teamleden uitnodigen en rollen toewijzen zodat mijn hele team het platform kan gebruiken
- Als admin wil ik overzicht van alle klanten, nieuwe bedrijfsaccounts kunnen toevoegen, rollen en permissies toewijzen per gebruiker zodat gevoelige data alleen toegankelijk is voor bevoegde medewerkers en alle acties tussen bedrijven kunnen bekijken in een log om zo te kijken waar knelpunten en conflicten ontstaan en te kunnen managen bij technische problemen
- Als operator wil ik met mijn bedrijfsaccount inloggen via SSO zodat ik niet nog een wachtwoord hoef te onthouden
- Als servicepartner wil ik mijn bedrijfsprofiel aanmaken met specialisaties en werkgebied zodat ik relevante serviceaanvragen ontvang

**Functionele details**

- Registratie met e-mail of SSO (Google Workspace, Microsoft 365)
- Vier gebruikersrollen: fleetowner, operator, servicepartner, admin
- Multi-tenant architectuur: elke organisatie ziet alleen eigen data
- Profiel- en bedrijfsinstellingen per gebruiker/organisatie
- Uitnodigingssysteem met rolletoewijzing voor teamleden
- Wachtwoord-reset flow en twee-factor authenticatie (2FA)
- Abonnementstructuur: Standaard, Smart, Enterprise
- Onboarding wizard voor nieuwe gebruikers per rol

### 3.2 Voertuigbeheer

Centraal overzicht en beheer van alle LEV's binnen een vloot.

**User Stories**

- Als fleet manager wil ik al mijn voertuigen in één dashboard zien met actuele status zodat ik direct weet welke voertuigen inzetbaar zijn
- Als fleet manager wil ik voertuigen toevoegen via CSV-import of handmatig zodat ik snel mijn hele vloot kan registreren
- Als operator wil ik het voertuig selecteren dat ik gebruik zodat het systeem weet welk voertuig een issue heeft

**Functionele details**

- Voertuigregistratie: merk, model, type, bouwjaar, serienummer, kenteken
- Vlootdashboard met realtime status per voertuig (operationeel / in reparatie / uit dienst)
- Servicehistorie per voertuig: alle eerdere tickets, reparaties en onderdelen
- KM-stand tracking (handmatig of via koppeling)
- Bulk-import via CSV/Excel voor grote vloten
- Voertuigcategorisatie per type (cargobike, LEV-scooter, utility vehicle)
- Automatische issue-opbouw op basis van onderhoudsintervallen
- QR-code generatie per voertuig voor snelle identificatie door operators

### 3.3 Ticketing & Issue-registratie

Het hart van het platform: gestructureerde melding en tracking van service-issues.

**User Stories**

- Als operator wil ik in minder dan 2 minuten een issue melden met foto's zodat ik snel terug aan het werk kan
- Als fleet manager wil ik alle openstaande tickets zien met prioriteit en status zodat ik weet wat er speelt in mijn vloot
- Als servicepartner wil ik complete ticket-informatie ontvangen voordat ik een job accepteer zodat ik goed voorbereid kan beginnen

**Functionele details**

- Ticketformulier: voertuigselectie, categorie (mechanisch, elektrisch, frame, banden, accu, overig), beschrijving
- Foto- en video-upload (max 3 bestanden per ticket, max 30 MB totaal)
- Automatische ticket-ID generatie (FCC-YYYYMMDD-XXXX)
- SLA-koppeling op basis van afspraken met producent/leasemaatschappij
- Prioriteitsniveaus: Kritiek (voertuig niet inzetbaar), Hoog (veiligheidsrisico), Normaal (regulier onderhoud), Laag (cosmetisch)
- Statusflow: Nieuw → Gematcht → Geaccepteerd → In behandeling → Afgerond → Gefactureerd
- Automatische notificaties bij elke statuswijziging (push, e-mail)
- Ticket-duplicatie detectie om dubbele meldingen te voorkomen
- SLA-countdown timer zichtbaar voor alle betrokken partijen

### 3.4 Matching-algoritme

Het intelligente hart van het platform: automatische koppeling van service-issues aan de best passende servicepartner.

**Matchingparameters**

| Parameter | Gewicht | Beschrijving |
|-----------|---------|-------------|
| Afstand | 25% | Fysieke afstand tussen voertuiglocatie en servicepartner |
| Beschikbaarheid | 25% | Actuele capaciteit en eerstvolgende beschikbare slot |
| Voertuigtype-specialisatie | 20% | Ervaring/certificering met het specifieke LEV-type |
| SLA-conformiteit | 15% | Mogelijkheid om binnen de SLA-deadline te leveren |
| Kosten | 10% | Tariefniveau ten opzichte van marktgemiddelde |
| Rating | 5% | Gemiddelde klantwaardering (tiebreaker) |

**Functionele details**

- Matching binnen < 10 seconden na ticketcreatie
- Top-3 suggesties worden gepresenteerd (bij automatische modus selectie van #1)
- Fallback: handmatige selectie door fleet manager als matching geen resultaat oplevert
- Gewichten configureerbaar per abonnementsniveau en per vloteigenaar
- Machine learning component voor optimalisatie op basis van historische data (fase 2)
- Geografische radius instelbaar per servicecategorie

### 3.5 Planner & Workflows

**User Stories**

- Als servicepartner wil ik inkomende tickets accepteren of weigeren met opgaaf van reden zodat ik controle heb over mijn werkplanning
- Als fleet manager wil ik de voortgang van alle actieve services real-time volgen zodat ik mijn planning kan aanpassen

**Functionele details**

- Servicepartner kan tickets accepteren of weigeren (met reden bij weigering)
- Automatische hermatching bij weigering (volgende beste match)
- Kalenderintegratie voor servicepartners (beschikbaarheid sync)
- Geschatte doorlooptijd per reparatietype
- Real-time statusupdates door servicepartner (ontvangen, diagnose, onderdelen besteld, in reparatie, gereed)
- Push-notificaties bij elke statuswijziging
- Pick-up & delivery module (should-have, latere fase)
- Herinneringen bij langdurig openstaande tickets

### 3.6 Chat & Communicatie

**Functionele details**

- In-app chat per ticket tussen klant, servicepartner en FCC-support
- Bestandsuitwisseling in chat (foto's, documenten, max 20MB per bestand)
- Chat-notificaties (push + e-mail digest)
- Chathistorie gekoppeld aan ticket voor volledig audittrail
- Vertaalfunctionaliteit NL/EN (should-have)
- Templates voor veelvoorkomende berichten (bijv. diagnoseresultaat, kostenindicatie)
- AVG-compliant: dataverwerking en opslag volgens privacy wetgeving

### 3.7 Facturatie & Betalingen

**Functionele details**

- Abonnementsfacturatie: maandelijks/jaarlijks via automatische incasso
- Servicefee per afgeronde job (percentage van reparatiekosten)
- Betaalmethoden: iDEAL, WERO, creditcard, SEPA-incasso
- Automatische factuurverwerking en -generatie
- Overzicht van openstaande en betaalde facturen per organisatie
- Integratie met boekhoudsystemen via API (could-have)
- Escrow-model: betaling wordt vastgehouden tot service is goedgekeurd door klant
- Creditnota-flow bij geschillen

### 3.8 Servicepartnerportal

**Functionele details**

- Dashboard met inkomende, actieve en afgeronde tickets
- SLA-overzicht en compliance-score per partner
- Kostenplafonds (cap) per servicecategorie
- Omzetoverzicht en facturatiehistorie
- Profiel met specialisaties, certificeringen en werkgebied
- Beschikbaarheidsbeheer (werkdagen, tijdsloten, vakantie)
- Performance metrics: responstijd, klanttevredenheid, first-time fix rate
- Mogelijkheid tot offerte versturen bij complexe reparaties

### 3.9 Operator-modus

Vereenvoudigde interface specifiek voor chauffeurs/operators in het veld.

**Functionele details**

- Versimpelde UI met grote knoppen en minimale navigatie
- Ticket aanmaken in maximaal 3 stappen (< 2 minuten)
- QR-code scanner voor snelle voertuigidentificatie
- Foto-upload direct vanuit camera
- Offline-modus: ticket concept opslaan en synchroniseren bij connectie
- Statusoverzicht van eigen gemelde tickets
- Locatiebepaling voor servicepartner-matching
- Beschikbaar als PWA en native app

### 3.10 Rapportages & Analytics

Data-gedreven inzichten voor fleet managers en FCC-beheerders.

**Functionele details**

- Fleet health dashboard: operationele status, downtime metrics, trends
- Kosten per voertuig/vloot/periode rapportages
- Servicepartner performance rankings
- SLA-compliance rapportages
- Exportmogelijkheid naar CSV/PDF
- Geautomatiseerde maandrapportages per e-mail (should-have)
- Voorspellend onderhoud inzichten op basis van historische data (fase 2)

### 3.11 Notificatie-engine

| Event | Kanaal | Ontvanger |
|-------|--------|-----------|
| Nieuw ticket aangemaakt | Push + E-mail | Fleet manager, matched partner |
| Ticket geaccepteerd | Push + In-app | Fleet manager, operator |
| Statuswijziging | Push + In-app | Alle betrokkenen |
| SLA-deadline nadert | Push + E-mail | Servicepartner, fleet manager |
| SLA-overtreding | Push + E-mail + SMS | Fleet manager, admin |
| Reparatie afgerond | Push + E-mail | Fleet manager, operator |
| Nieuw chatbericht | Push | Betreffende partij |
| Factuur beschikbaar | E-mail | Fleet manager, servicepartner |

---

## 4. MoSCoW Prioritering

### 4.1 Randvoorwaarden

| Prioriteit | Eis |
|-----------|-----|
| Must-have | Platform werkt voor alle vier gebruikersrollen (fleetowner, operator, servicepartner, admin) |
| Must-have | Nederlandse en Engelse taalondersteuning |
| Must-have | AVG-compliance en rolgebaseerde toegangscontrole met maximale databeveiliging |
| Must-have | Stabiel platform met real-time communicatie tussen app en webportaal voor 1.000+ gebruikers |
| Must-have | Abonnementstructuur volgens Algemene Voorwaarden |
| Must-have | Omzetpercentagestructuur volgens Algemene Voorwaarden |
| Should-have | White-label opties voor OEM's of grote partijen |
| Should-have | Regionale uitrol-mogelijkheid |

### 4.2 Functionele eisen

| Prioriteit | Eis |
|-----------|-----|
| Must-have | Accountbeheer voor alle gebruikersrollen met RBAC |
| Must-have | Voertuigbeheer met status, storingen en servicehistorie |
| Must-have | Ticketing met foto/video upload en SLA-indicator |
| Must-have | Matching-algoritme met afstand, SLA, voertuigtype en beschikbaarheid |
| Must-have | Servicepartnerportal met ticketacceptatie en dashboard |
| Must-have | Chatfunctie tussen klant, support en partner |
| Should-have | Pick-up & delivery module |
| Should-have | Facturatieflow voor abonnementen en servicefees |
| Should-have | Operator-modus met snelle workflow (< 2 min) |
| Should-have | Rapportages en analytics dashboard |

### 4.3 Operationele eisen

| Prioriteit | Eis |
|-----------|-----|
| Must-have | Matching binnen < 10 seconden |
| Must-have | Paginalaadtijden < 2 seconden |
| Must-have | Platform beschikbaarheid ≥ 99% |
| Must-have | Regelmatige onderhoudscycli volgens platformbeleid |
| Must-have | Schaalbaarheid per regio |
| Should-have | Automatische monitoring van partner-SLA's |
| Should-have | Push-notificaties voor alle belangrijke statussen |

---

## 5. Procesflows

### 5.1 Primaire serviceflow

De hoofdflow van issue-melding tot afronding:

| Stap | Actor | Actie | Systeem |
|------|-------|-------|---------|
| 1 | Operator | Opent de app en selecteert voertuig | Voertuiggegevens laden |
| 2 | Operator | Vult issueformulier in + foto's | Ticket aangemaakt met unieke ID |
| 3 | Systeem | — | Matching-algoritme selecteert top-partner |
| 4 | Servicepartner | Bekijkt ticketdetails en accepteert | Status update naar 'Geaccepteerd' |
| 5 | Servicepartner | Voert diagnose en reparatie uit | Real-time statusupdates in app |
| 6 | Fleet manager | Bevestigt dat reparatie is afgerond | Status update naar 'Afgerond' |
| 7 | Systeem | — | Factuur wordt gegenereerd en verstuurd |
| 8 | Alle partijen | Ervaring en feedback delen | Rating en review opgeslagen |

### 5.2 Escalatie-flow

| Trigger | Actie | Verantwoordelijke |
|---------|-------|-------------------|
| Servicepartner weigert ticket | Automatische hermatching naar volgende partner | Systeem |
| 3 opeenvolgende weigeringen | Ticket gemarkeerd als 'Handmatig' + notificatie FCC admin | Admin |
| SLA-deadline dreigt te verlopen | Waarschuwingsnotificatie naar alle betrokkenen | Systeem |
| SLA-overtreding | Escalatie naar FCC admin + notificatie fleet manager | Admin |
| Geschil over factuur | Escrow bevroren + mediatie via FCC-support | Admin |
| Herhaalde lage rating servicepartner | Review door FCC + eventuele deactivatie | Admin |

### 5.3 Onboarding-flows

**Fleetowner onboarding**

1. Registratie met bedrijfsgegevens (KvK-nummer, contactpersoon)
2. Abonnement selectie en betaalgegevens instellen
3. Vlootimport (CSV/handmatig) met voertuiggegevens
4. Teamleden uitnodigen en rollen toewijzen
5. Onboarding tutorial en testticket aanmaken

**Servicepartner onboarding**

1. Registratie met bedrijfsgegevens en KvK-verificatie
2. Specialisaties en certificeringen opgeven
3. Werkgebied definiëren (radius of postcodegebied)
4. Tarieven en beschikbaarheid instellen
5. Profielverificatie door FCC-team
6. Activatie en eerste testopdracht

---

## 6. Technische Architectuur

De stack is gebaseerd op een gedeelde monorepo met Next.js (web) en Expo/React Native (iOS + Android), verbonden via Solito. Dit patroon maakt 95% code-hergebruik mogelijk tussen web en native apps.

**Kernprincipe**: één monorepo, één API, 95% gedeelde code, drie platformen.

### 6.1 Architectuuroverzicht

FleetCare Connect volgt een API-first architectuur met een monorepo die drie frontends bevat: een Next.js webapp, een iOS-app en een Android-app. De mobiele apps zijn gebouwd met Expo (React Native) en delen via Solito de navigatie, business logic en het overgrote deel van de UI-componenten met de webapp. De backend is Supabase (managed PostgreSQL met Realtime, Auth en Storage).

Externe services: Mollie | Mapbox | Resend | Sentry | Firebase (FCM)

### 6.2 Tech Stack

| Component | Technologie | Waarom deze keuze |
|-----------|------------|-------------------|
| Monorepo | Turborepo | Snelle builds, caching, parallelle taken |
| Web app | Next.js 15 (App Router) | SSR voor publieke pagina's, CSR voor dashboards. Vercel deployment. |
| Mobiele apps | Expo (React Native) | Managed workflow: geen Xcode/Android Studio config nodig. EAS Build + OTA updates. |
| Cross-platform bridge | Solito | Koppelt Next.js routing aan React Navigation. Gedeelde navigatie en parameters. |
| Gedeelde styling | NativeWind (Tailwind voor RN) | Dezelfde Tailwind-classes op web én native. Één design language. |
| Gedeelde UI | packages/ui (custom) | Gedeelde componenten die op beide platformen renderen. |
| Database | Supabase (PostgreSQL) | Managed DB + Realtime + Auth + Storage. Row Level Security. EU-datacenter. |
| ORM | Prisma | Type-safe queries, migrations. Draait in Next.js API Routes. |
| Authenticatie | Supabase Auth | SSO, 2FA, magic links. Cross-platform SDK. |
| Realtime | Supabase Realtime | WebSocket subscriptions. Chat en statusupdates. |
| File Storage | Supabase Storage | Foto/video upload. Geïntegreerd met auth en RLS. |
| Hosting (web) | Vercel | Zero-config Next.js deployment. EU-region. Preview deployments per PR. |
| Hosting (mobiel) | EAS (Expo Application Services) | Cloud builds. OTA updates. App Store/Play Store submission. |
| E-mail | Resend | React Email templates. Server-side via Edge Functions. |
| Maps / Geo | Mapbox | Afstandsberekening matching. react-native-mapbox cross-platform. |
| Push notificaties | Expo Notifications + FCM | Expo's push service abstraheert iOS (APNs) en Android (FCM). |
| Monitoring | Sentry | Cross-platform: Sentry React + Sentry React Native. Unified error tracking. |

### 6.3 Monorepo-structuur

Alle business logic, types, hooks en de meeste UI-componenten leven in `packages/`. De apps bevatten alleen platform-specifieke configuratie en routing.

```
fleetcare-connect/
├── apps/
│   ├── web/                    # Next.js 15 webapp
│   │   ├── app/               # App Router pages
│   │   ├── public/            # Static assets
│   │   └── next.config.js
│   └── mobile/                 # Expo (React Native)
│       ├── app/               # Expo Router screens
│       ├── assets/            # App icons, splash
│       └── app.config.ts
├── packages/
│   ├── ui/                     # Gedeelde UI-componenten
│   │   ├── src/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── TicketCard.tsx
│   │   │   └── ...            # 50+ gedeelde componenten
│   │   └── index.ts
│   ├── shared/                 # Business logic & types
│   │   ├── hooks/             # useTickets, useVehicles, useMatch...
│   │   ├── types/             # TypeScript interfaces
│   │   ├── utils/             # Formatters, validators, helpers
│   │   ├── constants/         # Status enums, SLA config, roles
│   │   └── supabase/          # Supabase client, queries, types
│   ├── db/                     # Prisma schema & migrations
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   └── config/                 # Gedeelde configuratie
│       ├── tailwind.config.ts
│       └── tsconfig.base.json
├── turbo.json
├── package.json
└── CLAUDE.md
```

**Wat wordt gedeeld vs. platform-specifiek**

| Laag | Gedeeld (~95%) | Platform-specifiek (~5%) |
|------|---------------|------------------------|
| Types & Interfaces | Alle TypeScript types, Zod schemas, enums | — |
| Business logic | Hooks, validators, formatters, Supabase queries | — |
| UI-componenten | Button, Card, Input, Badge, Modal, TicketCard, etc. | Camera-picker, MapView |
| Navigatie | Solito: useRouter, useLink, useParams | Root layout configuratie |
| Styling | NativeWind: Tailwind-classes op web + native | Platform-specifieke spacing/safe areas |
| State management | React hooks + Supabase Realtime subscriptions | — |
| Authenticatie | Supabase Auth client (cross-platform SDK) | Token opslag: cookies (web) vs. SecureStore (native) |
| Push notificaties | — | Web: Service Worker. Native: Expo Notifications. |
| Camera | — | Web: HTML file input. Native: expo-image-picker. |
| Offline | — | Web: Service Worker cache. Native: AsyncStorage + NetInfo. |

### 6.4 Cross-platform navigatie met Solito

Solito biedt cross-platform hooks die intern Next.js's router op web en React Navigation op native aansturen.

| Solito hook | Web (Next.js) | Native (Expo) | Gebruik |
|-------------|--------------|---------------|---------|
| useRouter() | next/navigation router | React Navigation | Navigatie vanuit gedeelde componenten |
| useLink() | Next.js `<Link>` | React Navigation link | Klikbare elementen die navigeren |
| useParams() | Next.js route params | Expo Router params | Ticket-ID, voertuig-ID uit URL/route |
| createParam() | URL search params | Route params | Filters, zoekqueries, pagination |

**Platformverschillen in schermen**

| Scherm | Web | Native | Reden |
|--------|-----|--------|-------|
| Dashboard | Uitgebreid met sidebar, tabellen, grafieken | Compacte cards, bottom tab navigatie | Schermruimte |
| Ticket aanmaken | Multi-step formulier in één pagina | Swipeable wizard met grote knoppen | Operator in het veld |
| Camera/upload | HTML file input + drag-and-drop | expo-image-picker met native camera | Device API verschil |
| Chat | Breed chatvenster naast ticketdetails | Volledig scherm chat | Layout verschil |
| Instellingen | Uitgebreide sidebar met alle opties | Nested screens per sectie | Navigatiepatroon |

### 6.5 Gedeelde styling met NativeWind

Dezelfde utility classes (`bg-blue-500`, `p-4`, `rounded-lg`, `flex-row`) werken op zowel web als native.

| Aspect | Web (Next.js + Tailwind) | Native (Expo + NativeWind) | Resultaat |
|--------|-------------------------|---------------------------|-----------|
| Basis styling | `className="bg-white p-4 rounded-lg"` | Identiek via NativeWind compiler | Zelfde look & feel |
| Responsive | `md:flex-row`, `lg:grid-cols-3` | Niet beschikbaar (mobile-only) | Web krijgt desktop layout |
| Hover/focus states | `hover:bg-blue-100` | Niet van toepassing | Web-only interactie |
| Animaties | Tailwind animate + Framer Motion | React Native Reanimated | Platform-specifiek |
| Dark mode | `dark:bg-gray-900` | Identiek via NativeWind | Zelfde dark mode |
| Theming | CSS variables + Tailwind config | NativeWind theme provider | Gedeelde config in packages/config |

### 6.6 Architectuurprincipes

| Principe | Beschrijving | Implementatie |
|----------|-------------|---------------|
| API-first | Alle functionaliteit via één API. Toekomstige clients sluiten aan zonder backend-wijziging. | Supabase PostgREST + Next.js API Routes |
| Monorepo | Alle code in één repository. Gedeelde packages voorkomen duplicatie. | Turborepo workspace |
| Multi-tenant | Organisatiedata strikt gescheiden. | Supabase RLS met org_id policies |
| Data segregation | Persoonsgegevens gescheiden van operationele data. AI traint alleen op geanonimiseerd operations-domein. | Twee logische schema's: identity en operations |
| Event-driven | Statuswijzigingen triggeren automatisch notificaties, workflows en escalaties. | Supabase Realtime + database triggers + Edge Functions |
| Mobile-first | UI ontworpen voor mobiel, opgeschaald naar desktop. | NativeWind + responsive Tailwind |
| EU-hosted | Alle data in EU-datacenters conform AVG. | Supabase EU-region + Vercel EU (Frankfurt) |

### 6.7 Data-architectuur: Twee domeinen

Persoonsgegevens en operationele data worden logisch gescheiden. AI-componenten krijgen alleen toegang tot het operationele domein. Privacy-by-design én AI-ready.

**Domein 1: Identity (persoonsgegevens)**

Strikte RBAC, encryptie at rest, retentiebeleid. AI heeft géén toegang.

| Tabel | Belangrijkste velden | Toelichting |
|-------|---------------------|-------------|
| users | id, email, name, phone, avatar_url, role, org_id, 2fa_enabled, language_pref | Gebruikersprofiel |
| organizations | id, name, type, kvk_number, address, billing_email, subscription_plan | Bedrijfsgegevens |
| org_members | id, user_id, org_id, role, invited_by, accepted_at | Koppeltabel gebruiker-organisatie |
| messages | id, ticket_id, sender_id, content, attachments[], read_at | Chatberichten (kunnen PII bevatten) |
| invoices | id, org_id, amount, status, billing_details, mollie_id | Factuurgegevens |
| subscriptions | id, org_id, plan, status, mollie_subscription_id, period_end | Abonnementen |

**Domein 2: Operations (geanonimiseerde data)**

Voertuig-, storings- en servicedata. Koppeling naar personen via org_id/partner_id, die bij AI-export worden gehashed.

| Tabel | Belangrijkste velden | Toelichting |
|-------|---------------------|-------------|
| vehicles | id, org_id, brand, model, vehicle_type, year, serial_number, motor_type, battery_type, battery_capacity_wh, soh_percentage, soh_updated_at, km_stand, km_updated_at, warranty_expiry, status | Voertuiggegevens met accu- en motordata |
| vehicle_events | id, vehicle_id, event_type, data (JSONB), recorded_at, source | Historische log: km, SOH, status, onderhoud |
| tickets | id, display_id, vehicle_id, category, subcategory, priority, status, description, diagnosis, parts_used, repair_notes, cost_estimate, actual_cost, duration_hours, sla_deadline, sla_breached | Technische ticketdata |
| ticket_media | id, ticket_id, file_url, file_type, file_size | Foto's/video's bij tickets |
| matches | id, ticket_id, partner_id, score, parameters (JSONB), status | Matchingresultaten met scores |
| partner_capabilities | id, partner_id, brand, models[], capability_type, oem_certified, experience_level | Servicepartner specialisaties |
| partner_availability | id, partner_id, day_of_week, start_time, end_time, is_available | Beschikbaarheidsschema |
| reviews | id, ticket_id, rating, comment_anonymized | Geanonimiseerde beoordelingen |
| sla_records | id, ticket_id, sla_type, deadline, actual_completion, breached | SLA-tracking en escalatie |

**Row Level Security**

```sql
-- Gebruikers zien alleen eigen organisatiedata
CREATE POLICY "org_isolation" ON vehicles
  FOR SELECT USING (
    org_id IN (
      SELECT org_id FROM org_members WHERE user_id = auth.uid()
    )
  );

-- AI service-role: alleen operations, geen identity
GRANT USAGE ON SCHEMA operations TO ai_service;
GRANT SELECT ON ALL TABLES IN SCHEMA operations TO ai_service;
REVOKE ALL ON SCHEMA identity FROM ai_service;
```

### 6.8 Matching-algoritme: Voertuig-verrijkt

Twee-laags architectuur: harde filters elimineren ongeschikte partners, gewogen scoring rankt de rest.

**Laag 1: Harde filters**

| Filter | Logica | Databron |
|--------|--------|----------|
| Merk/model competentie | Kan partner dit merk + model repareren? | partner_capabilities.brand + models[] |
| Capability type | Juiste specialisatie (accu, mechanisch, elektrisch)? | partner_capabilities.capability_type vs. ticket.category |
| OEM-garantie routing | Voertuig onder garantie? → Alleen OEM-gecertificeerde partners | vehicles.warranty_expiry + partner_capabilities.oem_certified |
| Beschikbaarheid | Partner beschikbaar binnen SLA-deadline? | partner_availability + sla_records.deadline |
| Operator-uitsluiting | Operator heeft aangegeven niet meer door deze partner geholpen te worden | reviews.exclude_partner |
| Geografische radius | Voertuig binnen werkgebied partner? | Mapbox Distance API |

**Laag 2: Gewogen scoring**

| Parameter | Gewicht | Voertuigdata-invloed |
|-----------|---------|---------------------|
| Specialisatie-match | 25% | Ervaring met dit merk + model + bouwjaarreeks |
| Afstand | 20% | Voertuiglocatie uit ticket/operator GPS |
| Beschikbaarheid | 20% | Urgentie op basis van SOH en km-stand |
| Historische match | 15% | Partner heeft eerder aan dit voertuig gewerkt |
| SLA-conformiteit | 10% | Track record op SLA-deadlines |
| Kosten + Rating | 10% | Tarief + rating gewogen naar specifiek merk/model |

**SOH-monitoring (proactieve triggers)**

| SOH-drempel | Actie | Prioriteit |
|-------------|-------|-----------|
| > 80% | Geen actie | — |
| 70–80% | Notificatie: accu-inspectie aanbevolen | Laag |
| 60–70% | Automatisch ticket: accu-inspectie vereist | Normaal |
| < 60% | Automatisch ticket: accu-vervanging urgent | Hoog |
| < 40% | Automatisch ticket + escalatie naar admin | Kritiek |

### 6.9 Facturatiemodel

**MVP**: servicebetalingen lopen NIET via het platform. Dit vermijdt PSD2-wetgeving en DNB-vergunningseisen. Alleen abonnementskosten worden via Mollie geïnd.

**MVP-flow**

1. Servicepartner markeert ticket als afgerond
2. Partner voert werkelijke kosten in (onderdelen + arbeid)
3. Platform genereert kostenspecificatie (geen factuur) voor vloteigenaar
4. Partner stuurt zelf factuur via eigen boekhoudpakket
5. Kosten worden opgeslagen in operations-domein voor rapportages

**Post-MVP: Mollie Connect marketplace**

Na validatie kan Mollie Connect worden geïntegreerd voor split payments, automatische commissie-inhouding en escrow. Mollie treedt dan op als vergunninghouder. Geschatte extra development: 60-80 uur.

### 6.10 Real-time communicatie

Supabase Realtime voorziet in WebSocket-verbindingen op database-niveau. De SDK werkt identiek op web en native, dus de real-time logica zit volledig in `packages/shared`.

| Feature | Implementatie | Gedeeld? |
|---------|--------------|----------|
| Chat per ticket | Supabase Realtime subscription op messages-tabel | Ja — `packages/shared/hooks/useTicketChat.ts` |
| Ticket statusupdates | Subscription op tickets.status kolom | Ja — `packages/shared/hooks/useTicketStatus.ts` |
| Matching notificatie | Realtime + Edge Function → push | Hook gedeeld, push platform-specifiek |
| Push notificaties | Expo Notifications (native) / Service Worker (web) | Nee — platform-specifiek |
| E-mail notificaties | Resend via Supabase Edge Function | Server-side |

### 6.11 Mobiele strategie: Expo

**Expo Managed Workflow**

| Expo-service | Functie |
|-------------|---------|
| EAS Build | Cloud builds voor iOS + Android (geen Mac vereist) |
| EAS Submit | Automatische upload naar App Store + Play Store |
| EAS Update | Over-the-air JS updates (geen store review nodig) |
| Expo Notifications | Push notificatie service (abstraheert APNs + FCM) |

**Native modules**

| Module | Functie | Gebruik in FleetCare |
|--------|---------|---------------------|
| expo-image-picker | Native camera + fotobibliotheek | Operator: foto's/video's bij issue-melding |
| expo-camera | Directe camera-toegang + barcode scanner | QR-code scan voor voertuigidentificatie |
| expo-location | GPS-locatie | Operator: locatiebepaling voor matching |
| expo-notifications | Push notificaties | Alle rollen: statuswijzigingen, chat, SLA-alerts |
| expo-file-system | Lokale bestandsopslag | Offline ticket-concepten opslaan |
| expo-network | Connectiviteitsstatus | Online/offline detectie voor sync |
| expo-secure-store | Versleutelde lokale opslag | Auth tokens, gevoelige data |
| expo-haptics | Trillingen | Feedback bij acties |
| react-native-mapbox | Kaartweergave | Servicepartner locaties, voertuiglocatie |
| expo-linking | Deep links | Notificatie → specifiek ticket openen |

**Store-accounts**

| Store | Account | Kosten | Review-tijd |
|-------|---------|--------|-------------|
| Apple App Store | Apple Developer Program | $99/jaar | 1-7 dagen |
| Google Play Store | Google Play Console | $25 eenmalig | 1-3 dagen |

### 6.12 Security & AVG-compliance

| Laag | Maatregel | Implementatie |
|------|----------|---------------|
| Transport | HTTPS/TLS 1.3 | Vercel + Supabase forceren HTTPS. HSTS headers. Certificate pinning op native. |
| Authenticatie | Supabase Auth + 2FA | JWT tokens, refresh rotation, account lockout. SecureStore op native. |
| Autorisatie | RBAC op API + DB-niveau | RLS policies + Next.js middleware + Expo auth guards. |
| Data at rest | AES-256 encryptie | Supabase managed. Gevoelige velden extra versleuteld. |
| Data segregation | Identity/Operations gescheiden | Aparte schema's + service-roles. |
| Input validatie | Zod schemas in packages/shared | Gedeelde validatie cross-platform. |
| SQL-injectie | Prisma parameterized queries | Geen raw SQL. Prepared statements. |
| Rate limiting | API rate limits per endpoint | Vercel Edge Middleware + Supabase rate limits. |
| Audit logging | Database triggers op kritieke tabellen | Wie, wat, wanneer — audit_log tabel. |
| Native security | Certificate pinning, jailbreak detection | expo-application + SSL pinning. |

**AVG/GDPR**

- Verwerkersovereenkomst met Supabase (EU-datacenter)
- Privacy policy + cookie consent in onboarding
- Data retention: persoonsgegevens verwijderd binnen 30 dagen na accountsluiting
- Data export (Art. 15 AVG) via self-service
- Recht op verwijdering: identity-data verwijderd, operations-data geanonimiseerd
- DPIA niet nodig voor AI zolang alleen geanonimiseerde operations-data verwerkt wordt

### 6.13 Performance & schaalbaarheid

| Metric | Doelstelling | Meetmethode |
|--------|-------------|-------------|
| Web LCP | < 2.5s | Vercel Analytics / Core Web Vitals |
| Web TTFB | < 200ms | Vercel Analytics |
| Native app startup | < 2s (cold start) | Sentry React Native Performance |
| API response (p95) | < 500ms | Sentry Performance |
| Matching-algoritme | < 10 seconden | Supabase Edge Function logs |
| Realtime latency | < 200ms | Client-side monitoring |
| Platform uptime | ≥ 99% | Sentry + Vercel monitoring |

### 6.14 Omgevingen

| Omgeving | Web | Mobile | Database |
|----------|-----|--------|----------|
| Local | localhost:3000 | Expo Go op telefoon | Supabase local (Docker) |
| Preview | *.vercel.app (per PR) | Expo Go + EAS preview | Supabase staging |
| Staging | staging.fleetcare.nl | TestFlight (iOS) + Internal Track (Android) | Supabase staging |
| Productie | app.fleetcareconnect.nl | App Store + Play Store | Supabase production |

### 6.15 Externe integraties

| Integratie | Service | Prioriteit | Kosten (indicatief) |
|-----------|---------|-----------|-------------------|
| Betalingen | Mollie | Must-have | 1,21% + €0,25 per iDEAL |
| Geocoding & afstand | Mapbox | Must-have | Gratis tot 100K req/maand |
| E-mail | Resend | Must-have | Gratis tot 3K/maand |
| Push | Expo Notifications + FCM | Must-have | Gratis |
| Monitoring | Sentry | Must-have | Gratis tot 5K events/maand |
| Kalender sync | Google Calendar API | Should-have | Gratis |
| Marketplace payments | Mollie Connect | Post-MVP | Extra Mollie fees |
| Boekhouding | Exact / Moneybird API | Could-have | Variabel |

---

## 7. UI/UX Design Requirements

### 7.1 Design principes

- **Clarity first**: elke interface moet in één oogopslag duidelijk zijn
- **Mobile-first** responsive design (breakpoints: 375px, 768px, 1024px, 1440px)
- Minimaal aantal clicks/taps voor kernacties (issue melden ≤ 3 stappen)
- Consistent design language voor alle gebruikersrollen
- WCAG 2.1 AA compliance voor toegankelijkheid
- Dark mode ondersteuning (should-have)

### 7.2 Kleurenpalet

| Naam | Hex-code | Gebruik |
|------|---------|--------|
| Primary | #074789 | Headers, primaire knoppen, navigatie |
| Primary Light | #0A66C2 | Hover states, accenten, links |
| Success | #1CB052 | Bevestigingen, operationele status |
| Warning | #F59E0B | SLA-waarschuwingen, aandacht vereist |
| Danger | #D90429 | Fouten, kritieke issues, SLA-overtredingen |
| Neutral 100 | #F8FAFC | Achtergrond |
| Neutral 500 | #64748B | Secundaire tekst |
| Neutral 900 | #0F172A | Primaire tekst |

### 7.3 Typografie

| Element | Font | Grootte | Gewicht |
|---------|------|---------|---------|
| Heading 1 | Montserrat | 32px / 2rem | Bold (700) |
| Heading 2 | Montserrat | 24px / 1.5rem | Semibold (600) |
| Heading 3 | Montserrat | 20px / 1.25rem | Semibold (600) |
| Body | Montserrat | 16px / 1rem | Regular (400) |
| Small / Caption | Montserrat | 14px / 0.875rem | Regular (400) |
| Button | Montserrat | 16px / 1rem | Medium (500) |

### 7.4 Kern-schermen per rol

| Rol | Schermen |
|-----|---------|
| Fleet Manager | Dashboard, Vlootoverzicht, Ticket aanmaken, Ticketdetail, Rapportages, Instellingen, Chat |
| Operator | Home (eenvoudig), Voertuig selecteren, Issue melden (wizard), Mijn tickets, Chat |
| Servicepartner | Dashboard, Inkomende tickets, Actieve jobs, Ticketdetail + statusupdate, Facturatie, Profiel |
| Admin | Systeemoverzicht, Gebruikersbeheer, Matching-configuratie, SLA-monitoring, Analytics |

### 7.5 Taalondersteuning

- Nederlands (primair) en Engels
- i18n-framework met vertaalbestanden
- Taalvoorkeur instelbaar per gebruiker

---

## 8. Niet-functionele Eisen

### 8.1 Performance

| Metric | Doelstelling | Meetmethode |
|--------|-------------|-------------|
| Time to First Byte (TTFB) | < 200ms | Lighthouse / WebPageTest |
| Largest Contentful Paint (LCP) | < 2.5s | Core Web Vitals |
| First Input Delay (FID) | < 100ms | Core Web Vitals |
| Cumulative Layout Shift (CLS) | < 0.1 | Core Web Vitals |
| Matching-algoritme responstijd | < 10 seconden | Backend monitoring |
| API response time (p95) | < 500ms | APM tooling |
| Paginalaadtijd | < 2 seconden | Real User Monitoring |

### 8.2 Schaalbaarheid

- 1.000+ gelijktijdige gebruikers bij launch
- Horizontale scaling bij groei (load balancer + auto-scaling groups)
- Database sharding-strategie voorbereid voor multi-regio
- CDN voor statische assets
- Rate limiting op API-endpoints

### 8.3 Beveiliging & Privacy

- AVG/GDPR-compliant: dataverwerking binnen EU, verwerkersovereenkomsten
- HTTPS/TLS 1.3 voor alle communicatie
- Encryptie at rest (AES-256) voor gevoelige data
- Rolgebaseerde toegangscontrole (RBAC) op alle API-endpoints
- SQL-injectie, XSS en CSRF bescherming
- Regelmatige penetratietests (minimaal jaarlijks)
- Audit logging van alle datamutaties
- Data retention policy: persoonsgegevens verwijderen na accountsluiting
- Cookie consent en privacy policy geïntegreerd
- Twee-factor authenticatie (2FA) voor alle beheerdersrollen

### 8.4 Beschikbaarheid & Betrouwbaarheid

- Uptime SLA: ≥ 99% (max ~87 uur downtime per jaar)
- Geplande onderhoudstijden buiten kantooruren (22:00-06:00 CET)
- Automatische failover bij serveruitval
- Dagelijkse geautomatiseerde backups met point-in-time recovery
- Disaster recovery plan met RTO < 4 uur en RPO < 1 uur

### 8.5 Onderhoudbaarheid

- CI/CD pipeline voor geautomatiseerde deployment
- Staging-omgeving die productie spiegelt
- Geautomatiseerde tests: unit (80%+ coverage), integratie, E2E
- API-documentatie via OpenAPI/Swagger
- Code review verplicht voor alle wijzigingen

---

## 9. Abonnement & Businessmodel

### 9.1 Abonnementsstructuur

| Feature | Standaard | Smart | Enterprise |
|---------|----------|-------|-----------|
| Max. voertuigen | 25 | 100 | Onbeperkt |
| Gebruikersaccounts | 5 | 20 | Onbeperkt |
| Matching-algoritme | Basis | Geavanceerd (gewichten instelbaar) | Volledig configureerbaar |
| Rapportages | Basis | Uitgebreid | Custom + API-toegang |
| SLA-monitoring | Nee | Ja | Ja + escalatie-regels |
| Chat | Ja | Ja | Ja + prioriteitssupport |
| White-label | Nee | Nee | Ja |
| Dedicated account manager | Nee | Nee | Ja |
| API-toegang | Beperkt | Beperkt | Volledig |

### 9.2 Revenue streams

- Maandelijkse/jaarlijkse abonnementskosten per vlooteigenaar
- Transactiepercentage per afgeronde servicejob via het platform
- Premium features en add-ons
- White-label licenties voor grote OEM's en leasemaatschappijen

---

## 11. Roadmap & Tijdlijn

### 11.1 MVP Fasering

| Fase | Deliverables |
|------|-------------|
| Discovery & Design | UX-research, wireframes, UI-design, architectuurdocument |
| Sprint 1: Foundation | Authenticatie, gebruikersbeheer, database setup, voertuigregistratie |
| Sprint 2: Core Flow | Ticketing, matching-algoritme (basis), servicepartnerportal |
| Sprint 3: Communicatie | Chat, notificaties, statusupdates, operator-modus |
| Sprint 4: Financieel | Abonnementen, facturatie, betaalintegratie |
| Sprint 5: Polish & QA | Rapportages, bugfixes, performance optimalisatie, security audit |
| Beta Launch | Uitrol naar pilot-klanten |
| Iteratie | Feedback verwerking, optimalisatie, extra features |
| Public Launch | Go-live voor Nederlandse markt |

### 11.2 Post-MVP Roadmap

| Fase | Features |
|------|---------|
| v1.1 | Pick-up & delivery module, geavanceerde rapportages, kalenderintegratie |
| v1.2 | White-label opties, API voor derden, boekhoudintegratie |
| v2.0 | AI-gestuurde ticketprioritering, voorspellend onderhoud, OEM-integraties |
