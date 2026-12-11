import fs from 'node:fs';
import path from 'node:path';

const baseUrl = (process.env.VITE_SITE_URL || 'https://coelhoetavares.adv.br').replace(/\/$/, '');
const today = '2026-12-08';

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/escritorio', priority: '0.9', changefreq: 'monthly' },
  { path: '/socios', priority: '0.9', changefreq: 'monthly' },
  { path: '/socios/miriam-da-silva-coelho', priority: '0.8', changefreq: 'monthly' },
  { path: '/socios/arinaldo-tavares-dos-santos-junior', priority: '0.8', changefreq: 'monthly' },
  { path: '/areas-de-atuacao', priority: '0.9', changefreq: 'weekly' },
  { path: '/areas-de-atuacao/direito-previdenciario', priority: '0.9', changefreq: 'weekly' },
  { path: '/areas-de-atuacao/direito-trabalhista', priority: '0.9', changefreq: 'weekly' },
  { path: '/areas-de-atuacao/familia-e-sucessoes', priority: '0.8', changefreq: 'monthly' },
  { path: '/areas-de-atuacao/direito-do-consumidor', priority: '0.8', changefreq: 'monthly' },
  { path: '/areas-de-atuacao/direito-civil', priority: '0.8', changefreq: 'monthly' },
  { path: '/areas-de-atuacao/direito-empresarial', priority: '0.8', changefreq: 'monthly' },
  { path: '/escritorio-santa-cruz-do-capibaribe', priority: '0.9', changefreq: 'monthly' },
  { path: '/escritorio-caruaru', priority: '0.9', changefreq: 'monthly' },
  { path: '/artigos', priority: '0.8', changefreq: 'weekly' },
  { path: '/perguntas-frequentes', priority: '0.8', changefreq: 'monthly' },
  { path: '/contato', priority: '0.8', changefreq: 'monthly' },
  { path: '/politica-de-privacidade', priority: '0.4', changefreq: 'yearly' },
  { path: '/termos-de-uso', priority: '0.4', changefreq: 'yearly' },
];

// Parse article slugs directly from src/data/articles.ts to stay automatically synchronized
const articlesSource = fs.readFileSync(path.resolve('src/data/articles.ts'), 'utf8');
const articleSlugs = [...articlesSource.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);

const allEntries = [
  ...staticRoutes,
  ...articleSlugs.map((slug) => ({
    path: `/artigos/${slug}`,
    priority: '0.7',
    changefreq: 'monthly',
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (entry) => `  <url>
    <loc>${baseUrl}${entry.path === '/' ? '' : entry.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.resolve('public/sitemap.xml'), xml, 'utf8');
console.log(`Generated public/sitemap.xml with ${allEntries.length} canonical URLs.`);
