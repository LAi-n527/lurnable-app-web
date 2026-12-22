import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/CambridgeCalcView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Cambridge Calculator \u00b7 What Are My Chances of Getting Into Cambridge? (2027 Entry) \u00b7 Lurnable" },
  description: "See Cambridge\u2019s 2025 offer rate for your course, the typical offer and 2027-entry admission test, then how your grades, GCSEs and test compare. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/cambridge-calculator" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Does the Offer Rate Mean?", "acceptedAnswer": {"@type": "Answer", "text": "Offers Divided by Applications for Your Course in the 2025 Cycle, From Cambridge\u2019s Own Statistics."}}, {"@type": "Question", "name": "Is My Band a Prediction?", "acceptedAnswer": {"@type": "Answer", "text": "No. It Shows How Your Grades, GCSEs & Test Compare With Successful Applicants."}}, {"@type": "Question", "name": "Does Cambridge Still Use the BMAT?", "acceptedAnswer": {"@type": "Answer", "text": "No. Medicine Now Uses the UCAT. Sciences Use the ESAT, & Maths, Economics & Computer Science the TMUA."}}, {"@type": "Question", "name": "What Is the Typical Offer?", "acceptedAnswer": {"@type": "Answer", "text": "A*A*A for Sciences & A*AA for Arts & Social Sciences. Mathematics Also Asks for STEP."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
