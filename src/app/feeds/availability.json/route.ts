import { PRODUCTS } from "@/lib/catalogue";
import { atlasLive, feed } from "@/lib/feeds";

// Can it be bought now? on_sale | waitlist | open_for_enquiries | unknown (could not check: link to the page, show no Buy wording).
export const dynamic = "force-dynamic";
export async function GET() {
  const atlas = await atlasLive();
  return feed(PRODUCTS.map((p) => ({
    product_id: p.id, name: p.name,
    status: p.id === "atlas" || p.id === "full" ? atlas[p.id].state : "open_for_enquiries",
    action_url: p.action_url, page_url: p.page_url,
  })));
}
