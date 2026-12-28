import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/ClearingView";

// Google showed the old page about 4,000 times in three months with almost no clicks (it still said 2026):
// the title and description now lead with the 2027 dates searchers want.
export const metadata: Metadata = withSeo({
  title: { absolute: "Clearing 2027: Key Dates & How It Works · Lurnable" },
  description: "UCAS Clearing 2027 opens on 2 July. A-level results day is 12 August 2027. All the key dates, how Clearing works step by step and a results-day checklist.",
  alternates: { canonical: "https://lurnable.app/clearing" },
});

const LD = [{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Is Clearing?", "acceptedAnswer": {"@type": "Answer", "text": "How Universities Fill Places Still Open After Results. Students Without a Confirmed Place Apply Directly to Those Courses."}}, {"@type": "Question", "name": "When Does Clearing 2027 Open & Close?", "acceptedAnswer": {"@type": "Answer", "text": "It Opens on 2 July 2027. The Last Date to Add a Clearing Choice Is 18 October 2027."}}, {"@type": "Question", "name": "Can I Use Clearing if I Haven't Applied Yet?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Applications Sent After 30 June 2027 Go Straight Into Clearing. The Last Date for 2027 Applications Is 23 September."}}, {"@type": "Question", "name": "When Is A-Level Results Day 2027?", "acceptedAnswer": {"@type": "Answer", "text": "Thursday 12 August 2027. Scottish Results Come Out on 10 August 2027."}}, {"@type": "Question", "name": "Should I Wait Until October?", "acceptedAnswer": {"@type": "Answer", "text": "No. The Best Places Usually Go Soon After Results Day, So Be Ready on the Day."}}]}, {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Lurnable", "item": "https://lurnable.app"}, {"@type": "ListItem", "position": 2, "name": "Clearing 2027", "item": "https://lurnable.app/clearing"}]}];

export default function Page() {
  return (
    <>
      <View />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
    </>
  );
}
