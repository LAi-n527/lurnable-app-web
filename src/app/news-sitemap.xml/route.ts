// The old app's sitemap for pages that are now hidden from Google or moved to Clued. Gone for good.
export function GET() {
  return new Response("Gone. See https://lurnable.app/sitemap.xml", { status: 410, headers: { "Content-Type": "text/plain" } });
}
