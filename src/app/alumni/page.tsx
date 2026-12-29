import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryForm } from "@/components/StoryForm";

// Not public yet (founder, 29 Dec 2026): only /alumni?test=1 opens, for the test submission.
// Set to true when the founder approves.
const LIVE = false;

export const metadata: Metadata = {
  title: { absolute: "Your Lurnable Story · Lurnable" },
  description: "Tell us how Lurnable was for you, and where life has taken you. Under two minutes, no sign-in.",
  alternates: { canonical: "https://lurnable.app/alumni" },
  robots: { index: false, follow: true },
};

const MARK = (
  <svg width="34" height="34" viewBox="0 0 300 300" role="img" aria-label="Lurnable" style={{ borderRadius: "9px", flex: "none" }}>
    <rect width="300" height="300" fill="#2b2366" />
    <g fill="#fe0000"><path d="M111 23.5H179.5L127.5 223H58Z" /><path d="M171.5 153H241.5L224.5 219C219.5 238 208 254 192 264C177 272 160 275 142.5 276L140 251.2C155 249 166 243 173 235C176.5 231 178.8 227 179.5 223.4H152.5Z" /></g>
  </svg>
);

export default async function Page({ searchParams }: { searchParams: Promise<{ test?: string }> }) {
  const sp = await searchParams;
  if (!LIVE && sp.test !== "1") notFound();
  return (
    <div style={{ fontFamily: "Figtree,system-ui,sans-serif", color: "#4a4470", background: "#fff", minHeight: "100vh" }}>
      <header id="top" style={{ background: "#1e174d" }}>
        <div className="wrap" style={{ paddingTop: "16px", paddingBottom: "34px" }}>
          <div style={{ maxWidth: "640px", margin: "0 auto", padding: "0 10px", boxSizing: "border-box" }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>{MARK}<span style={{ font: "800 20px Figtree,sans-serif", color: "#fff" }}>Lurnable</span></a>
          <h1 style={{ color: "#fff", fontSize: "clamp(34px, 7vw, 48px)", lineHeight: 1.08, fontWeight: 800, marginTop: "26px" }}>Your Lurnable Story</h1>
          <p style={{ color: "#c9c3ec", fontSize: "18px", margin: "10px 0 0", maxWidth: "560px" }}>Tell us how it was, and where life has taken you.</p>
          <p style={{ color: "#c8f560", fontSize: "14px", fontWeight: 700, margin: "12px 0 0" }}>Under 2 Minutes · No Sign-In</p>
          </div>
        </div>
      </header>
      <main className="wrap" style={{ paddingTop: "28px", paddingBottom: "56px" }}>
        <StoryForm test={sp.test === "1"} />
      </main>
    </div>
  );
}
