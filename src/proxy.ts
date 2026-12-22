import { NextResponse, type NextRequest } from "next/server";

// Switch-over: every request handed to the old Replit app carries a secret header, so the old app can
// refuse anything that didn't come through lurnable.app (Vercel's "restrict your origin" method).
// `set` replaces any value a visitor sends, so it can't be forged. Off until ORIGIN_SECRET is set.
const SECRET = process.env.ORIGIN_SECRET || "";

export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  if (SECRET) headers.set("x-origin-secret", SECRET);
  else headers.delete("x-origin-secret");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Skip this site's own build files and images; everything else (pages, /api, old-app paths) passes through.
  matcher: ["/((?!_next/static|_next/image|brand/|favicon).*)"],
};
