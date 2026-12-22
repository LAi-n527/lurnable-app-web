import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/PolymathsView";

export const metadata: Metadata = withSeo({
  title: { absolute: 'Polymaths · Skills & Exploration Programme' },
  description: 'Polymaths lets young people aged 12+ try real problems across subjects and industries, build skills and earn credentials before choosing a direction. £1,500 a year.',
  alternates: { canonical: 'https://lurnable.app/polymaths' },
});

export default function Page() {
  return <View />;
}
