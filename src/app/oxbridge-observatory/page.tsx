import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/ObservatoryView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Oxbridge Observatory \u00b7 Oxford vs Cambridge Acceptance Rates by Subject \u00b7 Lurnable" },
  description: "Compare Oxford and Cambridge acceptance rates subject by subject from their own published figures, from Medicine and Law to Natural Sciences. Free.",
  alternates: { canonical: "https://lurnable.app/oxbridge-observatory" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is Oxford or Cambridge Harder to Get Into?", "acceptedAnswer": {"@type": "Answer", "text": "It Depends on the Subject. Compare Your Subject Here."}}, {"@type": "Question", "name": "Why Do the Figures Differ in Type?", "acceptedAnswer": {"@type": "Answer", "text": "Oxford Publishes 3-Year Average Success Rates; Cambridge Publishes Yearly Offers & Applications."}}, {"@type": "Question", "name": "Can I Apply to Both?", "acceptedAnswer": {"@type": "Answer", "text": "No. You Can Apply to Only One of Them in the Same Year, Apart From Rare Exceptions."}}, {"@type": "Question", "name": "Does College Choice Matter?", "acceptedAnswer": {"@type": "Answer", "text": "Not Much: About 3 in 10 Successful Oxford Applicants Are Offered a Place at a Different College."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
