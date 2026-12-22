import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/UEPView";

export const metadata: Metadata = withSeo({
  title: { absolute: 'UEP · Ultimate Education Pathway' },
  description: 'UEP helps students aged 15+ build a Signature Project, a stronger profile and university applications that sound like them. From £1,500 a year.',
  alternates: { canonical: 'https://lurnable.app/uep' },
});

export default function Page() {
  return <View />;
}
