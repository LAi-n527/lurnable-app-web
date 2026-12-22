import Link from "next/link";
import { Icon } from "./Icon";
import { BackToTop } from "./BackToTop";
import { ext } from "@/lib/ext";

// lurnable.app is for families & students only (positioning brief, 22 Dec 2026). Existing URLs are kept:
// /games stays the tools hub (labelled Free Tools), /success-stories becomes Impact & Outcomes.
const NAV = [
  { href: "/career-assessments", label: "Career Assessments" },
  { href: "/advisory", label: "Advisory Programmes" },
  { href: "/success-stories", label: "Impact & Outcomes" },
  { href: "/games", label: "Free Tools" },
] as const;

export const CONSULT = "/contact";
// Sign-in stays on the current platform (Google sign-in, unchanged).
export const SIGN_IN = "/auth";

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="brand"><img src="/brand/lurnable-mark.svg" alt="" width={34} height={34} />Lurnable</Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="link" aria-current={current === n.href ? "page" : undefined}>{n.label}</Link>
          ))}
          <a href={SIGN_IN} className="link">Sign In</a>
          <Link href={CONSULT} className="btn btn-lime">Book a Free Consultation</Link>
        </nav>
        <details className="mobile-menu">
          <summary className="menu-toggle" aria-label="Open menu"><Icon name="menu" /></summary>
          <div className="menu-panel">
            {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
            <a href={SIGN_IN}>Sign In</a>
            <Link href={CONSULT} className="btn btn-lime">Book a Free Consultation</Link>
          </div>
        </details>
      </div>
    </header>
  );
}

const COLUMNS = [
  { title: "Career Assessments", links: [
    { href: "/career-assessments", label: "Lurnable Atlas" },
    { href: "/career-assessments#prices", label: "Compare Prices" },
    { href: "/career-assessments#waitlist", label: "Join the Waitlist" },
  ] },
  { title: "Advisory Programmes", links: [
    { href: "/polymaths", label: "Polymaths" }, { href: "/ucp", label: "UCP" }, { href: "/uep", label: "UEP" },
    { href: "/success-stories", label: "Impact & Outcomes" }, { href: "/for-charities", label: "Lurnable for Good" },
  ] },
  { title: "Free Tools", links: [
    { href: "/games", label: "All Free Tools" }, { href: "/oxford-college-selector", label: "Oxford & Cambridge" },
    { href: "/medicine-chances", label: "Medicine" }, { href: "/where-to-study", label: "Where Should I Study?" },
    { href: "/data-sources", label: "Data Sources" },
  ] },
  { title: "Lurnable", links: [
    { href: "https://www.lurnable.com/about", label: "About" }, { href: "/atri", label: "Meet Atri" },
    { href: "/contact", label: "Contact" }, { href: "https://clued.media", label: "Clued" }, { href: "https://linkuble.com", label: "Linkuble" },
  ] },
];

const LEGAL = [
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/terms-of-service", label: "Terms" },
  { href: "/cookie-policy", label: "Cookies" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <div className="foot-top">
          <div className="foot-brand">
            <span className="brand"><img src="/brand/lurnable-mark.svg" alt="" width={30} height={30} />Lurnable</span>
            <span>Decision Intelligence for Education &amp; Careers</span>
          </div>
          {COLUMNS.map((c) => (
            <nav key={c.title} className="foot-col" aria-label={c.title}>
              <p>{c.title}</p>
              <ul>{c.links.map((l) => <li key={l.href}>{/^https?:/.test(l.href) ? <a href={l.href} {...ext(l.href)}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}</li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="foot-legal">
          <span>© {new Date().getFullYear()} Lurnable Ltd · On the UK Register of Learning Providers, UKPRN 10089493</span>
          <nav className="links" aria-label="Legal">{LEGAL.map((s) => <Link key={s.href} href={s.href}>{s.label}</Link>)}</nav>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
