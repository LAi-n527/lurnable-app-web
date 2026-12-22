import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/ToolsView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Free Tools for Careers, Universities & Study Abroad · Lurnable" },
  description:
    "Free tools for every big education decision: careers & subjects, university admissions, Oxford & Cambridge, medicine, money and studying abroad. No sign-up.",
  alternates: { canonical: "https://lurnable.app/games" },
});

export default function Page() {
  return <View />;
}
