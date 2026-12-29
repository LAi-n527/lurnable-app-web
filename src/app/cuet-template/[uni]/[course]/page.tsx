// Drawn at /cuet/<university>/<course> (see src/proxy.ts). Built on first visit, refreshed daily.
import { CoursePage, courseMetadata } from "@/views/CuetPages";
export const revalidate = 86400;
export const dynamicParams = true;
export async function generateStaticParams() { return []; }
type P = { params: Promise<{ uni: string; course: string }> };
export async function generateMetadata({ params }: P) { const { uni, course } = await params; return courseMetadata(uni, course); }
export default async function Page({ params }: P) { const { uni, course } = await params; return <CoursePage u={uni} c={course} />; }
