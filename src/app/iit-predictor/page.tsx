import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/IitPredictorView";

export const metadata: Metadata = withSeo({
  title: { absolute: "IIT Predictor 2026 \u00b7 Which IIT Can I Get With My JEE Advanced Rank? \u00b7 Lurnable" },
  description: "Compare your JEE Advanced rank with official JoSAA 2026 final-round closing ranks for Computer Science, Electrical, Mechanical and Civil at every IIT. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/iit-predictor" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Where Do the Closing Ranks Come From?", "acceptedAnswer": {"@type": "Answer", "text": "JoSAA\u2019s Official 2026 Round 5 Opening & Closing Ranks for Open, Gender-Neutral Seats."}}, {"@type": "Question", "name": "What If I\u2019m in a Reserved Category?", "acceptedAnswer": {"@type": "Answer", "text": "Category Seats Close at Category Ranks, Which JoSAA Publishes Separately. Check JoSAA for Your Category."}}, {"@type": "Question", "name": "Will Ranks Be the Same Next Year?", "acceptedAnswer": {"@type": "Answer", "text": "No. They Shift Each Year, So Add Safer Choices to Your List."}}, {"@type": "Question", "name": "Which Branches Are Covered?", "acceptedAnswer": {"@type": "Answer", "text": "Computer Science, Electrical, Mechanical & Civil Engineering (Four-Year B.Tech)."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
