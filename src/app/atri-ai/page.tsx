import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/AtriView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Meet Atri, Lurnable's AI Coach · Lurnable" },
  description: "Atri is Lurnable's AI coach for education and career decisions. Ask about career assessments, advisory programmes and free tools, and find your next step.",
  alternates: { canonical: "https://lurnable.app/atri-ai" },
});

export default function Page() {
  return <View />;
}
