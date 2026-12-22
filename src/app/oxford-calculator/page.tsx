import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/OxfordCalcView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Oxford Calculator \u00b7 What Are My Chances of Getting Into Oxford? (2027 Entry) \u00b7 Lurnable" },
  description: "See Oxford\u2019s published success rate for your course, the typical offer and 2027-entry admissions test, then how your grades, GCSEs and test compare. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/oxford-calculator" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Does the Success Rate Mean?", "acceptedAnswer": {"@type": "Answer", "text": "The Share of Applicants Who Got an Offer, Averaged Over Three Years, From Oxford\u2019s Course Pages."}}, {"@type": "Question", "name": "Is My Band a Prediction?", "acceptedAnswer": {"@type": "Answer", "text": "No. It Shows How Your Grades, GCSEs & Test Compare With Successful Applicants."}}, {"@type": "Question", "name": "Which Tests Does Oxford Use for 2027 Entry?", "acceptedAnswer": {"@type": "Answer", "text": "ESAT, TMUA or TARA for Some Courses, UCAT for Medicine & LNAT for Law. Many Courses Have No Test."}}, {"@type": "Question", "name": "Does My College Choice Change My Chances?", "acceptedAnswer": {"@type": "Answer", "text": "Not Much. Oxford Moves Strong Applicants Between Colleges, & Open Applications Are Welcome."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
