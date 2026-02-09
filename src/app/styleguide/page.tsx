export const metadata = {
  title: "Stijlgids | FleetCare Connect",
  description: "Designsystem voor de SaaS-applicatie voor Light Electric Vehicles.",
};

export default function StyleguidePage() {
  return (
    <>
      <nav className="sg-nav">
        <div className="sg-container sg-nav-inner">
          <a href="/styleguide" className="sg-nav-brand">
            FleetCare Connect
          </a>
          <ul className="sg-nav-links">
            <li>
              <a href="#kleuren" className="sg-nav-link">Kleuren</a>
            </li>
            <li>
              <a href="#typografie" className="sg-nav-link">Typografie</a>
            </li>
            <li>
              <a href="#buttons" className="sg-nav-link">Buttons</a>
            </li>
            <li>
              <a href="#cards" className="sg-nav-link">Cards</a>
            </li>
            <li>
              <a href="#forms" className="sg-nav-link">Forms</a>
            </li>
            <li>
              <a href="#bento" className="sg-nav-link">Bento</a>
            </li>
            <li>
              <a href="#breakpoints" className="sg-nav-link">Breakpoints</a>
            </li>
            <li>
              <a href="#navigatie" className="sg-nav-link">Navigatie</a>
            </li>
          </ul>
          <div className="sg-nav-actions">
            <a href="#" className="sg-btn sg-btn-outline sg-btn-sm">Inloggen</a>
            <a href="#" className="sg-btn sg-btn-primary sg-btn-sm">Start gratis</a>
          </div>
        </div>
      </nav>

      <header className="sg-hero">
        <div className="sg-container sg-hero-inner">
          <p className="sg-hero-label">Design system</p>
          <h1 className="sg-hero-title">
            FleetCare Connect
            <br />
            Stijlgids
          </h1>
          <p className="sg-hero-desc">
            Dit document beschrijft het designsystem voor de FleetCare Connect-website en app.
            Hieronder vind je alle kleuren, lettertypes, knoppen, formulieren en layouts met uitleg
            waarvoor elk onderdeel wordt gebruikt. Alles is gebaseerd op tokens en CSS-variabelen,
            zodat het eenvoudig om te zetten is naar de volledige website.
          </p>
        </div>
      </header>

      <main className="sg-main">
        <section className="sg-section" id="kleuren">
          <div className="sg-container">
            <h2 className="sg-section-title">Kleurenpalet</h2>
            <div className="sg-section-intro">
              <p className="sg-section-desc">
                Helderblauw als primaire kleur, met neutrale en semantische
                varianten. Alle kleuren zijn beschikbaar als CSS-variabelen.
              </p>
              <nav className="sg-toc" aria-label="Inhoud stijlgids">
                <p className="sg-toc-title">Inhoud</p>
                <ul className="sg-toc-list">
                  <li><a href="#kleuren">Kleuren</a></li>
                  <li><a href="#typografie">Typografie</a></li>
                  <li><a href="#buttons">Buttons</a></li>
                  <li><a href="#cards">Cards</a></li>
                  <li><a href="#forms">Forms</a></li>
                  <li><a href="#bento">Bento grid</a></li>
                  <li><a href="#breakpoints">Breakpoints</a></li>
                  <li><a href="#navigatie">Navigatie</a></li>
                </ul>
              </nav>
            </div>
            <div className="sg-usage">
              <strong>Gebruik:</strong> Primary voor knoppen, links en accenten. Neutrals voor tekst en achtergronden.
              Semantische kleuren voor feedback: succes (groen), waarschuwing (oranje), fout (rood), info (blauw).
            </div>

            <h3 className="sg-subsection-title">
              Primary (Helderblauw)
            </h3>
            <div className="sg-swatches">
              {[
                "50",
                "100",
                "300",
                "500",
                "700",
              ].map((n) => (
                <div key={n} className="sg-swatch">
                  <div
                    className="sg-swatch-color"
                    style={{ background: `var(--color-primary-${n})` }}
                  />
                  <div className="sg-swatch-label">--color-primary-{n}</div>
                </div>
              ))}
            </div>

            <h3 className="sg-subsection-title" style={{ marginTop: "var(--space-8)" }}>
              Semantisch
            </h3>
            <div className="sg-swatches">
              <div className="sg-swatch">
                <div
                  className="sg-swatch-color"
                  style={{ background: "var(--color-success)" }}
                />
                <div className="sg-swatch-label">--color-success</div>
              </div>
              <div className="sg-swatch">
                <div
                  className="sg-swatch-color"
                  style={{ background: "var(--color-warning)" }}
                />
                <div className="sg-swatch-label">--color-warning</div>
              </div>
              <div className="sg-swatch">
                <div
                  className="sg-swatch-color"
                  style={{ background: "var(--color-error)" }}
                />
                <div className="sg-swatch-label">--color-error</div>
              </div>
              <div className="sg-swatch">
                <div
                  className="sg-swatch-color"
                  style={{ background: "var(--color-info)" }}
                />
                <div className="sg-swatch-label">--color-info</div>
              </div>
            </div>
          </div>
        </section>

        <section className="sg-section" id="typografie">
          <div className="sg-container">
            <h2 className="sg-section-title">Typografie</h2>
            <p className="sg-section-desc">
              Exo 2 voor koppen, Plus Jakarta Sans voor lopende tekst. Maten en gewichten via CSS-variabelen.
            </p>
            <div className="sg-usage">
              <strong>Gebruik:</strong> Display (Exo 2) voor paginatitels, sectiekoppen en hero. Body (Plus Jakarta Sans) voor alle teksten, labels en knoppen. Mono voor code en technische referenties.
            </div>

            <div className="sg-type-sample">
              <div className="sg-type-label">Display – font-display, 4xl, bold</div>
              <p
                className="sg-type-text"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-4xl)",
                  fontWeight: "var(--font-bold)",
                  color: "var(--color-neutral-900)",
                }}
              >
                Light Electric Vehicles
              </p>
            </div>
            <div className="sg-type-sample">
              <div className="sg-type-label">Heading – 2xl, semibold</div>
              <p
                className="sg-type-text"
                style={{
                  fontSize: "var(--text-2xl)",
                  fontWeight: "var(--font-semibold)",
                  color: "var(--color-neutral-900)",
                }}
              >
                Beheer je vloot eenvoudig
              </p>
            </div>
            <div className="sg-type-sample">
              <div className="sg-type-label">Body – base, normal</div>
              <p
                className="sg-type-text"
                style={{
                  fontSize: "var(--text-base)",
                  color: "var(--color-neutral-700)",
                }}
              >
                FleetCare Connect is de SaaS-oplossing voor onderhoud, laadstatus en
                inzichten van je light electric vehicles.
              </p>
            </div>
            <div className="sg-type-sample">
              <div className="sg-type-label">Small – sm, medium</div>
              <p
                className="sg-type-text"
                style={{
                  fontSize: "var(--text-sm)",
                  fontWeight: "var(--font-medium)",
                  color: "var(--color-neutral-600)",
                }}
              >
                Labels, captions en secundaire tekst
              </p>
            </div>
            <div className="sg-type-sample">
              <div className="sg-type-label">Mono – code</div>
              <p
                className="sg-type-text"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-sm)",
                  color: "var(--color-neutral-700)",
                }}
              >
                var(--color-primary-500)
              </p>
            </div>
          </div>
        </section>

        <section className="sg-section" id="buttons">
          <div className="sg-container">
            <h2 className="sg-section-title">Buttons</h2>
            <p className="sg-section-desc">
              Vijf varianten en drie formaten. Classes: sg-btn + sg-btn-primary | secondary | outline | ghost | danger + sg-btn-sm | md | lg.
            </p>
            <div className="sg-usage">
              <strong>Gebruik:</strong> Primair voor de belangrijkste actie (bijv. &quot;Opslaan&quot;, &quot;Start gratis&quot;). Secundair voor aanvullende acties. Outline voor minder nadruk. Ghost voor tertiaire of in lijsten. Danger voor verwijderen of ongedaan maken.
            </div>

            <div className="sg-component-block">
              <h3 className="sg-subsection-title">Varianten (md)</h3>
            <div className="sg-btn-group" style={{ marginBottom: "var(--space-4)" }}>
              <button type="button" className="sg-btn sg-btn-primary sg-btn-md">
                Primair
              </button>
              <button type="button" className="sg-btn sg-btn-secondary sg-btn-md">
                Secundair
              </button>
              <button type="button" className="sg-btn sg-btn-outline sg-btn-md">
                Outline
              </button>
              <button type="button" className="sg-btn sg-btn-ghost sg-btn-md">
                Ghost
              </button>
              <button type="button" className="sg-btn sg-btn-danger sg-btn-md">
                Danger
              </button>
            </div>
              <p className="sg-token-ref">Token: <code>--color-primary</code>, <code>--radius-lg</code>, <code>--space-*</code></p>
            </div>

            <div className="sg-component-block">
              <h3 className="sg-subsection-title">Formaten (sm, md, lg)</h3>
            <div className="sg-btn-group">
              <button type="button" className="sg-btn sg-btn-primary sg-btn-sm">
                Klein
              </button>
              <button type="button" className="sg-btn sg-btn-primary sg-btn-md">
                Normaal
              </button>
              <button type="button" className="sg-btn sg-btn-primary sg-btn-lg">
                Groot
              </button>
            </div>
            </div>
          </div>
        </section>

        <section className="sg-section" id="cards">
          <div className="sg-container">
            <h2 className="sg-section-title">Cards</h2>
            <p className="sg-section-desc">
              Content cards met titel, tekst en actielink. Blauwe accentstrook links volgt de afgeronde hoek. Grid is responsive.
            </p>
            <div className="sg-usage">
              <strong>Gebruik:</strong> Voor overzichtspagina&apos;s, features, diensten of navigatieblokken. Bijv. dashboard-tiles, landingspagina-features of links naar subsecties. Class: <code>sg-card</code>, <code>sg-card-body</code>, <code>sg-card-title</code>, <code>sg-card-text</code>, <code>sg-card-action</code>.
            </div>

            <div className="sg-cards-grid">
              <article className="sg-card">
                <div className="sg-card-body">
                  <h3 className="sg-card-title">Vlootoverzicht</h3>
                  <p className="sg-card-text">
                    Bekijk alle LEV&apos;s in één dashboard: status, locatie en
                    laadniveau.
                  </p>
                  <a href="#" className="sg-card-action">
                    Bekijk dashboard →
                  </a>
                </div>
              </article>
              <article className="sg-card">
                <div className="sg-card-body">
                  <h3 className="sg-card-title">Laadbeheer</h3>
                  <p className="sg-card-text">
                    Plan laadsessies en houd batterijgezondheid in de gaten.
                  </p>
                  <a href="#" className="sg-card-action">
                    Naar laadbeheer →
                  </a>
                </div>
              </article>
              <article className="sg-card">
                <div className="sg-card-body">
                  <h3 className="sg-card-title">Rapportages</h3>
                  <p className="sg-card-text">
                    Inzichten over gebruik, onderhoud en kosten per voertuig.
                  </p>
                  <a href="#" className="sg-card-action">
                    Rapporten openen →
                  </a>
                </div>
              </article>
            </div>
            <p className="sg-token-ref" style={{ marginTop: "var(--space-4)" }}>Token: <code>--color-primary</code> (accent), <code>--radius-xl</code>, <code>--shadow-md</code></p>
          </div>
        </section>

        <section className="sg-section" id="forms">
          <div className="sg-container">
            <h2 className="sg-section-title">Forms</h2>
            <p className="sg-section-desc">
              Tekstvelden, dropdown, textarea en checkbox. Focus-ring in primaire kleur.
            </p>
            <div className="sg-usage">
              <strong>Gebruik:</strong> Voor alle formulieren: inloggen, registreren, instellingen, filters, contact. Gebruik <code>sg-label</code>, <code>sg-input</code>, <code>sg-select</code>, <code>sg-textarea</code>, <code>sg-checkbox-wrap</code>. Bij fout: <code>sg-input-error</code> + <code>sg-help-error</code>.
            </div>

            <form className="sg-form-row" style={{ maxWidth: "560px" }}>
              <div className="sg-form-group" style={{ flex: "1 1 240px" }}>
                <label className="sg-label" htmlFor="sg-name">
                  Naam
                </label>
                <input
                  type="text"
                  id="sg-name"
                  className="sg-input"
                  placeholder="Bijv. Jan Jansen"
                />
              </div>
              <div className="sg-form-group" style={{ flex: "1 1 240px" }}>
                <label className="sg-label" htmlFor="sg-email">
                  E-mail
                </label>
                <input
                  type="email"
                  id="sg-email"
                  className="sg-input"
                  placeholder="jan@bedrijf.nl"
                />
              </div>
              <div className="sg-form-group" style={{ flex: "1 1 100%" }}>
                <label className="sg-label" htmlFor="sg-role">
                  Rol
                </label>
                <select id="sg-role" className="sg-select">
                  <option value="">Kies een rol</option>
                  <option value="admin">Beheerder</option>
                  <option value="fleet">Vlootbeheerder</option>
                  <option value="viewer">Alleen bekijken</option>
                </select>
              </div>
              <div className="sg-form-group" style={{ flex: "1 1 100%" }}>
                <label className="sg-label" htmlFor="sg-notes">
                  Opmerkingen
                </label>
                <textarea
                  id="sg-notes"
                  className="sg-textarea"
                  placeholder="Optioneel"
                />
                <p className="sg-help">Maximaal 500 tekens.</p>
              </div>
              <div className="sg-form-group" style={{ flex: "1 1 100%" }}>
                <label className="sg-checkbox-wrap">
                  <input type="checkbox" className="sg-checkbox" id="sg-news" />
                  <span>Ik wil updates over FleetCare Connect ontvangen</span>
                </label>
              </div>
              <div className="sg-form-group" style={{ flex: "1 1 100%" }}>
                <label className="sg-label" htmlFor="sg-error">
                  Input met fout
                </label>
                <input
                  type="text"
                  id="sg-error"
                  className="sg-input sg-input-error"
                  defaultValue="Ongeldige waarde"
                />
                <p className="sg-help sg-help-error">Dit veld is verplicht.</p>
              </div>
            </form>
            <p className="sg-token-ref">Token: <code>--color-primary</code> (focus), <code>--radius-lg</code>, <code>--color-error</code></p>
          </div>
        </section>

        <section className="sg-section" id="bento">
          <div className="sg-container">
            <h2 className="sg-section-title">Bento grid</h2>
            <p className="sg-section-desc">
              Responsive grid met verschillende celgroottes. Op mobiel één kolom, op grotere schermen een bento-layout.
            </p>
            <div className="sg-usage">
              <strong>Gebruik:</strong> Voor dashboard-overzichten, feature-blokken op de homepage of landingspagina. Eén grote hero-cel (sg-bento-item-1) en kleinere cellen eromheen. Ideaal om veel informatie visueel te groeperen zonder een gewoon raster.
            </div>

            <div className="sg-bento">
              <div className="sg-bento-item sg-bento-item-1">
                <h3 className="sg-bento-title">FleetCare Connect</h3>
                <p className="sg-bento-desc">
                  Eén platform voor al je light electric vehicles. Beheer, laad
                  en analyseer.
                </p>
              </div>
              <div className="sg-bento-item sg-bento-item-2">
                <h3 className="sg-bento-title">Live status</h3>
                <p className="sg-bento-desc">
                  Realtime overzicht van alle voertuigen.
                </p>
              </div>
              <div className="sg-bento-item sg-bento-item-3">
                <h3 className="sg-bento-title">Onderhoud</h3>
                <p className="sg-bento-desc">Planning en historie.</p>
              </div>
              <div className="sg-bento-item sg-bento-item-4">
                <h3 className="sg-bento-title">Rapporten</h3>
                <p className="sg-bento-desc">Export & inzichten.</p>
              </div>
              <div className="sg-bento-item sg-bento-item-5">
                <h3 className="sg-bento-title">Integraties</h3>
                <p className="sg-bento-desc">
                  Koppel met je bestaande software en laadinfra.
                </p>
              </div>
            </div>
            <p className="sg-token-ref" style={{ marginTop: "var(--space-4)" }}>Classes: <code>sg-bento</code>, <code>sg-bento-item</code>, <code>sg-bento-item-1</code> t/m <code>5</code></p>
          </div>
        </section>

        <section className="sg-section" id="breakpoints">
          <div className="sg-container">
            <h2 className="sg-section-title">Responsive breakpoints</h2>
            <p className="sg-section-desc">
              Breakpoints voor media queries. Variabelen in CSS: <code>--bp-xs</code> t/m <code>--bp-2xl</code>.
            </p>
            <div className="sg-usage">
              <strong>Gebruik:</strong> Bepaal wanneer layout en typografie meeschalen. Bijv. <code>@media (min-width: 640px)</code> voor tablets en groter, <code>min-width: 1024px</code> voor desktop. Gebruik dezelfde waarden in je build (Tailwind, CSS) voor consistentie.
            </div>

            <div className="sg-bp-grid">
              <div className="sg-bp-item">
                <strong>xs</strong> — 375px — Kleine telefoons
              </div>
              <div className="sg-bp-item">
                <strong>sm</strong> — 640px — Grote telefoons / kleine tablets
              </div>
              <div className="sg-bp-item">
                <strong>md</strong> — 768px — Tablets
              </div>
              <div className="sg-bp-item">
                <strong>lg</strong> — 1024px — Laptops
              </div>
              <div className="sg-bp-item">
                <strong>xl</strong> — 1280px — Desktops
              </div>
              <div className="sg-bp-item">
                <strong>2xl</strong> — 1536px — Grote schermen
              </div>
            </div>
          </div>
        </section>

        <section className="sg-section" id="navigatie">
          <div className="sg-container">
            <h2 className="sg-section-title">Navigatie</h2>
            <p className="sg-section-desc">
              De balk bovenaan deze pagina is het navigatie-component: logo, links en actieknoppen.
            </p>
            <div className="sg-usage">
              <strong>Gebruik:</strong> Hoofdnavigatie op elke pagina. Bevat <code>sg-nav-brand</code> (logo/naam), <code>sg-nav-links</code> (menu-items) en <code>sg-nav-actions</code> (bijv. Inloggen / Start gratis). Responsive: op kleine schermen kunnen links worden opgevouwen.
            </div>
            <p className="sg-token-ref">Classes: <code>sg-nav</code>, <code>sg-nav-inner</code>, <code>sg-nav-link</code></p>
          </div>
        </section>
      </main>

      <footer className="sg-footer">
        <p>
          FleetCare Connect Stijlgids · Tokens & CSS-variabelen (<code>globals.css</code>) ·{" "}
          <a href="/styleguide/design-tokens.json">design-tokens.json</a>
        </p>
      </footer>
    </>
  );
}
