/**
 * Lurnable campaign tags on every link that leaves lurnable.app (founder rule, 23 Dec 2026).
 * Matches lurnable.ai's lib/outbound.ts: utm_source=lurnable, utm_medium=referral, utm_campaign=lurnable_app.
 * Existing utm_ values are never overwritten. Payment and sign-in pages, and Lurnable's own sites,
 * are left exactly as written.
 */
export const UTM_SOURCE = "lurnable";
export const UTM_MEDIUM = "referral";
export const UTM_CAMPAIGN = "lurnable_app";

/** Payment and sign-in hosts: changing their address can break them. */
const NEVER_TAG = [/(^|\.)stripe\.com$/, /^accounts\.google\.com$/, /(^|\.)supabase\.(co|in)$/, /(^|\.)paypal\.com$/, /(^|\.)razorpay\.com$/, /^wa\.me$/, /(^|\.)whatsapp\.com$/];

/** Lurnable's own sites: links between them are not "other websites" and keep their own source tags. */
const OWN = [/(^|\.)lurnable\.(app|ai|com)$/, /(^|\.)clued\.media$/, /(^|\.)linkuble\.com$/, /(^|\.)skilluble\.com$/, /(^|\.)replit\.app$/];

export function isOutbound(url: URL, currentHost: string | null): boolean {
  if (url.protocol !== "https:" && url.protocol !== "http:") return false;
  if (currentHost && url.host === currentHost) return false;
  return !NEVER_TAG.some((re) => re.test(url.hostname)) && !OWN.some((re) => re.test(url.hostname));
}

export function outbound(href: string, currentHost: string | null = null): string {
  try {
    const u = new URL(href);
    if (!isOutbound(u, currentHost)) return href;
    if (!u.searchParams.has("utm_source")) u.searchParams.set("utm_source", UTM_SOURCE);
    if (!u.searchParams.has("utm_medium")) u.searchParams.set("utm_medium", UTM_MEDIUM);
    if (!u.searchParams.has("utm_campaign")) u.searchParams.set("utm_campaign", UTM_CAMPAIGN);
    return u.toString();
  } catch {
    return href;
  }
}
