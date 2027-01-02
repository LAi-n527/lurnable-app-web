import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/OxfordCollegesView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Oxford Colleges: Full List, Norrington Table Rankings & Profiles \u00b7 Lurnable" },
  description: "Every Oxford undergraduate college: setting, size and who it suits, with a full profile for each, plus the last official Norrington Table (2021/22) and what it does and doesn't measure. Free.",
  alternates: { canonical: "https://lurnable.app/colleges/oxford" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Was the Norrington Table?", "acceptedAnswer": {"@type": "Answer", "text": "A Ranking of Oxford Colleges by Finalists' Degree Classes. The Last Official Table Covered 2021/22 (Merton 80.9%, Lincoln 80.7%, Harris Manchester 77.7%); the Colleges Discontinued It in November 2024."}}, {"@type": "Question", "name": "How Many Undergraduate Colleges Are There?", "acceptedAnswer": {"@type": "Answer", "text": "30 Accept Undergraduates Through the Standard Route."}}, {"@type": "Question", "name": "Does My College Choice Matter?", "acceptedAnswer": {"@type": "Answer", "text": "Less Than You Think. Strong Applicants Are Often Placed Elsewhere, & Open Applications Are Welcome."}}, {"@type": "Question", "name": "Are All Colleges the Same for Teaching?", "acceptedAnswer": {"@type": "Answer", "text": "Your Department Teaches Your Course; Your College Adds Tutorials or Supervisions, Housing & Community."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
