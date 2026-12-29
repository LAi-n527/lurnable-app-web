// Drawn at /grammar-schools/<name-urn> (see src/proxy.ts). Built on first visit, refreshed daily.
import { GrammarProfile, grammarMetadata } from "@/views/SchoolPages";
export const revalidate = 86400;
export const dynamicParams = true;
export async function generateStaticParams() { return []; }
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const { slug } = await params; return grammarMetadata(slug); }
export default async function Page({ params }: P) { const { slug } = await params; return <GrammarProfile slug={slug} />; }
