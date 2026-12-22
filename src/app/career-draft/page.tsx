import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/DraftView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Career Draft \u00b7 Free Career Type Quiz for Students \u00b7 Lurnable" },
  description: "Six quick picks match you to one of nine career types, with careers and school subjects to explore. A free, two-minute career quiz for students. No sign-up.",
  alternates: { canonical: "https://lurnable.app/career-draft" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Is Career Draft?", "acceptedAnswer": {"@type": "Answer", "text": "A Free Six-Question Game That Matches Your Picks to One of Nine Career Types."}}, {"@type": "Question", "name": "How Accurate Is It?", "acceptedAnswer": {"@type": "Answer", "text": "It\u2019s a Starting Point for Ideas, Not a Test. Use It to Find Careers Worth Exploring."}}, {"@type": "Question", "name": "Is There a Best Type?", "acceptedAnswer": {"@type": "Answer", "text": "No. Every Type Leads to Good, Valuable Careers."}}, {"@type": "Question", "name": "What Should I Do Next?", "acceptedAnswer": {"@type": "Answer", "text": "Look Up Two Careers From Your List, or Try Lurnable Atlas for a Full Report."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
