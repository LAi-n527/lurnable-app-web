import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/MedicineView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Medicine Application Planner \u00b7 UCAT 2026 Percentile Checker \u00b7 Lurnable" },
  description: "See where your UCAT total sits in the official 2026 test cohort (median 1920, top 10% from 2250), your SJT band, and what to check for each UK medical school. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/medicine-chances" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Does This Planner Show?", "acceptedAnswer": {"@type": "Answer", "text": "Where Your UCAT Total Sits in the 2026 Test Cohort, & What to Check for Your Chosen School."}}, {"@type": "Question", "name": "Does a UCAT Percentile Show My Chance of an Offer?", "acceptedAnswer": {"@type": "Answer", "text": "No. Each School Uses the UCAT Differently, So It\u2019s a Reference, Not a Prediction."}}, {"@type": "Question", "name": "What Was the Average UCAT Score in 2026?", "acceptedAnswer": {"@type": "Answer", "text": "The Mean Total Was 1918 & the Median 1920, From 42,359 Tests."}}, {"@type": "Question", "name": "Is This a Full List of UK Medical Schools?", "acceptedAnswer": {"@type": "Answer", "text": "Check the Medical Schools Council Course List for the Full, Current List."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
