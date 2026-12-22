import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/IvyCalcView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Ivy League Calculator \u00b7 Acceptance Rates for the Class of 2030 & How You Compare \u00b7 Lurnable" },
  description: "See each Ivy League university\u2019s latest published admit rate and how your SAT, GPA, courses and activities compare with admitted students. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/ivy-calculator" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Why Is Every Ivy a Reach?", "acceptedAnswer": {"@type": "Answer", "text": "Each Admits Roughly 4 to 9 in 100 Applicants, So No Profile Is a Safe Bet."}}, {"@type": "Question", "name": "Why Are Some Rates Missing?", "acceptedAnswer": {"@type": "Answer", "text": "Harvard & Cornell Hadn\u2019t Published Full Class of 2030 Figures When We Checked. We\u2019ll Add Them When They Do."}}, {"@type": "Question", "name": "Do I Need the SAT?", "acceptedAnswer": {"@type": "Answer", "text": "Most Ivies Now Require the SAT or ACT. Check Each University\u2019s Current Policy."}}, {"@type": "Question", "name": "Is This a Prediction?", "acceptedAnswer": {"@type": "Answer", "text": "No. It Compares Your Profile With Admitted Students & Shows Each Published Rate."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
