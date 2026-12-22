import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/OxbridgeMedView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Oxford vs Cambridge Medicine 2027 \u00b7 UCAT, Interviews & Admission Rates \u00b7 Lurnable" },
  description: "Compare Oxford and Cambridge Medicine for 2027 entry: course length, how each uses the UCAT, interview format, typical offers and published admission rates (Oxford 11%, Cambridge 20%). Free.",
  alternates: { canonical: "https://lurnable.app/oxbridge-medicine" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Can I Apply to Both Oxford & Cambridge for Medicine?", "acceptedAnswer": {"@type": "Answer", "text": "No. You Can Apply to One of Them in the Same Admissions Year."}}, {"@type": "Question", "name": "Which Admissions Test Do Oxford & Cambridge Use for Medicine?", "acceptedAnswer": {"@type": "Answer", "text": "Both Use the UCAT for 2027 Entry. The BMAT No Longer Runs."}}, {"@type": "Question", "name": "Is Cambridge Medicine Easier to Get Into Than Oxford?", "acceptedAnswer": {"@type": "Answer", "text": "Cambridge\u2019s Published Offer Rate Is Higher (20% in 2025 vs Oxford\u2019s 11% 3-Year Success Rate), but Each Counts Applicants Differently."}}, {"@type": "Question", "name": "How Long Is Medicine at Oxford & Cambridge?", "acceptedAnswer": {"@type": "Answer", "text": "6 Years for Standard Entry, Including a Science Degree. Graduate Entry Is 4 Years."}}, {"@type": "Question", "name": "What Are the Interviews Like?", "acceptedAnswer": {"@type": "Answer", "text": "Oxford Uses Online Panel Interviews. Cambridge Uses Panel Interviews, In Person or Online."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
