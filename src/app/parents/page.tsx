import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View, { PARENT_FAQS } from "@/views/ParentsView";

const TITLE = "Help Your Child Decide, Without Deciding for Them";
export const metadata: Metadata = withSeo({
  title: { absolute: TITLE },
  description: "Free guides, careers and tools to help your child choose GCSE options, a stream, a course or a career, with evidence, while the choice stays theirs.",
  alternates: { canonical: "https://lurnable.app/parents" },
});

const URL = "https://lurnable.app/parents";
const LD = [
  { "@context": "https://schema.org", "@type": "WebPage", name: TITLE, url: URL, publisher: { "@type": "Organization", name: "Lurnable" } },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Lurnable", item: "https://lurnable.app/" },
      { "@type": "ListItem", position: 2, name: "For Parents", item: URL },
    ],
  },
  {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: PARENT_FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, "\\u003c") }} />
      <View />
    </>
  );
}
