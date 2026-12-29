// Drawn at /cuet/subjects/<slug> (see src/proxy.ts). Built on first visit, refreshed daily.
import { SubjectPage, subjectMetadata } from "@/views/CuetListPages";
export const revalidate = 86400;
export const dynamicParams = true;
export async function generateStaticParams() { return []; }
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const { slug } = await params; return subjectMetadata(slug); }
export default async function Page({ params }: P) { const { slug } = await params; return <SubjectPage slug={slug} />; }
