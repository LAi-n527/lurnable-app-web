import type { Metadata } from "next";
import View from "@/views/OxbridgeView";

export const metadata: Metadata = {
  title: { absolute: "Oxford College Explorer by Subject · Success Rates & Offers · Lurnable" },
  description:
    "See Oxford's published success rate, interview rate and typical offer for your subject, and how your predicted grades compare. Official figures with sources. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/oxford-college-selector" },
};

export default function Page() {
  return <View uni="oxford" />;
}
