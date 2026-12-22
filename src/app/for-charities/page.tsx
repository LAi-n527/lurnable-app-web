import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/GoodView";

export const metadata: Metadata = withSeo({
  title: { absolute: 'Lurnable for Good · Free Places & Bursaries' },
  description: "Good guidance shouldn't depend on postcode or income. Free lurnable.ai access for charities, free career assessment places and bursary places on our advisory programmes.",
  alternates: { canonical: 'https://lurnable.app/for-charities' },
});

export default function Page() {
  return <View />;
}
