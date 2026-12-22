import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/AfterGradView";

export const metadata: Metadata = withSeo({
  title: { absolute: "After Graduation Quiz \u00b7 What Should I Do After University? \u00b7 Lurnable" },
  description: "Fourteen quick questions match you to a graduate job, starting something, a year out, a Masters or a PhD, with next steps for each. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/after-graduation" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Are My Options After University?", "acceptedAnswer": {"@type": "Answer", "text": "A Graduate Job, Starting a Business, a Year Out, a Masters, or Research Through a PhD."}}, {"@type": "Question", "name": "Is a Masters Worth It?", "acceptedAnswer": {"@type": "Answer", "text": "It Depends on Your Field. Check Whether Employers You Want Ask for One."}}, {"@type": "Question", "name": "Is a Gap Year After University a Bad Idea?", "acceptedAnswer": {"@type": "Answer", "text": "Not if It\u2019s Purposeful & You Can Explain What You Did."}}, {"@type": "Question", "name": "How Accurate Is the Quiz?", "acceptedAnswer": {"@type": "Answer", "text": "It\u2019s a Starting Point. Talk It Through With a Careers Adviser."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
