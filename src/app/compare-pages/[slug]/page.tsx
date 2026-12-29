// Drawn at /compare/<a>-vs-<b> for the match-ups in src/lib/uniCompare.ts (see src/proxy.ts).
import { PAIRS } from "@/lib/uniCompare";
import { ComparePairPage, compareMeta } from "@/views/UniComparePage";
export const dynamicParams = false;
export function generateStaticParams() { return PAIRS.map((p) => ({ slug: p.slug })); }
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const { slug } = await params; return compareMeta(slug); }
export default async function Page({ params }: P) { const { slug } = await params; return <ComparePairPage slug={slug} />; }
