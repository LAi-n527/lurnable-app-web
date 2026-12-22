import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/CompareHubView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Compare Universities Head to Head \u00b7 UCL vs King\u2019s, Imperial vs UCL & More \u00b7 Lurnable" },
  description: "Compare popular university match-ups side by side, from Russell Group and London rivals to US and Australian universities. Rankings, entry, cost and student life. Free.",
  alternates: { canonical: "https://lurnable.app/compare" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How Should I Compare Two Universities?", "acceptedAnswer": {"@type": "Answer", "text": "Look at Your Course, Not Just the University: Teaching, Entry Grades, Cost & Where Graduates Go."}}, {"@type": "Question", "name": "Are Rankings Reliable?", "acceptedAnswer": {"@type": "Answer", "text": "They\u2019re One Signal. Course Fit & Student Life Matter as Much."}}, {"@type": "Question", "name": "Can I Compare Any Two Universities?", "acceptedAnswer": {"@type": "Answer", "text": "Start With These Popular Match-Ups; More Are Added Regularly."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
