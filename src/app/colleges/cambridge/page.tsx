import type { Metadata } from "next";
import { withSeo, toolLd } from "@/lib/seo";
import View from "@/views/CambridgeCollegesView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Cambridge College Profiles \u00b7 What Is Each Cambridge College Really Like? \u00b7 Lurnable" },
  description: "Browse every Cambridge undergraduate college: setting, size and who it suits, with a full profile for each. Free.",
  alternates: { canonical: "https://lurnable.app/colleges/cambridge" },
});

const faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How Many Undergraduate Colleges Are There?", "acceptedAnswer": {"@type": "Answer", "text": "26 Accept Undergraduates Through the Standard Route."}}, {"@type": "Question", "name": "Does My College Choice Matter?", "acceptedAnswer": {"@type": "Answer", "text": "Less Than You Think. Strong Applicants Are Often Placed Elsewhere, & Open Applications Are Welcome."}}, {"@type": "Question", "name": "Are All Colleges the Same for Teaching?", "acceptedAnswer": {"@type": "Answer", "text": "Your Department Teaches Your Course; Your College Adds Tutorials or Supervisions, Housing & Community."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />
      <View />
    </>
  );
}
