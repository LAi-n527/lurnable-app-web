import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/FinanceView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Student Finance Calculator 2026\u201327 \u00b7 Maintenance Loan by Household Income \u00b7 Lurnable" },
  description: "Work out your 2026\u201327 Student Finance England Maintenance Loan and Tuition Fee Loan by household income and where you will live. Official GOV.UK rates. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/student-finance-calculator" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How Much Maintenance Loan Can I Get in 2026\u201327?", "acceptedAnswer": {"@type": "Answer", "text": "Up to \u00a39,118 Living With Parents, \u00a310,830 Away Outside London & \u00a314,135 in London. It Falls as Household Income Rises Above \u00a325,000."}}, {"@type": "Question", "name": "What Is the Minimum Maintenance Loan?", "acceptedAnswer": {"@type": "Answer", "text": "\u00a34,013 With Parents, \u00a35,048 Away Outside London & \u00a37,039 in London. Every Eligible Student Gets at Least This."}}, {"@type": "Question", "name": "How Much Is the Tuition Fee Loan?", "acceptedAnswer": {"@type": "Answer", "text": "Up to \u00a39,790 a Year in 2026\u201327, Paid Straight to Your University. It Doesn\u2019t Depend on Income."}}, {"@type": "Question", "name": "When Do I Start Repaying?", "acceptedAnswer": {"@type": "Answer", "text": "From the April After You Leave, at 9% of Income Over \u00a325,000 a Year. Anything Left Is Written Off After 40 Years."}}, {"@type": "Question", "name": "What About 2027\u201328?", "acceptedAnswer": {"@type": "Answer", "text": "The Rates Aren\u2019t Published Yet. We\u2019ll Update This as Soon as They Are."}}, {"@type": "Question", "name": "I Live in Wales, Scotland or Northern Ireland.", "acceptedAnswer": {"@type": "Answer", "text": "Your Rules Differ. Check Student Finance Wales, SAAS or Student Finance NI."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
