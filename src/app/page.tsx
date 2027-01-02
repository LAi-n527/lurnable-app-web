import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/MainView";

export const metadata: Metadata = withSeo({
  title: { absolute: 'Lurnable: Free Career Decision-Making Tool for Students' },
  description: 'Free tools, careers and guides to help you decide what comes next: subjects, courses, universities and careers, one small step at a time.',
  alternates: { canonical: 'https://lurnable.app/' },
});

const DI = "https://lurnable.com/decision-intelligence";
const CAT1 = "lurnable.app is Lurnable's free career decision-making tool for families and students: a career decision platform with careers, courses, calculators and Career Assessments.";
const CAT2 = "Decision intelligence for students is a calm, step-by-step way for a young person to make their own big choices, with evidence and someone to think them through with.";
const LD = [
  { "@context": "https://schema.org", "@type": "WebSite", name: "lurnable.app", url: "https://lurnable.app/", publisher: { "@type": "Organization", name: "Lurnable" } },
  {
    "@context": "https://schema.org", "@type": "WebPage", url: "https://lurnable.app/", name: "Lurnable: Free Career Decision-Making Tool for Students",
    about: [
      { "@type": "DefinedTerm", name: "decision intelligence for students", description: CAT2, inDefinedTermSet: DI },
      { "@type": "DefinedTerm", name: "career decision-making tool", alternateName: "career decision platform", description: CAT1, inDefinedTermSet: DI },
    ],
  },
  {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: [
      ["What is lurnable.app?", CAT1],
      ["What is decision intelligence for students?", CAT2],
      ["Is lurnable.app free?", "Yes, the tools, guides and careers library are free to use. Our advisory programmes are paid, and their fees are shown openly."],
      ["Do universities pay you?", "Never. We take no commissions or referral fees, so every suggestion is about your child."],
      ["Where do the facts and figures come from?", "From official, dated sources. They're all listed on our Data Sources page at lurnable.app/data-sources."],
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
