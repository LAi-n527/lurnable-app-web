"use client";
// Atlas sale state on the Career Assessments page.
// Buy shows for a product only when lurnable.ai says it's available; otherwise Join the Waitlist.
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

type Money = { amount_minor: number; currency: string };
type Product = { id: "atlas" | "full"; name: string; amount_minor: number; currency: string; available: boolean; local?: Money };

let cache: Promise<Product[]> | null = null;
function products(): Promise<Product[]> {
  cache ??= fetch("/api/atlas/availability")
    .then((r) => (r.ok ? r.json() : { products: [] }))
    .then((j) => (Array.isArray(j.products) ? j.products : []))
    .catch(() => []);
  return cache;
}

function useProducts() {
  const [list, setList] = useState<Product[] | null>(null);
  useEffect(() => { products().then(setList); }, []);
  return list;
}

// The price charged: the local amount lurnable.ai set for the visitor's country (£49, ₹5,000, $49, AED 199, €49).
const SYMBOL: Record<string, string> = { GBP: "£", INR: "₹", USD: "$", EUR: "€", AED: "AED " };
const money = (p: Product) => {
  const m = p.local ?? { amount_minor: p.amount_minor, currency: p.currency };
  const v = m.amount_minor / 100;
  const n = v.toLocaleString(m.currency === "INR" ? "en-IN" : "en-GB", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
  return (SYMBOL[m.currency] ?? m.currency + " ") + n;
};

async function checkout(product: string): Promise<string | null> {
  const r = await fetch("/api/atlas/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ product }),
  });
  const j = await r.json().catch(() => ({}));
  if (j.checkout_url) { location.href = j.checkout_url; return null; }
  if (j.signin_url) { location.href = j.signin_url; return null; }
  return "We Couldn't Start the Payment. Please Try Again, or Message Us on WhatsApp.";
}

const BTN: CSSProperties = { display: "block", width: "100%", boxSizing: "border-box", border: 0, borderRadius: 12, padding: "14px 18px", font: "800 16px Figtree,system-ui,sans-serif", textAlign: "center", cursor: "pointer", marginTop: 18 };

/** Buy button for one product, or Join the Waitlist when it isn't available. */
export function AtlasBuy({ product, style }: { product: "atlas" | "full"; style?: CSSProperties }) {
  const list = useProducts();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const p = list?.find((x) => x.id === product && x.available);

  // Back from Google sign-in with ?buy=<product>: carry on to payment once.
  useEffect(() => {
    if (!p) return;
    const q = new URLSearchParams(location.search);
    if (q.get("buy") !== product) return;
    q.delete("buy");
    history.replaceState(null, "", location.pathname + (q.size ? `?${q}` : "") + location.hash);
    setBusy(true);
    checkout(product).then((e) => { if (e) { setErr(e); setBusy(false); } });
  }, [p, product]);

  if (!p) {
    return <a href="#waitlist" style={{ ...BTN, background: "#1e174d", color: "#fff", ...style }}>Join the Waitlist</a>;
  }
  const label = product === "full" ? "Buy Full Atlas" : "Buy Lurnable Atlas";
  return (
    <div>
      <button
        type="button"
        disabled={busy}
        onClick={async () => { setBusy(true); setErr(""); const e = await checkout(product); if (e) { setErr(e); setBusy(false); } }}
        style={{ ...BTN, background: product === "full" ? "#c8f560" : "#1e174d", color: product === "full" ? "#1e174d" : "#fff", opacity: busy ? 0.7 : 1, ...style }}
      >
        {busy ? "Taking You to Payment…" : `${label} · ${money(p)}`}
      </button>
      <div style={{ fontSize: 13, color: "#6b6690", marginTop: 8, textAlign: "center" }}>Sign In With Google, Then Pay Securely by Card.</div>
      {err && <div role="alert" style={{ fontSize: 14, color: "#b42318", marginTop: 8 }}>{err}</div>}
    </div>
  );
}

/** Shows its children only in one sale state: "soon" (nothing on sale), "sale" (something on sale), "bought" (back from payment). */
export function AtlasWhen({ when, children }: { when: "soon" | "sale" | "bought"; children: ReactNode }) {
  const list = useProducts();
  const [bought, setBought] = useState(false);
  useEffect(() => { setBought(new URLSearchParams(location.search).has("bought")); }, []);
  if (list === null && !bought) return null; // wait for the sale state, so nothing flickers
  const onSale = !!list?.some((p) => p.available);
  const state = bought ? "bought" : onSale ? "sale" : "soon";
  if (state !== when) return null;
  return <>{children}</>;
}
