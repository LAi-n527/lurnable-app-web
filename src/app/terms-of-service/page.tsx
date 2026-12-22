import type { Metadata } from "next";
import View from "@/views/TermsView";

export const metadata: Metadata = {
  title: { absolute: "Terms of Service \u00b7 Lurnable" },
  description: "The terms and conditions for using Lurnable's websites, free tools, assessments and advisory programmes.",
  alternates: { canonical: "https://lurnable.app/terms-of-service" },
};

export default function Page() {
  return <View />;
}
