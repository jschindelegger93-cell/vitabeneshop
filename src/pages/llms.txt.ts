import { produkte, kategorien, ratgeber, settings as s, euro } from '../lib/content';
export function GET({ site }: { site: URL }) {
  const u = (p: string) => new URL(p, site).href;
  const lines = [
    '# vitabene Shop',
    '',
    `> ${s.claim}. Online-Shop für Pflegehilfsmittel vom Team der vitabene 24-Stunden-Betreuung (${s.ort}, Österreich). Kauf und Miete, Lieferung in 2–3 Werktagen, Zielgruppe: Menschen ab 50, pflegebedürftige Menschen und pflegende Angehörige im DACH-Raum.`,
    '',
    `Kontakt: ${s.telefon} · ${s.email} · ${s.zeiten}`,
    '',
    '## Kategorien',
    ...kategorien.map((k) => `- [${k.name}](${u(`/kategorie/${k.slug}/`)}): ${k.kurz}`),
    '',
    '## Produkte',
    ...produkte.map((p) => `- [${p.name}](${u(`/produkte/${p.slug}/`)}): ${p.kurz} Preis ${euro(p.preis)}${p.miete ? `, Miete ab ${euro(p.miete)}/Monat` : ''}.`),
    '',
    '## Ratgeber',
    ...ratgeber.map((a) => `- [${a.titel}](${u(`/ratgeber/${a.slug}/`)}): ${a.antwort}`),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
