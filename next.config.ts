import type { NextConfig } from "next";
import { redirectList, noindexPaths } from "./src/lib/redirects";

// Public pages are prerendered; the few server routes (/api/atlas/*) keep secrets off the browser.
// Only the paths listed for this site are sent here; everything else stays on the current Replit app.
const config: NextConfig = {
  images: { unoptimized: true },
  // Old URLs → new pages (list and reasons in src/lib/redirects.ts).
  async redirects() {
    return redirectList;
  },
  // Thin detail pages stay live but out of Google's index.
  async headers() {
    return noindexPaths.map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }));
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      // Preview only (*.vercel.app): any page this site doesn't have yet is shown from the live
      // lurnable.app, so reviewers can click through tools that haven't been rebuilt. On lurnable.app
      // itself this never applies, because the router only sends this site the pages it has.
      fallback: [
        {
          source: "/:path*",
          has: [{ type: "host", value: "(?<sub>.+)\\.vercel\\.app" }],
          destination: "https://lurnable.app/:path*",
        },
      ],
    };
  },
};

export default config;
