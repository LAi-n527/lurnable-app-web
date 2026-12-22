import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/Chrome";

// Placeholder while the pages are built. This site is not live on lurnable.app yet,
// and the vercel.app preview is kept out of search engines (vercel.json).
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap" style={{ padding: "72px 0" }}>
        <h1>Big Decisions, Made With Real Evidence</h1>
        <p>The new lurnable.app is being built here. The live site is unchanged.</p>
      </main>
      <SiteFooter />
    </>
  );
}
