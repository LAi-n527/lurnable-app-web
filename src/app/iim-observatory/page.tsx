import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/IimObservatoryView";

export const metadata: Metadata = withSeo({
  title: { absolute: "IIM Undergraduate Programmes 2027 \u00b7 IPM, BBA & BSc Routes Compared \u00b7 Lurnable" },
  description: "Compare IIM undergraduate programmes after Class XII: IPM, BMS, BBA and BSc routes, their entrance tests (IPMAT, JIPMAT, JEE) and 2027 status. Free.",
  alternates: { canonical: "https://lurnable.app/iim-observatory" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Can I Join an IIM After Class XII?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Several IIMs Run Undergraduate Programmes, Mostly Through IPMAT, JIPMAT or Their Own Tests."}}, {"@type": "Question", "name": "Which Test Should I Take?", "acceptedAnswer": {"@type": "Answer", "text": "IPMAT Indore Opens the Most IIMs. Check Which Test Each Programme Uses."}}, {"@type": "Question", "name": "Do All IIMs Interview?", "acceptedAnswer": {"@type": "Answer", "text": "Not All. Some Select on Test & School Marks Alone."}}, {"@type": "Question", "name": "How Current Is This?", "acceptedAnswer": {"@type": "Answer", "text": "Compiled From Each IIM\u2019s Official Page. Rules Change Each Cycle, So Always Check."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
