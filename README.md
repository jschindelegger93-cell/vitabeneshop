# vitabene Shop

Shop für Pflegehilfsmittel im vitabene-CI. Astro (statisch) + Sveltia CMS, Hosting auf Netlify.
Aufgebaut nach dem MASTER WEB PROMPT (Announcement Bar, Beratungs-Modal, Kaufen/Mieten, Finder, Tracking, SEO/GEO), erweitert um Warenkorb und Bestellformular.

## Einrichtung in 5 Schritten
1. `npm install`
2. `npm run dev` – lokale Vorschau auf http://localhost:4321
3. Inhalte bearbeiten: `/admin` (Sveltia CMS, Anmeldung mit GitHub) oder direkt in `src/content` und `src/data`
4. `npm run build` – erzeugt `dist/`
5. Netlify baut bei jedem Push auf `main` automatisch (`netlify.toml`)

## Struktur
- `src/content/produkte/*.md` – Produkte (Preis, Miete, Abo, Vorteile, Ausstattung)
- `src/content/ratgeber/*.md` – Ratgeber mit Kurzantwort, FAQ und Schema-Markup
- `src/data/*.json` – Firmendaten, Kategorien, Situationen, FAQ
- `src/scripts/main.ts` – Tracking (dataLayer), Modal, Warenkorb (localStorage)
- `scripts/seed-*.mjs` – haben die Startinhalte erzeugt; nicht erneut ausführen, wenn Inhalte im CMS geändert wurden

## Vor Go-live
- `noindex` entfernen: `src/layouts/Layout.astro`, `public/robots.txt`, `netlify.toml` (X-Robots-Tag)
- `site` in `astro.config.mjs` auf die echte Domain setzen
- `TRACKING_DEMO` in `src/scripts/main.ts` auf `false`, GTM einbauen
- Platzhalter ersetzen: Produktfotos, Hero-/Teamfotos, Impressum, Datenschutz, AGB
- Preise, Mietpreise, Liefergebiet und Anrechnungsregel bestätigen (derzeit Richtwerte)
- Zahlungsanbieter bzw. Shop-System anbinden (derzeit Bestellung per Netlify-Formular)
