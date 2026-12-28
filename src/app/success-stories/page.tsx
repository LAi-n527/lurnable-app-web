import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/ImpactView";

export const metadata: Metadata = withSeo({
  title: { absolute: 'Impact & Outcomes · Offers From Top Universities Worldwide' },
  description: 'Where Lurnable students have received offers, the books and projects they have published, and what families say. Guiding education decisions since 2005.',
  alternates: { canonical: 'https://lurnable.app/success-stories' },
});

export default function Page() {
  return <View />;
}
