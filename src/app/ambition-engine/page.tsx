import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/AmbitionView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Ambition Engine \u00b7 How Do I Get There? Career Routes for Students \u00b7 Lurnable" },
  description: "Pick a big goal, from doctor to film maker, and see the usual route, your next move at your age and three things to try this week. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/ambition-engine" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Does the Ambition Engine Do?", "acceptedAnswer": {"@type": "Answer", "text": "It Shows the Usual Route to a Big Goal, Your Next Move at Your Age & Three Things to Try This Week."}}, {"@type": "Question", "name": "Is This the Only Way?", "acceptedAnswer": {"@type": "Answer", "text": "No. It\u2019s the Most Common Route. Many People Get There Another Way."}}, {"@type": "Question", "name": "Why No Famous Role Models?", "acceptedAnswer": {"@type": "Answer", "text": "Real People\u2019s Stories Vary & Change. We Show Routes You Can Actually Follow."}}, {"@type": "Question", "name": "My Goal Isn\u2019t Listed.", "acceptedAnswer": {"@type": "Answer", "text": "Pick the Closest One, or Ask Us. We\u2019re Adding More."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
