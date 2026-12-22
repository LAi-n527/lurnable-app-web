import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/UCPView";

export const metadata: Metadata = withSeo({
  title: { absolute: 'UCP · Ultimate Career Pathway' },
  description: 'UCP helps teenagers aged 13+ decide on careers, subjects and courses they can explain, with an advisor over 12+ weeks. £950.',
  alternates: { canonical: 'https://lurnable.app/ucp' },
});

export default function Page() {
  return <View />;
}
