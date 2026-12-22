import type { Metadata } from "next";
import View from "@/views/OxbridgeView";

export const metadata: Metadata = {
  title: { absolute: "Cambridge College Explorer by Subject · Offer Rates by College · Lurnable" },
  description:
    "Cambridge offer rates by college for Medicine, Law, Computer Science, Economics, Engineering and Natural Sciences, plus course-wide rates for every subject. Official 2025 figures. Free.",
  alternates: { canonical: "https://lurnable.app/cambridge-college-selector" },
};

export default function Page() {
  return <View uni="cambridge" />;
}
