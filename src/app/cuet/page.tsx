import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/CuetView";

export const metadata: Metadata = withSeo({
  title: { absolute: "CUET Hub 2026 \u00b7 Which Courses Can I Get Through CUET (UG)? \u00b7 Lurnable" },
  description: "Search 6,600+ CUET (UG) programme pathways from NTA\u2019s 2026 mapping by course area, university or course, with the CUET papers and Class XII marks each asks for. Free.",
  alternates: { canonical: "https://lurnable.app/cuet" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Is CUET (UG)?", "acceptedAnswer": {"@type": "Answer", "text": "A National Entrance Test, Run by NTA, Used by Central & Many Other Universities for Undergraduate Admission."}}, {"@type": "Question", "name": "Which Papers Should I Take?", "acceptedAnswer": {"@type": "Answer", "text": "The Ones Your Chosen Programmes List. Each Programme Here Shows Its Papers."}}, {"@type": "Question", "name": "Is Meeting the Minimum Enough?", "acceptedAnswer": {"@type": "Answer", "text": "No. It Makes You Eligible; Admission Depends on Your CUET Score & the University\u2019s Process."}}, {"@type": "Question", "name": "How Current Is This?", "acceptedAnswer": {"@type": "Answer", "text": "It Uses NTA\u2019s 2026 Mapping. We Update It Each Year When NTA Publishes the New One."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
