import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/WorthView";

export const metadata: Metadata = withSeo({
  title: { absolute: "University ROI Calculator · Is My Degree Worth It? Earnings by Subject · Lurnable" },
  description:
    "Typical UK graduate earnings five years after graduating, by subject, with 2026–27 tuition fees and your monthly student loan repayment. Official government figures. Free.",
  alternates: { canonical: "https://lurnable.app/university-roi" },
});

export default function Page() {
  return <View />;
}
