import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/AdvisoryView";

export const metadata: Metadata = withSeo({
  title: { absolute: 'Advisory Programmes · Polymaths, UCP & UEP' },
  description: 'Online advisory programmes with an experienced advisor alongside your child: Polymaths (ages 12+), UCP (ages 13+) and UEP (ages 15+). Prices shown up front.',
  alternates: { canonical: 'https://lurnable.app/advisory' },
});

export default function Page() {
  return <View />;
}
