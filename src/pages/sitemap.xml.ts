import type { APIRoute } from 'astro';
import categories from '../data/categories.json';
import tools from '../data/tools.json';

const pageModules = import.meta.glob('./*.astro');
const liveSlugs = new Set(
  Object.keys(pageModules).map((p) => p.replace(/^\.\//, '').replace(/\.astro$/, ''))
);

export const GET: APIRoute = () => {
  const base = 'https://getonlinetools.github.io';
  const staticDate = '2026-11-29';

  const urls: { loc: string; lastmod: string }[] = [
    { loc: `${base}/`, lastmod: staticDate },
    { loc: `${base}/all-tools/`, lastmod: staticDate },
    { loc: `${base}/about/`, lastmod: staticDate },
    { loc: `${base}/privacy/`, lastmod: staticDate },
    { loc: `${base}/terms/`, lastmod: staticDate },
    { loc: `${base}/contact/`, lastmod: staticDate },
    ...categories.map((c) => ({ loc: `${base}/${c.slug}/`, lastmod: staticDate })),
    ...tools
      .filter((t) => liveSlugs.has(t.slug))
      .map((t) => ({ loc: t.url, lastmod: t.updated }))
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`
    ),
    '</urlset>'
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
