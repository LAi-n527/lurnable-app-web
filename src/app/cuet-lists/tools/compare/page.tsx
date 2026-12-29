// Drawn at /cuet/compare (see src/proxy.ts). Runs on each visit; CUET data itself is cached daily.
import { ComparePage, compareMetadata } from "@/views/CuetTools";
export const dynamic = "force-dynamic";
export const metadata = compareMetadata;
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <ComparePage sp={await searchParams} />; }
