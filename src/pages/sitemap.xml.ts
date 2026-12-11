import type { APIRoute } from 'astro';
import { listSitemapUrls, renderSitemapXml } from '../lib/sitemap';

export const GET: APIRoute = async () => {
  const urls = await listSitemapUrls();
  return new Response(renderSitemapXml(urls), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
