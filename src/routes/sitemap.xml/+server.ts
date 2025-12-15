
import type { RequestHandler } from '@sveltejs/kit';
import { slugMap } from '$lib/routes';
import { PUBLIC_BASE_URL } from '$env/static/public';

export const GET: RequestHandler = async () => {
  const base = (PUBLIC_BASE_URL || 'https://example.com').replace(/\/$/, '');
  const paths = Object.values(slugMap).flatMap((p) => [p.en, p.vi, p.zh]);
  const body = `<?xml version="1.0" encoding="UTF-8"?>` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    paths.map((path) => `<url><loc>${base}${path}</loc></url>`).join('') +
    `</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
