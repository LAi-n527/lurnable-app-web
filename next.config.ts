import type { NextConfig } from "next";
import { redirectList, noindexPaths } from "./src/lib/redirects";
import { assertNotProtected } from "./src/lib/protected";

assertNotProtected(redirectList.map((r) => r.source), "Redirects");
assertNotProtected(noindexPaths, "Hide-from-Google rules");
// No page or API route of this site may be built over a B2B/Aalam path.
{
  const fs = require("fs") as typeof import("fs");
  const walk = (d: string, base = ""): string[] =>
    fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? [base + "/" + e.name, ...walk(d + "/" + e.name, base + "/" + e.name)] : []);
  assertNotProtected(walk(__dirname + "/src/app"), "Pages of this site");
}

// Public pages are prerendered; the few server routes (/api/atlas/*) keep secrets off the browser.
// Only the paths listed for this site are sent here; everything else stays on the current Replit app.
const OLD_APP = (process.env.OLD_APP_ORIGIN || "").replace(/\/$/, "");

const config: NextConfig = {
  images: { unoptimized: true },
  // The old app accepts uploads up to 25 MB; the proxy step must pass them on whole (default is 10 MB).
  experimental: { proxyClientMaxBodySize: "30mb" },
  // Old URLs → new pages (list and reasons in src/lib/redirects.ts).
  async redirects() {
    return redirectList;
  },
  // Thin detail pages stay live but out of Google's index.
  async headers() {
    return [
      ...noindexPaths.map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      })),
      // Never let Vercel's CDN cache what the old app returns (dashboards, logins, /api).
      // Only affects passed-through paths; this site's own pages are unaffected.
      { source: "/:path*", headers: [{ key: "x-vercel-enable-rewrite-caching", value: "0" }] },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      // Preview only (*.vercel.app): any page this site doesn't have yet is shown from the live
      // lurnable.app, so reviewers can click through tools that haven't been rebuilt. On lurnable.app
      // itself this never applies, because the router only sends this site the pages it has.
      fallback: [
        // Preview only (*.vercel.app): pages this site doesn't have are shown from the live lurnable.app.
        {
          source: "/:path*",
          has: [{ type: "host", value: "(?<sub>.+)\\.vercel\\.app" }],
          destination: "https://lurnable.app/:path*",
        },
        // Switch-over: once lurnable.app points here, every path this site doesn't have (sign-in,
        // dashboards, /school/*, /s/:code, resets, /api, /assets, detail pages...) is passed to the old
        // Replit app at OLD_APP_ORIGIN (its own .replit.app address). Unset = off, so it can't loop.
        ...(OLD_APP
          ? [{ source: "/:path*", missing: [{ type: "host" as const, value: "(?<sub>.+)\\.vercel\\.app" }], destination: `${OLD_APP}/:path*` }]
          : []),
      ],
    };
  },
};

export default config;
