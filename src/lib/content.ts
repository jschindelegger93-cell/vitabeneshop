import settings from '../data/settings.json';
import kategorien from '../data/kategorien.json';
import situationen from '../data/situationen.json';
import faq from '../data/faq.json';
import lucide from '@iconify-json/lucide/icons.json';

const slugOf = (p: string) => p.split('/').pop()!.replace(/\.md$/, '');

const pMods = import.meta.glob('../content/produkte/*.md', { eager: true }) as Record<string, any>;
export const produkte = Object.entries(pMods)
  .map(([path, m]) => ({ slug: slugOf(path), ...m.frontmatter, Content: m.Content }))
  .sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || a.name.localeCompare(b.name));

const rMods = import.meta.glob('../content/ratgeber/*.md', { eager: true }) as Record<string, any>;
export const ratgeber = Object.entries(rMods)
  .map(([path, m]) => ({ slug: slugOf(path), ...m.frontmatter, Content: m.Content }))
  .sort((a, b) => String(b.datum).localeCompare(String(a.datum)));

export { settings, kategorien, situationen, faq };

export const kat = (slug: string) => kategorien.find((k) => k.slug === slug)!;
export const euro = (n: number) =>
  '€ ' +
  n.toLocaleString('de-DE', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });
export const iconBody = (name: string) =>
  ((lucide.icons as any)[name] ?? (lucide.icons as any)['package']).body as string;

// Schlanke Daten für Warenkorb, Filter und Finder im Browser
export const produkteLite = produkte.map((p) => ({
  slug: p.slug,
  name: p.name,
  preis: p.preis,
  miete: p.miete ?? null,
  kategorie: p.kategorie,
  icon: p.icon,
  kurz: p.kurz,
  situationen: p.situationen,
  abo: p.abo,
}));
