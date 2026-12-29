// Drawn at /post-16/provider/<urn> (see src/proxy.ts). Built on first visit, refreshed daily. Kept out of Google.
import { ProviderPage, providerMetadata } from "@/views/SchoolPages";
export const revalidate = 86400;
export const dynamicParams = true;
export async function generateStaticParams() { return []; }
type P = { params: Promise<{ urn: string }> };
export async function generateMetadata({ params }: P) { const { urn } = await params; return providerMetadata(urn); }
export default async function Page({ params }: P) { const { urn } = await params; return <ProviderPage urn={urn} />; }
