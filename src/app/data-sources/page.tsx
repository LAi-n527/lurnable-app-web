import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/DataSourcesView";
import { CAT_DI, CAT_FRAMEWORK, DATA_FAQS } from "@/components/DataSourceSections";

export const metadata: Metadata = withSeo({
  title: { absolute: "Data Sources & How Lurnable Decides \u00b7 Lurnable" },
  description: "The official sources behind Lurnable's free tools: what each tool uses, the cycle it covers and how we keep it current.",
  alternates: { canonical: "https://lurnable.app/data-sources" },
});

const SET = "https://lurnable.com/decision-intelligence";
const LD = [
  {
    "@context": "https://schema.org", "@type": "WebPage", name: "Data Sources & How Lurnable Decides", url: "https://lurnable.app/data-sources",
    about: [
      { "@type": "DefinedTerm", name: "decision intelligence for education & careers", description: CAT_DI, inDefinedTermSet: { "@type": "DefinedTermSet", name: "Lurnable Decision Intelligence", url: SET } },
      { "@type": "DefinedTerm", name: "career decision framework", alternateName: "career decision-making models", description: CAT_FRAMEWORK, inDefinedTermSet: { "@type": "DefinedTermSet", name: "Lurnable Decision Intelligence", url: SET } },
    ],
  },
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Lurnable", item: "https://lurnable.app/" },
    { "@type": "ListItem", position: 2, name: "Data Sources", item: "https://lurnable.app/data-sources" },
  ] },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: DATA_FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, "\\u003c") }} />
      <View />
    </>
  );
}
