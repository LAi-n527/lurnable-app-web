import { NextResponse, type NextRequest } from "next/server";
import { CUET_RESERVED } from "@/lib/cuetData";
import { PAIR_SLUGS } from "@/lib/uniCompare";

// Switch-over: every request handed to the old Replit app carries a secret header, so the old app can
// refuse anything that didn't come through lurnable.app (Vercel's "restrict your origin" method).
// `set` replaces any value a visitor sends, so it can't be forged. Off until ORIGIN_SECRET is set.
const SECRET = process.env.ORIGIN_SECRET || "";

// Our own pages never need the old app's secret header.
const stripped = (r: NextRequest) => {
  const h = new Headers(r.headers);
  h.delete("x-origin-secret");
  return h;
};

export function proxy(request: NextRequest) {
  // CUET (29 Dec 2026): course pages (/cuet/<university>/<course>), university pages (/cuet/university/<slug>),
  // course areas (/cuet/families, /cuet/family/<slug>), papers (/cuet/subjects/<slug>) and /cuet/universities are
  // drawn by this site's CUET template. The CUET tools (compare, check-eligibility, paper-planner) stay on the old app.
  const p = request.nextUrl.pathname;
  const direct = p.match(/^\/cuet-template\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?\/?$/);
  if (direct) return NextResponse.redirect(new URL(direct[2] ? "/cuet/" + direct[1] + "/" + direct[2] : "/cuet/university/" + direct[1], request.url), 308);
  // Grammar school profiles & list, and post-16 provider profiles (29 Dec 2026). The route finder & compare
  // tools are static pages under src/app/grammar-schools.
  if (p.startsWith("/schools-template/")) return NextResponse.redirect(new URL("/", request.url), 308);
  const gs = p.match(/^\/grammar-schools\/([a-z0-9-]+-\d{6})\/?$/);
  if (gs) return NextResponse.rewrite(new URL("/schools-template/grammar/" + gs[1], request.url), { request: { headers: stripped(request) } });
  if (/^\/grammar-schools\/search\/?$/.test(p)) return NextResponse.rewrite(new URL("/schools-template/grammar-search", request.url), { request: { headers: stripped(request) } });
  const pv = p.match(/^\/post-16\/provider\/(\d{5,7})\/?$/);
  if (pv) return NextResponse.rewrite(new URL("/schools-template/provider/" + pv[1], request.url), { request: { headers: stripped(request) } });
  const listDirect = p.match(/^\/cuet-lists\/(.+)$/);
  if (listDirect) return NextResponse.redirect(new URL("/cuet/" + listDirect[1].replace(/^tools\//, ""), request.url), 308);
  // University match-ups (29 Dec 2026): the pairs in src/lib/uniCompare.ts; any other /compare/<x> stays on the old app.
  const cp = p.match(/^\/compare-pages\/([a-z0-9-]+)\/?$/);
  if (cp) return NextResponse.redirect(new URL("/compare/" + cp[1], request.url), 308);
  const pair = p.match(/^\/compare\/([a-z0-9-]+)\/?$/);
  if (pair && PAIR_SLUGS.has(pair[1])) return NextResponse.rewrite(new URL("/compare-pages/" + pair[1], request.url), { request: { headers: stripped(request) } });
  const tool = p.match(/^\/cuet\/(compare|check-eligibility|paper-planner)\/?$/);
  if (tool) return NextResponse.rewrite(new URL("/cuet-lists/tools/" + tool[1] + request.nextUrl.search, request.url), { request: { headers: stripped(request) } });
  const list = p.match(/^\/cuet\/(?:(family|subjects)\/([a-z0-9-]+)|(universities|families))\/?$/);
  if (list) return NextResponse.rewrite(new URL("/cuet-lists/" + (list[3] || list[1] + "/" + list[2]), request.url), { request: { headers: stripped(request) } });
  const uni = p.match(/^\/cuet\/university\/([a-z0-9-]+)\/?$/);
  if (uni) return NextResponse.rewrite(new URL("/cuet-template/" + uni[1], request.url), { request: { headers: stripped(request) } });
  const course = p.match(/^\/cuet\/([a-z0-9-]+)\/([a-z0-9-]+)\/?$/);
  if (course && !CUET_RESERVED.has(course[1])) {
    return NextResponse.rewrite(new URL("/cuet-template/" + course[1] + "/" + course[2], request.url), { request: { headers: stripped(request) } });
  }

  const headers = new Headers(request.headers);
  if (SECRET) headers.set("x-origin-secret", SECRET);
  else headers.delete("x-origin-secret");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Skip this site's own build files and images; everything else (pages, /api, old-app paths) passes through.
  matcher: ["/((?!_next/static|_next/image|brand/|favicon).*)"],
};
