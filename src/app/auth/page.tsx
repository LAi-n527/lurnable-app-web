import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/AuthView";

// The sign-in door, restyled (Nithya, 23 Dec 2026). Google sign-in itself still runs on the old app.
export const metadata: Metadata = withSeo({
  title: { absolute: "Sign In · Lurnable" },
  description: "Sign in to Lurnable with Google to see your saved tools, shortlist and Atlas report.",
  alternates: { canonical: "https://lurnable.app/auth" },
  robots: { index: false, follow: true },
});

export default function Page() {
  return <View />;
}
