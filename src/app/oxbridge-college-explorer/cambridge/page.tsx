import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/OxbridgeView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Cambridge Offer Rates by College & Subject · Lurnable" },
  description:
    "Cambridge offer rates by college for Medicine, Law, Computer Science, Economics, Engineering and Natural Sciences, plus course-wide rates for every subject. Official 2025 figures. Free.",
  alternates: { canonical: "https://lurnable.app/oxbridge-college-explorer/cambridge" },
});

export default function Page() {
  return <View uni="cambridge" />;
}
