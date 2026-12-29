// Drawn at /cuet/family/<slug> (see src/proxy.ts). Built on first visit, refreshed daily.
import { FamilyPage, familyMetadata } from "@/views/CuetListPages";
export const revalidate = 86400;
export const dynamicParams = true;
export async function generateStaticParams() { return []; }
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const { slug } = await params; return familyMetadata(slug); }
export default async function Page({ params }: P) { const { slug } = await params; return <FamilyPage slug={slug} />; }
