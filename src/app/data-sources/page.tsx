import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/DataSourcesView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Data Sources & Evidence Method \u00b7 Lurnable" },
  description: "The official sources behind Lurnable's free tools: what each tool uses, the cycle it covers and how we keep it current.",
  alternates: { canonical: "https://lurnable.app/data-sources" },
});

export default function Page() {
  return <View />;
}
