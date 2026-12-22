import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/UcasView";

export const metadata: Metadata = withSeo({
  title: { absolute: "UCAS Points Calculator \u00b7 A-Level, BTEC & IB Tariff Points \u00b7 Lurnable" },
  description: "Add up your UCAS tariff points from A-levels, the EPQ, a BTEC Extended Diploma or IB Higher and Standard Level subjects, and compare with common offers like AAA (144) and ABB (128). Free.",
  alternates: { canonical: "https://lurnable.app/ucas-points-calculator" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How Many UCAS Points Is AAA?", "acceptedAnswer": {"@type": "Answer", "text": "144 Points. An A* Is 56, an A Is 48 & a B Is 40."}}, {"@type": "Question", "name": "Does the EPQ Count?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. An A* in the EPQ Is Worth 28 Points."}}, {"@type": "Question", "name": "How Does the IB Count?", "acceptedAnswer": {"@type": "Answer", "text": "Each Higher & Standard Level Subject Has Its Own Points. A 7 at Higher Level Is 56."}}, {"@type": "Question", "name": "Do All Universities Use Points?", "acceptedAnswer": {"@type": "Answer", "text": "No. Many, Including Most Selective Ones, Make Offers in Grades."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
