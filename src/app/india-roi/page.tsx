import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/IndiaRoiView";

export const metadata: Metadata = withSeo({
  title: { absolute: "India Career ROI Calculator \u00b7 Is My Degree Worth the Cost? \u00b7 Lurnable" },
  description: "Enter course fees, living costs and a realistic starting salary to see the total cost of an Indian degree, your pay-back time and salary growth over 10 years, in \u20b9 lakh. Free.",
  alternates: { canonical: "https://lurnable.app/india-roi" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Where Should I Get the Salary Figure?", "acceptedAnswer": {"@type": "Answer", "text": "From the College\u2019s Official Placement Report: Use the Median, Not the Highest Package."}}, {"@type": "Question", "name": "Why Save 30%?", "acceptedAnswer": {"@type": "Answer", "text": "It\u2019s a Simple, Cautious Assumption. Change It in Your Head if You\u2019ll Save More or Less."}}, {"@type": "Question", "name": "Does This Include Loans or Interest?", "acceptedAnswer": {"@type": "Answer", "text": "No. Add Interest to Your Fees if You\u2019re Borrowing."}}, {"@type": "Question", "name": "Is This Financial Advice?", "acceptedAnswer": {"@type": "Answer", "text": "No. It\u2019s an Illustration to Help You Compare Options."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
