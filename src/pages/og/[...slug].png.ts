import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import path from 'node:path';
import sharp from 'sharp';
import { ACADEMY, BRANCHES } from '@/data/academy';

interface OgEntry {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function splitArabicTitle(title: string, maxChars = 34): [string, string] {
  if (title.length <= maxChars) return [title, ''];
  const words = title.split(' ');
  let line1 = '';
  let line2 = '';
  for (const w of words) {
    if ((line1 + ' ' + w).trim().length <= maxChars && !line2) {
      line1 = (line1 + ' ' + w).trim();
    } else {
      line2 = (line2 + ' ' + w).trim();
    }
  }
  if (line2.length > 42) line2 = line2.slice(0, 39) + '…';
  return [line1, line2];
}

export async function getStaticPaths() {
  const posts = await getCollection('blog');

  const entries: OgEntry[] = [
    ...BRANCHES.map((b) => ({
      slug: `branches/${b.slug}`,
      eyebrow: `${ACADEMY.name} • ${b.regionLabel}`,
      title: `${b.name} — ${b.district}`,
      subtitle: `${b.programs.slice(0, 4).join(' • ')} • واتساب ${b.phoneDisplay}`,
    })),
    ...posts.map((p) => ({
      slug: `blog/${p.data.slug}`,
      eyebrow: `مدونة عالم المواهب • ${p.data.category}`,
      title: p.data.title,
      subtitle: `${p.data.readingTime} • ${ACADEMY.domain}`,
    })),
  ];

  return entries.map((entry) => ({
    params: { slug: entry.slug },
    props: { entry },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { entry } = props as { entry: OgEntry };
  const [line1, line2] = splitArabicTitle(entry.title, 34);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="ogbg" cx="24%" cy="50%" r="75%">
      <stop offset="0%" stop-color="#13326B"/>
      <stop offset="55%" stop-color="#071A3D"/>
      <stop offset="100%" stop-color="#030C22"/>
    </radialGradient>
    <linearGradient id="oggold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFD66B"/>
      <stop offset="100%" stop-color="#F5B82E"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogbg)"/>
  <circle cx="130" cy="105" r="3" fill="#FFD66B" opacity="0.8"/>
  <circle cx="520" cy="85" r="2.5" fill="#FFFFFF" opacity="0.6"/>
  <circle cx="990" cy="115" r="3.5" fill="#29B6E8" opacity="0.7"/>
  <circle cx="1060" cy="510" r="3" fill="#FFD66B" opacity="0.8"/>
  <circle cx="215" cy="315" r="165" fill="none" stroke="rgba(245,184,46,0.28)" stroke-width="2" stroke-dasharray="10 10"/>
  <circle cx="215" cy="315" r="126" fill="none" stroke="rgba(41,182,232,0.35)" stroke-width="2"/>
  <circle cx="215" cy="315" r="98" fill="#FFFFFF" stroke="url(#oggold)" stroke-width="5"/>

  <text x="1115" y="185" text-anchor="end" font-family="Tahoma, Arial, sans-serif" font-size="24" font-weight="700" fill="#29B6E8">${escapeXml(entry.eyebrow)}</text>
  <text x="1115" y="268" text-anchor="end" font-family="Tahoma, Arial, sans-serif" font-size="42" font-weight="700" fill="#FFFFFF">${escapeXml(line1)}</text>
  ${line2 ? `<text x="1115" y="330" text-anchor="end" font-family="Tahoma, Arial, sans-serif" font-size="42" font-weight="700" fill="#FFD66B">${escapeXml(line2)}</text>` : ''}
  <text x="1115" y="${line2 ? '408' : '356'}" text-anchor="end" font-family="Tahoma, Arial, sans-serif" font-size="24" fill="#CBD5E1">${escapeXml(entry.subtitle)}</text>
  <rect x="855" y="476" width="260" height="54" rx="27" fill="url(#oggold)"/>
  <text x="985" y="511" text-anchor="middle" font-family="Tahoma, Arial, sans-serif" font-size="24" font-weight="700" fill="#030C22">${ACADEMY.domain}</text>
</svg>`;

  const logoPath = path.resolve('public/assets/logo.png');
  const logoOverlay = await sharp(logoPath).resize(182, 182).png().toBuffer();

  const png = await sharp(Buffer.from(svg))
    .composite([{ input: logoOverlay, left: 124, top: 224 }])
    .png()
    .toBuffer();

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
