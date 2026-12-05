import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ACADEMY } from '@/data/academy';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  const itemsXml = posts
    .map((post) => {
      const link = `${ACADEMY.url}/blog/${post.data.slug}`;
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
      <category>${escapeXml(post.data.category)}</category>
      <description>${escapeXml(post.data.description)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(ACADEMY.name)} — المدونة</title>
    <link>${ACADEMY.url}/blog</link>
    <description>مقالات وأدلة عملية للأمهات والآباء حول رياضة الأطفال في الرياض: السباحة، الكاراتيه، كرة القدم، الجمباز واللياقة.</description>
    <language>ar</language>
    <atom:link href="${ACADEMY.url}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
