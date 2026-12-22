import type { NextConfig } from "next";

// Public pages are prerendered; the few server routes (/api/atlas/*) keep secrets off the browser.
// Only the paths listed for this site are sent here; everything else stays on the current Replit app.
const config: NextConfig = {
  images: { unoptimized: true },
};

export default config;
