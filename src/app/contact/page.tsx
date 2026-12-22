import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/ContactView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Contact Lurnable \u00b7 Talk to Us About Your Next Step" },
  description: "Contact Lurnable: book a free consultation, message us on WhatsApp on +44 7830 850845, or email info@lurnable.com.",
  alternates: { canonical: "https://lurnable.app/contact" },
});

export default function Page() {
  return <View />;
}
