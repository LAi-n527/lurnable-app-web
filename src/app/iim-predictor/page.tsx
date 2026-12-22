import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/IimPredictorView";

export const metadata: Metadata = withSeo({
  title: { absolute: "IIM Predictor \u00b7 CAT Percentile vs Each IIM\u2019s Published Minimum \u00b7 Lurnable" },
  description: "Check your CAT percentile against the published minimum percentiles for IIM Ahmedabad, Bangalore, Calcutta, Lucknow, Indore, Kozhikode and Mumbai. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/iim-predictor" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Does Clearing the Minimum Mean I\u2019ll Get a Call?", "acceptedAnswer": {"@type": "Answer", "text": "No. It Only Makes You Eligible. Real Shortlists Usually Go Higher."}}, {"@type": "Question", "name": "How Many IIMs Are There?", "acceptedAnswer": {"@type": "Answer", "text": "21. We Show the Seven Whose Minimums We\u2019ve Checked; We\u2019re Adding More."}}, {"@type": "Question", "name": "What Else Counts?", "acceptedAnswer": {"@type": "Answer", "text": "Class 10 & 12 Marks, Your Degree, Work Experience & Diversity, Weighted Differently by Each IIM."}}, {"@type": "Question", "name": "What About Other Categories?", "acceptedAnswer": {"@type": "Answer", "text": "Minimums Are Lower for EWS, NC-OBC, SC, ST & PwD. Check Each IIM\u2019s Policy."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
