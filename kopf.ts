// Kopfbild je Rubrik: public/images/kopf-<name>.jpg (jede Rubrik zeigt ein anderes Lebensalter Rosalías).
// Rubriken ohne eigenes Bild (Impressum, Datenschutz, Suche …) verwenden die Standard-Collage.
const MIT_BILD = ['biografie', 'galicien', 'postkolonialismus', 'musik', 'literatur', 'rezeption', 'werkausgabe', 'werke', 'leseproben', 'beitraege'];

export function kopfStil(rubrik: string): string | undefined {
  const name = rubrik.split('/')[0];
  return MIT_BILD.includes(name) ? `--kopfbild: url('/images/kopf-${name}.jpg')` : undefined;
}
