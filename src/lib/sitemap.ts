import { getCollection } from 'astro:content';
import pages from '../config/pages.json';
import site from '../config/site.json';
import { isPublicPost } from './content';

/** Public URLs for sitemap.xml — HTML pages plus agent discovery endpoints. */
export async function listSitemapUrls(): Promise<string[]> {
  const posts = (await getCollection('blog')).filter(isPublicPost);
  const legal = await getCollection('legal');
  const videos = await getCollection('videos');

  const urls = new Set<string>([
    `${site.url}/`,
    `${site.url}/blog`,
    `${site.url}/tutos`,
    `${site.url}/pour-les-agents`,
    `${site.url}/facts.json`,
    `${site.url}/llms.txt`,
    `${site.url}/rss.xml`,
  ]);

  for (const page of pages) {
    if (page.noindex) continue;
    urls.add(`${site.url}/${page.slug}`);
  }
  for (const post of posts) {
    urls.add(`${site.url}/${post.id}`);
  }
  for (const entry of legal) {
    urls.add(`${site.url}/${entry.id}`);
  }
  for (const video of videos) {
    urls.add(`${site.url}/tutos/${video.id}`);
  }

  return [...urls].sort((a, b) => a.localeCompare(b, 'fr'));
}

export function renderSitemapXml(urls: string[]): string {
  const body = urls
    .map((loc) => `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

function escapeXml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
