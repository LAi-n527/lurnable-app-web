import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/MainView";

export const metadata: Metadata = withSeo({
  title: { absolute: 'Lurnable · Big Decisions, Made With Real Evidence' },
  description: 'Career assessments, advisory programmes and free tools that help families choose subjects, courses, universities and careers with real evidence. Since 2005.',
  alternates: { canonical: 'https://lurnable.app/' },
});

export default function Page() {
  return <View />;
}
