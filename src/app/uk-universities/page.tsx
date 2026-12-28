import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/UkUniversitiesView";

// Google showed the old page about 4,000 times in three months with almost no clicks: the title and
// description now say exactly what the page answers (Russell Group list, 2027 top five, UCAS deadline).
export const metadata: Metadata = withSeo({
  title: { absolute: "UK Universities 2027: Russell Group & League Tables · Lurnable" },
  description: "All 24 Russell Group universities, the 2027 top five from the Complete University Guide, Guardian & Times side by side, and the 13 January 2027 UCAS deadline.",
  alternates: { canonical: "https://lurnable.app/uk-universities" },
});

const LD = [{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What Is the Russell Group?", "acceptedAnswer": {"@type": "Answer", "text": "A Group of 24 Research-Intensive UK Universities. Membership Says a Lot About Research, Less About Your Course."}}, {"@type": "Question", "name": "Is a Russell Group University Always the Better Choice?", "acceptedAnswer": {"@type": "Answer", "text": "No. St Andrews Is in the Top Five of All Three 2027 UK Guides & Isn't a Member. Compare the Course, Not Just the Name."}}, {"@type": "Question", "name": "When Is the UCAS Deadline for 2027 Entry?", "acceptedAnswer": {"@type": "Answer", "text": "18:00 UK Time on 13 January 2027 for Most Courses. Apply by Then & Universities Must Consider You Equally. You Can Still Apply Later for Many Courses: Directly Until 30 June, Then Through Clearing. Oxford, Cambridge, Medicine, Dentistry & Veterinary Courses Had an Earlier Date, 15 October 2026."}}, {"@type": "Question", "name": "Should I Choose the Course or the University First?", "acceptedAnswer": {"@type": "Answer", "text": "Usually the Course. It Shapes What You Study Every Week & Which Careers Open Up Afterwards."}}, {"@type": "Question", "name": "Why Do the League Tables Disagree?", "acceptedAnswer": {"@type": "Answer", "text": "Each Guide Weighs Different Things, Such as Student Satisfaction, Entry Grades, Research & Graduate Jobs. Check the Measures That Matter to You."}}]}, {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Lurnable", "item": "https://lurnable.app"}, {"@type": "ListItem", "position": 2, "name": "UK Universities", "item": "https://lurnable.app/uk-universities"}]}];

export default function Page() {
  return (
    <>
      <View />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
    </>
  );
}
