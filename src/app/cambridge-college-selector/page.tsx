import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/CambridgeSelectorView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Cambridge College Selector \u00b7 Which Cambridge College Should You Apply To? \u00b7 Lurnable" },
  description: "Find your best-fit Cambridge college. Choose your subject, answer a few quick questions and see your top matches across 26 colleges. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/cambridge-college-selector" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Does My College Choice Affect My Chances?", "acceptedAnswer": {"@type": "Answer", "text": "Only a Little. Strong Applicants Are Often Moved to Other Colleges, & Open Applications Are Welcome."}}, {"@type": "Question", "name": "How Does the Match Work?", "acceptedAnswer": {"@type": "Answer", "text": "Your Answers Are Compared With Each College\u2019s Size, Setting, Academic Style & Strength in Your Subject."}}, {"@type": "Question", "name": "Can I Apply to More Than One College?", "acceptedAnswer": {"@type": "Answer", "text": "No. You Pick One College or Make an Open Application."}}, {"@type": "Question", "name": "Should I Visit?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, if You Can. Open Days Are the Best Way to Feel the Difference."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
