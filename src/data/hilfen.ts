import type { CollectionEntry } from 'astro:content';

export const STATUS_TEXT = {
  vorhanden: 'Deutsche Übersetzung vorhanden',
  'in-arbeit': 'Übersetzung in Arbeit',
  geplant: 'Übersetzung geplant',
  offen: 'Angaben zur Übersetzung folgen',
} as const;

export function jahrText(d: { jahr: number; jahrBis?: number }): string {
  return d.jahrBis ? `${d.jahr}–${d.jahrBis}` : String(d.jahr);
}

// Werke chronologisch sortieren (bei gleichem Jahr nach Titel)
export function sortiereWerke(werke: CollectionEntry<'werke'>[]): CollectionEntry<'werke'>[] {
  return [...werke].sort(
    (a, b) => a.data.jahr - b.data.jahr || a.data.titel.localeCompare(b.data.titel, 'de'),
  );
}

// Beiträge: neueste zuerst, Entwürfe ausblenden
export function sortiereBeitraege(b: CollectionEntry<'beitraege'>[]): CollectionEntry<'beitraege'>[] {
  return b
    .filter((e) => !e.data.entwurf)
    .sort((x, y) => y.data.datum.valueOf() - x.data.datum.valueOf());
}

const datumsFormat = new Intl.DateTimeFormat('de-DE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatDatum(d: Date): string {
  return datumsFormat.format(d);
}

export function jahrVon(d: Date): number {
  return d.getUTCFullYear();
}

// "Rosalía in deutschsprachiger Übersetzung" -> "rosalia-in-deutschsprachiger-uebersetzung"
export function kategorieSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Ist die E-Mail-Adresse schon eingetragen (und nicht mehr der Platzhalter)?
export function istEmail(s: string): boolean {
  return s.includes('@') && !s.startsWith('[');
}
