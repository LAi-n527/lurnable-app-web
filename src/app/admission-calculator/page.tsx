import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/AdmissionView";

export const metadata: Metadata = withSeo({
  title: { absolute: "Admission Chances Calculator · Find the Right Tool for Your University · Lurnable" },
  description:
    "Admission chances for Oxford, Cambridge, LSE, Imperial, Medicine, the Ivy League, IIT and IIM: pick where you're applying and use the free tool built for it, with published figures.",
  alternates: { canonical: "https://lurnable.app/admission-calculator" },
});

export default function Page() {
  return <View />;
}
