import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/LivingView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Student Cost of Living Calculator \u00b7 28 Cities, UK Visa Figures 2026 \u00b7 Lurnable" },
  description: "Monthly student living costs in 28 cities across the UK, Europe, India, Asia-Pacific and North America, with the current UK Student visa money requirement (\u00a31,570 London, \u00a31,203 elsewhere). Free.",
  alternates: { canonical: "https://lurnable.app/cost-of-living" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How Much Money Do I Need for a UK Student Visa?", "acceptedAnswer": {"@type": "Answer", "text": "\u00a31,570 a Month in London or \u00a31,203 Elsewhere, for Up to 9 Months, Held for 28 Days in a Row."}}, {"@type": "Question", "name": "Where Do the City Costs Come From?", "acceptedAnswer": {"@type": "Answer", "text": "They\u2019re Typical Ranges for a Student Budget, Estimated by Lurnable & Checked in December 2026."}}, {"@type": "Question", "name": "Does This Include Tuition?", "acceptedAnswer": {"@type": "Answer", "text": "No. It Covers Living Costs Only: Rent, Food, Transport & Bills."}}, {"@type": "Question", "name": "Which UK City Is Cheapest?", "acceptedAnswer": {"@type": "Answer", "text": "Of Our UK Cities, Glasgow, Sheffield & Newcastle Tend to Cost Least."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
