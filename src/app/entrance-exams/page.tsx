import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/ExamsView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Entrance Exams Guide 2027 \u00b7 Key Dates for JEE, NEET, CUET, CLAT, IPMAT & More \u00b7 Lurnable" },
  description: "Find the entrance exams that matter for engineering, medicine, law, management and design in India and abroad, with the next key date for each in the 2027 cycle. Free.",
  alternates: { canonical: "https://lurnable.app/entrance-exams" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Which Exams Matter Most for Engineering in India?", "acceptedAnswer": {"@type": "Answer", "text": "JEE Main & JEE Advanced for IITs & NITs, Plus State Exams & University Tests Like BITSAT."}}, {"@type": "Question", "name": "What Does Expected Mean?", "acceptedAnswer": {"@type": "Answer", "text": "The Date Is Based on Previous Years & Isn\u2019t Confirmed Yet."}}, {"@type": "Question", "name": "Are the Fees Current?", "acceptedAnswer": {"@type": "Answer", "text": "Fees Change Each Cycle. Check the Official Website Before You Pay."}}, {"@type": "Question", "name": "Do You Cover Exams Abroad?", "acceptedAnswer": {"@type": "Answer", "text": "Yes: SAT, UCAT, IELTS, TOEFL & More Under Other & Medicine."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
