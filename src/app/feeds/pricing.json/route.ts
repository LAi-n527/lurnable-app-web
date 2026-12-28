import { PRODUCTS } from "@/lib/catalogue";
import { atlasLive, feed, programmePrices } from "@/lib/feeds";

// Current prices. Atlas has fixed local prices; programmes are charged in GBP. `promotions` is empty until one is approved.
export const dynamic = "force-dynamic";
export async function GET() {
  const atlas = await atlasLive();
  return feed(PRODUCTS.map((p) => p.id === "atlas" || p.id === "full"
    ? { product_id: p.id, name: p.name, charged_in: "local", price_source: atlas[p.id].live ? "live" : "catalogue",
        prices: atlas[p.id].prices.map((m) => ({ label: "One Payment", per: "assessment", ...m })) }
    : { product_id: p.id, name: p.name, charged_in: "GBP", price_source: "catalogue", prices: programmePrices(p.id) }),
  { currency_rule: "Atlas: GB → GBP, IN → INR, AE → AED, euro area → EUR, everywhere else → USD.", promotions: [] });
}
