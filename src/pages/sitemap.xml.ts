import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { KATEGORIEN, NAVIGATION, PFLICHTSEITEN, SITE } from '../data/site';
import { jahrVon, kategorieSlug } from '../data/hilfen';

// Erzeugt die Sitemap (/sitemap.xml) für Suchmaschinen – ohne externe Dienste.
export const GET: APIRoute = async () => {
  const menue = NAVIGATION.flatMap((p) => [p.href, ...(p.kinder ?? []).map((k) => k.href)]);
  const pflicht = PFLICHTSEITEN.map((l) => l.href);
  const seiten = (await getCollection('seiten')).map((e) => `/${e.id}/`);
  const werke = (await getCollection('werke')).map((e) => `/werke/${e.id}/`);
  const leseproben = (await getCollection('leseproben')).map((e) => `/leseproben/${e.id}/`);
  const beitraegeAlle = (await getCollection('beitraege', ({ data }) => !data.entwurf));
  const beitraege = beitraegeAlle.map((e) => `/beitraege/${e.id}/`);
  const kategorien = KATEGORIEN.map((k) => `/beitraege/kategorie/${kategorieSlug(k)}/`);
  const jahre = [...new Set(beitraegeAlle.map((e) => jahrVon(e.data.datum)))].map(
    (j) => `/beitraege/archiv/${j}/`,
  );

  const pfade = [
    ...new Set([...menue, ...pflicht, ...seiten, ...werke, ...leseproben, ...beitraege, ...kategorien, ...jahre]),
  ].sort();

  const eintraege = pfade.map((p) => `  <url><loc>${new URL(p, SITE.url).href}</loc></url>`).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${eintraege}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
