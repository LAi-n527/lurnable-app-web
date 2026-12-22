import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/GapView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Gap Year Planner 2027\u201328 \u00b7 Should I Take a Gap Year? \u00b7 Lurnable" },
  description: "Pick your stage, what you would do and your biggest worry, and get a suggested gap-year plan for 2027\u201328, month by month, with UCAS deferred entry and staying-in-education rules. Free.",
  alternates: { canonical: "https://lurnable.app/gap-year-planner" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Can I Take a Gap Year After GCSEs?", "acceptedAnswer": {"@type": "Answer", "text": "In England You Must Stay in Education or Training Until 18, but Part-Time Study Alongside Work or Volunteering Counts."}}, {"@type": "Question", "name": "Should I Apply to University Before My Gap Year?", "acceptedAnswer": {"@type": "Answer", "text": "Often Yes. You Can Apply for Deferred Entry & Start a Year Later."}}, {"@type": "Question", "name": "Do Universities Mind Gap Years?", "acceptedAnswer": {"@type": "Answer", "text": "Generally No, if You Can Explain What You Did & Learned."}}, {"@type": "Question", "name": "Can a Gap Year Pay for Itself?", "acceptedAnswer": {"@type": "Answer", "text": "It Can, if You Mix Paid Work With Your Plans."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
