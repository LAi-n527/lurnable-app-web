import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/AtlasView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Career Assessments · Lurnable Atlas" },
  description: "Know your child's strengths before they choose. One Lurnable Atlas report covers careers, subjects, courses & universities, and where to study. £49, or £99 with an advisor session.",
  alternates: { canonical: "https://lurnable.app/career-assessments" },
});

// Prices are shown up front on the page; search engines get the same two offers.
const offer = (name: string, price: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name,
  description,
  brand: { "@type": "Brand", name: "Lurnable" },
  url: "https://lurnable.app/career-assessments",
  image: "https://lurnable.app/og.png",
  offers: { "@type": "Offer", price, priceCurrency: "GBP", url: "https://lurnable.app/career-assessments", seller: { "@type": "Organization", name: "Lurnable Ltd" } },
});
const ld = [
  offer("Lurnable Atlas", "49", "A career assessment report covering careers, subjects, courses & universities, and where to study."),
  offer("Full Atlas", "99", "Everything in Lurnable Atlas, plus a 30-minute session with a Lurnable advisor and a follow-up check-in."),
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <View />
    </>
  );
}
