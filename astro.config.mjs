// @ts-check
import { defineConfig } from 'astro/config';

// Zentrale Einstellungen der Website.
// Die Adresse unter "site" muss mit Ihrer Domain übereinstimmen.
export default defineConfig({
  site: 'https://www.rosaliadecastro.de',

  // Alte Adressen der früheren WordPress-Seite leiten auf die neuen Seiten weiter,
  // damit alte Links und Suchmaschinen-Treffer nicht ins Leere laufen.
  redirects: {
    '/beispiel-seite/': '/galicien/',
    '/biographie/': '/biografie/',
    '/biographie/biographie/': '/biografie/',
    '/biographie/werk/': '/biografie/werk/',
    // Adressen der Zwischenversion
    '/rosalia/biographie/': '/biografie/',
    '/rosalia/werk/': '/biografie/werk/',
    '/rezeption/musik/': '/musik/',
    '/rezeption/literatur-spaniens/': '/literatur/',
    '/rezeption/literatur-spaniens/etymologien-isidors-von-sevilla/': '/literatur/etymologien-isidors-von-sevilla/',
    '/page_id-41/': '/biografie/',
    '/page_id-29/': '/biografie/',
    '/werke/1857-58-fruehe-dichtungen/': '/werke/1857-die-blume/',
    '/werke/fuer-meine-mutter-1863/': '/werke/1863-fuer-meine-mutter/',
    '/werke/1863-galicische-lieder/prolog-der-galicischen-lieder-arbeitsversion/': '/leseproben/prolog-der-galicischen-lieder/',
    '/werke/1865-die-schriftstellerinnen-brief-an-eduarda/': '/werke/1865-die-schriftstellerinnen/',
    '/werke/1867-2/': '/werke/1867-der-ritter-mit-den-blauen-stiefeln/',
    '/links/': '/musik/',
    '/zitate/': '/rezeption/zitate/',
    '/literatur-spaniens/': '/literatur/',
    '/literatur-spaniens/die-etymologien-isidors-von-sevilla/': '/literatur/etymologien-isidors-von-sevilla/',
    '/forschungsvorhaben/': '/rezeption/forschung/',
    '/kontakt/': '/impressum/',
    '/disclaimer/': '/impressum/',
    '/alte-seite/': '/',
    '/galicische-lieder-auf-deutsch-der-prolog/': '/beitraege/galicische-lieder-auf-deutsch/',
    '/Literatur/allgemein/': '/beitraege/kategorie/allgemein/',
    '/Literatur/rosalia-in-deutschsprachiger-uebersetzung/': '/beitraege/kategorie/rosalia-in-deutschsprachiger-uebersetzung/',
  },

  // Alle Adressen enden auf "/" (z. B. /werke/), das ist bei GitHub Pages am robustesten.
  trailingSlash: 'always',
  build: { format: 'directory' },

  compressHTML: true,
});
