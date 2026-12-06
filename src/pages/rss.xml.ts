import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { sortiereBeitraege } from '../data/hilfen';

const maskieren = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// RSS-Feed der Beiträge (/rss.xml)
export const GET: APIRoute = async () => {
  const beitraege = sortiereBeitraege(await getCollection('beitraege'));

  const eintraege = beitraege
    .map((b) => {
      const link = new URL(`/beitraege/${b.id}/`, SITE.url).href;
      return `    <item>
      <title>${maskieren(b.data.titel)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${b.data.datum.toUTCString()}</pubDate>
      <description>${maskieren(b.data.zusammenfassung ?? '')}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${maskieren(SITE.name)} – Beiträge</title>
    <link>${SITE.url}</link>
    <description>${maskieren(SITE.beschreibung)}</description>
    <language>de</language>
${eintraege}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
