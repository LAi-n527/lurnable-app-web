import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/MedSchoolsView";

export const metadata: Metadata = withSeo({
  title: { absolute: "UK Medical Schools 2027 \u00b7 Every Medicine Course, Test & Interview Format \u00b7 Lurnable" },
  description: "All 89 UK medicine courses for 2027 entry at 51 universities: standard, graduate and gateway routes, course length, UCAT or GAMSAT, and interview format. Free.",
  alternates: { canonical: "https://lurnable.app/medical-schools" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How Many Medical Schools Are in the UK?", "acceptedAnswer": {"@type": "Answer", "text": "This Guide Lists 89 Medicine Courses at 51 Universities for 2027 Entry, From the Medical Schools Council List."}}, {"@type": "Question", "name": "How Many Medicine Choices Can I Make on UCAS?", "acceptedAnswer": {"@type": "Answer", "text": "Up to Four Medicine Courses, Plus One Back-Up Course of Your Choice."}}, {"@type": "Question", "name": "What Is the Difference Between Standard & Graduate Entry?", "acceptedAnswer": {"@type": "Answer", "text": "Standard Entry Is for School Leavers (5\u20136 Years). Graduate Entry Is a Faster Course (Usually 4 Years) for Those With a Degree."}}, {"@type": "Question", "name": "What Is a Gateway or Foundation Year?", "acceptedAnswer": {"@type": "Answer", "text": "An Extra Year Before the Main Course, Usually for Students Who Meet Widening Access Criteria."}}, {"@type": "Question", "name": "Does This Show Grade Requirements & Fees?", "acceptedAnswer": {"@type": "Answer", "text": "No. These Change Each Year & Vary by Applicant, So Always Check Each University\u2019s Own Page."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
