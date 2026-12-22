import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/SubjectBuilderView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Subject Builder \u00b7 Which Degrees Do My GCSE, A-Level or IB Subjects Lead To? \u00b7 Lurnable" },
  description: "Pick your GCSE, A-level, IB, AP or CBSE subjects and see which degree areas they open, with careers for each. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/subject-builder" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Does a Strong Fit Mean I Meet the Entry Requirements?", "acceptedAnswer": {"@type": "Answer", "text": "No. It Means Your Subjects Suit the Area. Each Course Sets Its Own Requirements."}}, {"@type": "Question", "name": "Which Subjects Keep the Most Options Open?", "acceptedAnswer": {"@type": "Answer", "text": "Maths & at Least One Science Open the Widest Range of Degrees."}}, {"@type": "Question", "name": "My Subject Isn\u2019t Listed.", "acceptedAnswer": {"@type": "Answer", "text": "Pick the Closest One, or Ask Us."}}, {"@type": "Question", "name": "Does It Work for IB, AP & Indian Boards?", "acceptedAnswer": {"@type": "Answer", "text": "Yes: GCSE, IGCSE, A-Level, IB, AP & CBSE / ISC."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
