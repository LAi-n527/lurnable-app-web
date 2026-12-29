// Runs on each visit; school data itself is cached daily.
import { RouteFinderPage, routeFinderMetadata } from "@/views/GrammarTools";
export const dynamic = "force-dynamic";
export const metadata = routeFinderMetadata;
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <RouteFinderPage sp={await searchParams} />; }
