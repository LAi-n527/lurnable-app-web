import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/OxbridgeGuideView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Oxford vs Cambridge 2027: Tests, Deadlines & Tips · Lurnable" },
  description: "Oxford or Cambridge for 2027 entry? The admissions test each course needs (ESAT, TMUA, TARA, LNAT, UCAT), the 15 October deadline, interview tips and free college tools.",
  alternates: { canonical: "https://lurnable.app/oxbridge-guide" },
});

const LD = [{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Can I Apply to Both Oxford & Cambridge?", "acceptedAnswer": {"@type": "Answer", "text": "No. You Can Apply to Only One of Them in the Same Year, So Choose the Course & University That Suit You Best."}}, {"@type": "Question", "name": "When Is the Deadline?", "acceptedAnswer": {"@type": "Answer", "text": "For 2027 Entry It Was 18:00 UK Time on 15 October 2026. Both Universities Use the Same Mid-October Deadline Each Year."}}, {"@type": "Question", "name": "Does Every Course Have an Admissions Test?", "acceptedAnswer": {"@type": "Answer", "text": "No. Many Do, but Some Have None & Some Cambridge Courses Use a College Assessment Instead. Check Your Course Page."}}, {"@type": "Question", "name": "Where Do I Take the Tests?", "acceptedAnswer": {"@type": "Answer", "text": "ESAT, TMUA & TARA Are Taken on Computer at Pearson Test Centres. LNAT & UCAT Are Booked Separately."}}, {"@type": "Question", "name": "Do Private School Students Have an Advantage?", "acceptedAnswer": {"@type": "Answer", "text": "Most of Oxford's UK Students Come From State Schools: 66.5% in 2025."}}]}, {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Lurnable", "item": "https://lurnable.app"}, {"@type": "ListItem", "position": 2, "name": "Oxford & Cambridge Guide", "item": "https://lurnable.app/oxbridge-guide"}]}];

export default function Page() {
  return (
    <>
      <View />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
    </>
  );
}
