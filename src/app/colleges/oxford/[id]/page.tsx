import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { withSeo } from "@/lib/seo";
import { COLLEGES } from "@/lib/colleges";
import View, { tc } from "@/views/CollegeProfileView";

// Every Oxford college profile, built at deploy time. Ids match the old app's addresses exactly (56 in all).
export const dynamicParams = false;
export function generateStaticParams() {
  return COLLEGES.oxford.map((c) => ({ id: c.id }));
}

type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { id } = await params;
  const c = COLLEGES.oxford.find((x) => x.id === id);
  if (!c) return {};
  return withSeo({
    title: { absolute: c.n + ", Oxford: Size, Setting & Who It Suits · Lurnable" },
    description: c.n + ", Oxford: " + c.ug.toLocaleString("en-GB") + " undergraduates, " + c.loc + ". " + c.best + " Free college profile & tools.",
    alternates: { canonical: "https://lurnable.app/colleges/oxford/" + c.id },
  });
}

export default async function Page({ params }: P) {
  const { id } = await params;
  const c = COLLEGES.oxford.find((x) => x.id === id);
  if (!c) notFound();
  const ld = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Lurnable", item: "https://lurnable.app" },
      { "@type": "ListItem", position: 2, name: "Oxford Colleges", item: "https://lurnable.app/colleges/oxford" },
      { "@type": "ListItem", position: 3, name: tc(c.n), item: "https://lurnable.app/colleges/oxford/" + c.id },
    ],
  };
  return (
    <>
      <View uni="oxford" c={c} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
