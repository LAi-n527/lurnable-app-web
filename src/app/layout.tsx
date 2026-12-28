import type { Metadata } from "next";
import "./board.css";
import { Consent } from "@/components/Consent";
import { AtriChat } from "@/components/AtriChat";
import { Festive } from "@/components/Festive";
import { OutboundTags } from "@/components/OutboundTags";
import { MobileMenu } from "@/components/MobileMenu";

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

const SITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Lurnable",
  url: "https://lurnable.app",
  description: "Free tools, career assessments and advisory programmes that help families choose subjects, courses, universities and careers with real evidence.",
  publisher: { "@type": "Organization", name: "Lurnable Ltd" },
  inLanguage: "en-GB",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body id="top">
        <Festive />
        {children}
        <Consent />
        <AtriChat />
        <OutboundTags />
        <MobileMenu />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_LD) }} />
      </body>
    </html>
  );
}
