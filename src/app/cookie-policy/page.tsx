import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/CookiesView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Cookie Policy \u00b7 Lurnable" },
  description: "How Lurnable uses cookies and similar technologies, and how to manage your cookie preferences.",
  alternates: { canonical: "https://lurnable.app/cookie-policy" },
});

export default function Page() {
  return <View />;
}
