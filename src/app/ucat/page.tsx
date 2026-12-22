import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/UcatView";

export const metadata: Metadata = withSeo({
  title: { absolute: "UCAT Guide 2027 \u00b7 How UK Medical Schools Use Your UCAT Score \u00b7 Lurnable" },
  description: "See where your UCAT total sits among 42,359 tests in 2026 (median 1920), which medical schools publish a minimum score for 2027 entry, and past thresholds. Free.",
  alternates: { canonical: "https://lurnable.app/ucat" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Is a Good UCAT Score in 2026?", "acceptedAnswer": {"@type": "Answer", "text": "The 2026 Median Was 1920 & the Top 10% Scored 2250 or More, From 42,359 Tests."}}, {"@type": "Question", "name": "Do Medical Schools Have UCAT Cut-Offs?", "acceptedAnswer": {"@type": "Answer", "text": "Most Rank Applicants Instead. A Few Publish a Minimum Score, Shown Here for 2027 Entry."}}, {"@type": "Question", "name": "Are Last Year\u2019s Thresholds This Year\u2019s Cut-Offs?", "acceptedAnswer": {"@type": "Answer", "text": "No. They Depend on Each Year\u2019s Applicants & Places, So Treat Them as Guides Only."}}, {"@type": "Question", "name": "Why Can\u2019t I Compare Old UCAT Scores?", "acceptedAnswer": {"@type": "Answer", "text": "Since 2025 the UCAT Is Scored Out of 2700, Not 3600, After Abstract Reasoning Was Removed."}}, {"@type": "Question", "name": "Does the SJT Band Matter?", "acceptedAnswer": {"@type": "Answer", "text": "At Some Schools. Several Don\u2019t Consider Band 4, & Some Need Band 1 or 2."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
