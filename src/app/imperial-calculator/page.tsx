import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/ImperialCalcView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Imperial Calculator \u00b7 What Are My Chances of Getting Into Imperial? (2027 Entry) \u00b7 Lurnable" },
  description: "See Imperial\u2019s 2025 offer rate for your department, the 2027 minimum entry standard and admissions test, then how your profile compares. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/imperial-calculator" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Does the Offer Rate Mean?", "acceptedAnswer": {"@type": "Answer", "text": "Offers Divided by Applications for the Whole Department in 2025, From Imperial\u2019s Own Statistics."}}, {"@type": "Question", "name": "What Is the Minimum Entry Standard?", "acceptedAnswer": {"@type": "Answer", "text": "Imperial\u2019s Lowest Usual Offer. Many Applicants Get Higher Offers."}}, {"@type": "Question", "name": "Which Tests Does Imperial Use?", "acceptedAnswer": {"@type": "Answer", "text": "UCAT for Medicine, ESAT for Engineering & Sciences, & TMUA for Maths, Computing & Economics."}}, {"@type": "Question", "name": "Is My Band a Prediction?", "acceptedAnswer": {"@type": "Answer", "text": "No. It Shows How Your Profile Compares With the Entry Standard & the Competition."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
