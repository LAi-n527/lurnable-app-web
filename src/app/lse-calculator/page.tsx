import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/LseCalcView";

export const metadata: Metadata = withSeo({
  title: { absolute: "LSE Calculator \u00b7 What Are My Chances of Getting Into LSE? (2027 Entry) \u00b7 Lurnable" },
  description: "See LSE\u2019s 2025 applications per place for your programme and the 2027 standard offer, then how your grades, GCSEs and TMUA compare. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/lse-calculator" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Does Applications per Place Mean?", "acceptedAnswer": {"@type": "Answer", "text": "How Many People Applied for Each First-Year Place in 2025, From LSE\u2019s Programme Pages."}}, {"@type": "Question", "name": "Does LSE Use an Admissions Test?", "acceptedAnswer": {"@type": "Answer", "text": "The TMUA Is Required for BSc Economics & BSc Econometrics & Mathematical Economics."}}, {"@type": "Question", "name": "Does Meeting the Offer Guarantee a Place?", "acceptedAnswer": {"@type": "Answer", "text": "No. LSE Says Many Well-Qualified Applicants Miss Out Each Year."}}, {"@type": "Question", "name": "Is My Band a Prediction?", "acceptedAnswer": {"@type": "Answer", "text": "No. It Shows How Your Profile Compares With the Standard Offer & the Competition."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
