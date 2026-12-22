import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/UniversityXiView";

export const metadata: Metadata = withSeo({
  title: { absolute: "University XI \u00b7 Pick Your Dream Team of Universities \u00b7 Lurnable" },
  description: "A free university game: pick one university for each of 11 positions, from your dream university to the best in India, and see the squad that reflects your ambitions.",
  alternates: { canonical: "https://lurnable.app/university-xi" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Is University XI?", "acceptedAnswer": {"@type": "Answer", "text": "A Fun Game: Pick a University for Each of 11 Positions & See Your Dream Team."}}, {"@type": "Question", "name": "Is This a Ranking?", "acceptedAnswer": {"@type": "Answer", "text": "No. It\u2019s About What You Value, Not Which University Is Best."}}, {"@type": "Question", "name": "What Should I Do Next?", "acceptedAnswer": {"@type": "Answer", "text": "Compare Your Top Picks & Check Their Entry Requirements."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
