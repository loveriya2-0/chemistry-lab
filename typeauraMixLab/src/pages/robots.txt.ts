import type { APIRoute } from 'astro';

// Generated so the sitemap URL follows the configured site and base path.
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://vlab.example.com');
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const sitemap = new URL(`${base}sitemap-index.xml`, origin).href;

  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
