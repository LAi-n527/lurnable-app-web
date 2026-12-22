import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/PrivacyView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Privacy Policy \u00b7 Lurnable" },
  description: "How Lurnable collects, uses and protects personal data, including children's data, and your rights under UK GDPR.",
  alternates: { canonical: "https://lurnable.app/privacy-policy" },
});

export default function Page() {
  return <View />;
}
