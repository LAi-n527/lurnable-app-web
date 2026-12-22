import type { Metadata } from "next";
import View from "@/views/AtlasView";

export const metadata: Metadata = {
  title: { absolute: 'Career Assessments · Lurnable Atlas' },
  description: "Know your child's strengths before they choose. Career assessments for one decision or all four: careers, subjects, courses & universities, and where to study. Join the waitlist.",
  alternates: { canonical: 'https://lurnable.app/career-assessments' },
};

export default function Page() {
  return <View />;
}
