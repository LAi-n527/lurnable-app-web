import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./tokens.css";
import "./site.css";
import { Consent } from "@/components/Consent";

export const metadata: Metadata = {
  metadataBase: new URL("https://lurnable.app"),
  title: { default: "Lurnable · Big Decisions, Made With Real Evidence", template: "%s · Lurnable" },
  description: "Free tools, career assessments and advisory programmes that help families choose subjects, courses, universities and careers with real evidence.",
  icons: { icon: "/brand/lurnable-mark.svg" },
};

const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Lurnable Ltd",
  url: "https://lurnable.app",
  logo: "https://lurnable.app/brand/lurnable-mark.svg",
  sameAs: ["https://www.lurnable.com", "https://www.linkedin.com/company/lurnable", "https://www.instagram.com/lurnable/"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body id="top">
        <a className="skip" href="#main">Skip to Content</a>
        {children}
        <Consent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
      </body>
    </html>
  );
}
