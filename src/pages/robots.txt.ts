export function GET() {
  return new Response('User-agent: *\nAllow: /\n\nSitemap: https://prosofts.dev/sitemap-index.xml\n', { headers: { 'Content-Type': 'text/plain' } });
}
