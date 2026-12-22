import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/GpaView";

export const metadata: Metadata = withSeo({
  title: { absolute: "GPA Converter \u00b7 2:1 = 3.3\u20133.6 GPA \u00b7 UK Degree Class, US GPA & Indian Marks \u00b7 Lurnable" },
  description: "Convert UK degree classes and marks, US GPA, Indian percentages and CGPA. A First is roughly 3.7\u20134.0, a 2:1 3.3\u20133.6 and a 2:2 3.0\u20133.2. Free, instant, no sign-up.",
  alternates: { canonical: "https://lurnable.app/gpa-converter" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Is a 2:1 in GPA?", "acceptedAnswer": {"@type": "Answer", "text": "Roughly 3.3\u20133.6 on the US 4.0 Scale."}}, {"@type": "Question", "name": "What Is a First in GPA?", "acceptedAnswer": {"@type": "Answer", "text": "Roughly 3.7\u20134.0."}}, {"@type": "Question", "name": "What Is 65% in GPA?", "acceptedAnswer": {"@type": "Answer", "text": "A UK Mark of 65% Is a 2:1, Roughly 3.3\u20133.6 GPA."}}, {"@type": "Question", "name": "How Do UK Universities Read Indian Marks?", "acceptedAnswer": {"@type": "Answer", "text": "Many Treat 60\u201365% From a Top-Ranked Indian University as a 2:1. Each Sets Its Own Rule."}}, {"@type": "Question", "name": "Is This Official?", "acceptedAnswer": {"@type": "Answer", "text": "No Single Official Scale Exists. Use It as a Guide & Check Each University."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
