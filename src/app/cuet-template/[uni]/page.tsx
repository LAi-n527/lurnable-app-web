// Drawn at /cuet/university/<slug> (see src/proxy.ts). Built on first visit, refreshed daily.
import { UniPage, uniMetadata } from "@/views/CuetPages";
export const revalidate = 86400;
export const dynamicParams = true;
export async function generateStaticParams() { return []; }
type P = { params: Promise<{ uni: string }> };
export async function generateMetadata({ params }: P) { const { uni } = await params; return uniMetadata(uni); }
export default async function Page({ params }: P) { const { uni } = await params; return <UniPage u={uni} />; }
