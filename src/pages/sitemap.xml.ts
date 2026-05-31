import { siteConfig } from '../config/site';

export const prerender = true;

const urls = [
  siteConfig.url,
  ...siteConfig.footer.links.map((item) => new URL(item.href, siteConfig.url).toString()),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Array.from(new Set(urls))
  .map((url) => `  <url><loc>${url}</loc></url>`)
  .join('\n')}
</urlset>`;

export function GET() {
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
