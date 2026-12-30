import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { KATEGORIEN } from './data/site';

// 1) WERKE – ein Markdown-Dokument pro Werk in src/content/werke/
const werke = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/werke' }),
  schema: z.object({
    titel: z.string(), // deutscher Titel
    originaltitel: z.string(),
    jahr: z.number().int().min(1800).max(1900), // Erscheinungsjahr
    jahrBis: z.number().int().optional(), // nur bei Zeiträumen, z. B. 1857–1858
    gattung: z.enum(['Gedichte', 'Roman', 'Erzählung', 'Prosa', 'Essay']),
    sprache: z.enum(['Galicisch', 'Spanisch']), // Sprache des Originals
    kurzbeschreibung: z.string().optional(),
    uebersetzung: z
      .object({
        status: z.enum(['vorhanden', 'in-arbeit', 'geplant', 'offen']).default('offen'),
        eigene: z.boolean().default(false), // true = von Ihnen übersetzt (erscheint auf der Startseite)
        uebersetzer: z.string().optional(), // nur nötig bei fremden Übersetzungen
        titel: z.string().optional(), // Titel der deutschen Ausgabe, falls abweichend
        jahr: z.number().int().optional(),
        verlag: z.string().optional(),
        band: z.string().optional(), // z. B. "Werke II: Die Tochter des Meeres"
        isbn: z.string().optional(),
        hinweis: z.string().optional(), // freier Text
      })
      .default({ status: 'offen', eigene: false }),
  }),
});

// 2) BEITRÄGE (Blog) – Aufsätze, Meldungen, Rezensionen in src/content/beitraege/
const beitraege = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/beitraege' }),
  schema: z.object({
    titel: z.string(),
    datum: z.coerce.date(),
    kategorie: z.enum(KATEGORIEN).default('Allgemein'),
    zusammenfassung: z.string().optional(),
    entwurf: z.boolean().default(false), // true = wird noch nicht angezeigt
  }),
});

// 3) LESEPROBEN – zweisprachig (Original | Übersetzung), src/content/leseproben/
const leseproben = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/leseproben' }),
  schema: z.object({
    titel: z.string(),
    werk: reference('werke').optional(), // Dateiname des Werks ohne ".md"
    originalSprache: z.enum(['gl', 'es']).default('gl'), // gl = Galicisch, es = Spanisch
    uebersetzer: z.string().optional(),
    quelle: z.string().optional(), // Textgrundlage des Originals
  }),
});

// 4) SEITEN – feste Seiten (Biografie, Musik, Zitate, Impressum …) in src/content/seiten/
// Der Dateiname bestimmt die Adresse: seiten/biografie.md  →  /biografie/
const seiten = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/seiten' }),
  schema: z.object({
    titel: z.string(),
    rubrik: z.string().optional(), // kleine Zeile über der Überschrift
    untertitel: z.string().optional(),
    beschreibung: z.string().optional(), // für Suchmaschinen und Link-Vorschauen
    indexieren: z.boolean().default(true), // false = nicht in die Suche aufnehmen
  }),
});

// 5) LESEFASSUNG – vollständige zweisprachige Ausgabe eines Werkes, Kapitel für Kapitel
// Ordner = Dateiname des Werks, Datei = Kapitel: lesefassung/1859-die-tochter-des-meeres/kapitel-01.md
// → Adresse /werke/1859-die-tochter-des-meeres/kapitel-01/
const lesefassung = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lesefassung' }),
  schema: z.object({
    titel: z.string(), // z. B. "Kapitel I. Petri Heil!"
    titelOriginal: z.string().optional(), // z. B. "Capítulo I. ¡Buena pesca!"
    kurztitel: z.string().optional(), // für Verzeichnis und Blättern, z. B. "I. Petri Heil!"
    reihenfolge: z.number(), // 1, 2, 3 … bestimmt die Reihenfolge im Buch (Vorwort/Einleitung negativ, Bibliografie ab 100)
    typ: z.enum(['kapitel', 'text']).default('kapitel'), // 'text' = einspaltiger deutscher Text mit Fußnoten (Vorwort, Einleitung, Bibliografie)
    abschnitt: z.string().optional(), // Überschrift der Gruppe im Inhaltsverzeichnis, z. B. "Einleitung"
    originalSprache: z.enum(['gl', 'es']).default('es'),
    uebersetzer: z.string().optional(),
    quelle: z.string().optional(), // Textgrundlage des Originals
    vorspannEs: z.string().optional(),
    vorspann: z.string().optional(), // Zeilen über dem Text, z. B. Titelblatt; Fußnotenmarken als {1}
  }),
});

export const collections = { werke, beitraege, leseproben, seiten, lesefassung };
