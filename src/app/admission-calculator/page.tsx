import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/AdmissionView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Admission Chances Calculator: What Are My Chances of Getting In? · Lurnable" },
  description:
    "Free admission chances calculator: check your predicted grades against published offers and success rates for Oxford, Cambridge, LSE and Imperial, plus Medicine, the Ivy League, IIT and IIM.",
  alternates: { canonical: "https://lurnable.app/admission-calculator" },
});

export default function Page() {
  return <View />;
}
