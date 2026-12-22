import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/IitWorldView";

export const metadata: Metadata = withSeo({
  title: { absolute: "IIT vs Studying Abroad \u00b7 Which Is Right for Me? \u00b7 Lurnable" },
  description: "Answer four quick questions to see whether an IIT or a university abroad fits your goals, budget and subject better, and why. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/iit-vs-world" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is an IIT Better Than Studying Abroad?", "acceptedAnswer": {"@type": "Answer", "text": "Neither Is Better for Everyone. It Depends on Where You Want to Work, Cost & Your Subject."}}, {"@type": "Question", "name": "Is Studying Abroad Much More Expensive?", "acceptedAnswer": {"@type": "Answer", "text": "Usually, Yes. Scholarships Can Narrow the Gap, So Check Them Early."}}, {"@type": "Question", "name": "Can I Apply to Both?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Many Students Prepare for JEE & Apply Abroad in the Same Year."}}, {"@type": "Question", "name": "Why No Rankings Here?", "acceptedAnswer": {"@type": "Answer", "text": "Rankings Change Every Year. We Focus on Fit, Then You Can Check the Latest Rankings."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
