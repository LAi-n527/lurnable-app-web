import type { NextConfig } from "next";

// Public pages are prerendered; the few server routes (/api/atlas/*) keep secrets off the browser.
// Only the paths listed for this site are sent here; everything else stays on the current Replit app.
const config: NextConfig = {
  images: { unoptimized: true },
  // Study Destination is merged into the Country Map, whose best-fit finder does the same job.
  async redirects() {
    return [
      { source: "/study-destination", destination: "/where-to-study", permanent: true },
      // Career ROI is merged into University ROI ("Is My Degree Worth It?").
      { source: "/career-roi", destination: "/university-roi", permanent: true },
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
