import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/PostGcseView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Post-GCSE Options Quiz \u00b7 A-Levels, T-Levels, BTEC or Apprenticeship? \u00b7 Lurnable" },
  description: "Twelve quick questions match you to A-levels, T-levels, BTEC, an apprenticeship or taking time to decide, with next steps for each. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/post-gcse" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Are My Options After GCSEs?", "acceptedAnswer": {"@type": "Answer", "text": "A-Levels, T-Levels, BTECs & Other Vocational Courses, or an Apprenticeship."}}, {"@type": "Question", "name": "Do I Have to Stay in Education Until 18?", "acceptedAnswer": {"@type": "Answer", "text": "In England, Yes: Full-Time Study, an Apprenticeship, or Part-Time Study With Work or Volunteering."}}, {"@type": "Question", "name": "Can I Go to University After a T-Level or BTEC?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Many Universities Accept Them. Check Each Course."}}, {"@type": "Question", "name": "How Accurate Is the Quiz?", "acceptedAnswer": {"@type": "Answer", "text": "It\u2019s a Starting Point. Talk Your Result Through With a Teacher or Careers Adviser."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
