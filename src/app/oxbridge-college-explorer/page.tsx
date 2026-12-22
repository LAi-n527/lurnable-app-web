import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/OxbridgeView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Oxford & Cambridge College Explorer by Subject · Lurnable" },
  description:
    "See Oxford's published success rate, interview rate and typical offer for your subject, and how your predicted grades compare. Official figures with sources. Free, no sign-up.",
  alternates: { canonical: "https://lurnable.app/oxbridge-college-explorer" },
});

export default function Page() {
  return <View uni="oxford" />;
}
