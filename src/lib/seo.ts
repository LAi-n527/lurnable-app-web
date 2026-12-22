import type { Metadata } from "next";

// Share previews (WhatsApp, LinkedIn, X, Facebook) and search data for every page.
// Each page's own title, description and canonical address are reused, so nothing is written twice.
const SITE = "https://lurnable.app";
const IMAGE = { url: `${SITE}/og.png`, width: 1200, height: 630, alt: "Lurnable · Big Decisions, Made With Real Evidence" };

const text = (t: Metadata["title"]) =>
  typeof t === "string" ? t : t && typeof t === "object" && "absolute" in t ? String(t.absolute) : "Lurnable";

export function withSeo(m: Metadata): Metadata {
  const title = text(m.title);
  const description = m.description ?? undefined;
  const url = String(m.alternates?.canonical ?? SITE);
  return {
    ...m,
    openGraph: { type: "website", siteName: "Lurnable", locale: "en_GB", title, description, url, images: [IMAGE], ...(m.openGraph ?? {}) },
    twitter: { card: "summary_large_image", title, description, images: [IMAGE.url], ...(m.twitter ?? {}) },
  };
}

/** Free tools: a WebApplication (free, works in the browser) and its breadcrumb trail. */
export function toolLd(m: Metadata) {
  const name = text(m.title).split(" · ")[0];
  const url = String(m.alternates?.canonical ?? SITE);
  return [
    {
      "@context": "https://schema.org", "@type": "WebApplication", name, url,
      description: m.description, applicationCategory: "EducationalApplication", operatingSystem: "Any",
      isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
      publisher: { "@type": "Organization", name: "Lurnable Ltd", url: SITE },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Lurnable", item: SITE },
        { "@type": "ListItem", position: 2, name: "Free Tools", item: `${SITE}/games` },
        { "@type": "ListItem", position: 3, name, item: url },
      ],
    },
  ];
}
