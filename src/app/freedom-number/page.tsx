import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/FreedomView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Freedom Number Calculator \u00b7 How Much Do I Need to Be Financially Free? \u00b7 Lurnable" },
  description: "Work out your freedom number from your monthly lifestyle cost, and how long it could take to reach with your savings, in \u00a3, \u20b9 or $. Assumptions shown. Free, not financial advice.",
  alternates: { canonical: "https://lurnable.app/freedom-number" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Is a Freedom Number?", "acceptedAnswer": {"@type": "Answer", "text": "The Savings That Could Pay for Your Lifestyle Each Year Without Running Out, Based on a Withdrawal Rate."}}, {"@type": "Question", "name": "Why 4%?", "acceptedAnswer": {"@type": "Answer", "text": "A Common Rule of Thumb: Spend About 4% of Savings a Year. Lower Is More Cautious."}}, {"@type": "Question", "name": "Are the Returns Guaranteed?", "acceptedAnswer": {"@type": "Answer", "text": "No. Investments Can Fall. We Show After-Inflation Growth So Figures Stay in Today\u2019s Money."}}, {"@type": "Question", "name": "Is This Financial Advice?", "acceptedAnswer": {"@type": "Answer", "text": "No. It\u2019s an Illustration to Help You Think About Goals."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
