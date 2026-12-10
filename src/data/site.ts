// Zentrale Angaben zur Website.
// HIER ändern Sie Name, Menü und Kategorien – an dieser einen Stelle, für die ganze Seite.

export const SITE = {
  name: 'Rosalía de Castro',
  untertitel: 'Rosalía auf Deutsch – Leben und Werk der galicischen Dichterin (1837–1885) in deutscher Übersetzung',
  url: 'https://www.rosaliadecastro.de',
  beschreibung:
    'Informationen zu Leben, Werk und Rezeption der galicischen Dichterin Rosalía de Castro (1837–1885), mit deutschen Übersetzungen, zweisprachigen Leseproben und einer Werkausgabe.',
  // Bitte prüfen und ggf. ersetzen (Seitenfuß, Beitragsseiten):
  autor: 'Christian Switek',
  email: 'c.switek@googlemail.com',
  // Vorschaubild für Link-Vorschauen (OpenGraph). Zum Aktivieren: Bild nach public/images legen
  // und hier eintragen, z. B. '/images/og-standard.jpg'
  ogBild: null as string | null,
};

export type Link = { text: string; href: string };

export type MenuItem = {
  text: string;
  href: string;
  // Bereich, in dem der Menüpunkt als "aktiv" gilt (Standard: href)
  bereich?: string;
  // 'werke' = Untermenü wird automatisch aus den Werk-Dateien erzeugt
  auto?: 'werke';
  kinder?: Link[];
};

// ---------------------------------------------------------------------------
// HAUPTMENÜ
// Neuen Menüpunkt hinzufügen = eine Zeile kopieren und anpassen.
// Die zugehörige Seite legen Sie als Datei in src/content/seiten/ an
// (oder im CMS unter "Seiten").
// ---------------------------------------------------------------------------
export const NAVIGATION: MenuItem[] = [
  { text: 'Rosalía de Castro auf Deutsch', href: '/' },
  { text: 'Beiträge', href: '/beitraege/' },
  {
    text: 'Biografie',
    href: '/biografie/',
    kinder: [
      { text: 'Biografie', href: '/biografie/' },
      { text: 'Das Werk im Überblick', href: '/biografie/werk/' },
      { text: 'Galicien', href: '/galicien/' },
    ],
  },
  { text: 'Werke', href: '/werke/', auto: 'werke' },
  {
    text: 'Rezeption',
    href: '/rezeption/',
    kinder: [
      { text: 'Rezeption', href: '/rezeption/' },
      { text: 'Zitate', href: '/rezeption/zitate/' },
      { text: 'Briesemeister (1959)', href: '/rezeption/briesemeister/' },
      { text: 'Forschungsvorhaben', href: '/rezeption/forschung/' },
    ],
  },
  { text: 'Musik', href: '/musik/' },
  { text: 'Postkolonialismus', href: '/postkolonialismus/' },
  {
    text: 'Literatur',
    href: '/literatur/',
    kinder: [
      { text: 'Literatur', href: '/literatur/' },
      { text: 'Ausgaben 1857–1863', href: '/literatur/ausgaben/' },
      { text: 'Sekundärliteratur', href: '/literatur/sekundaerliteratur/' },
      { text: 'Rosalía in deutscher Übersetzung', href: '/literatur/uebersetzungen/' },
    ],
  },
];

// Zusätzliche Verweise rechts neben dem Hauptmenü (kein eigener Menüpunkt)
export const ZUSATZLINKS: Link[] = [
  { text: 'Leseproben', href: '/leseproben/' },
  { text: 'Suche', href: '/suche/' },
];

// Pflichtseiten (Seitenfuß)
export const PFLICHTSEITEN: Link[] = [
  { text: 'Impressum', href: '/impressum/' },
  { text: 'Datenschutz', href: '/datenschutz/' },
  { text: 'Urheberrecht', href: '/urheberrecht/' },
];

// Kategorien der Beiträge (Blog).
// Wenn Sie hier eine Kategorie ändern oder hinzufügen, tragen Sie sie bitte auch in der Datei
// .pages.yml (Feld "kategorie") ein, damit sie im Redaktionsformular auswählbar ist.
export const KATEGORIEN = [
  'Allgemein',
  'Rosalía in deutschsprachiger Übersetzung',
  'Rezensionen',
] as const;
