import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/ToolsView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Free Student Tools: Calculators, Selectors & Quizzes · Lurnable" },
  description:
    "Free tools for big decisions: college selectors, admission and medicine calculators, UCAS points, student finance and study abroad. Pick one and start.",
  alternates: { canonical: "https://lurnable.app/games" },
});

const LD = [
  { "@context": "https://schema.org", "@type": "CollectionPage", name: "Free Tools for Big Decisions", url: "https://lurnable.app/games", publisher: { "@type": "Organization", name: "Lurnable" } },
  {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: [
      ["Are the tools free?", "Yes. Every tool on this page is free to use. Our advisory programmes are paid, and their fees are shown openly."],
      ["Where do the figures come from?", "From official, dated sources such as universities' own published figures. They're all listed on our Data Sources page."],
      ["Do the calculators tell me if I'll get in?", "No. They show how your grades sit against published figures. No tool can promise an offer, and the choice of where to apply stays yours."],
      ["Can I save my results?", "Yes, with a free account. You can come back to them and add to your shortlist."],
      ["I'm a parent. Can I use them too?", "Yes. The tools work the same for parents, and our guides show how to support each decision without making it for your child."],
    ].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, "\\u003c") }} />
      <View />
    </>
  );
}
