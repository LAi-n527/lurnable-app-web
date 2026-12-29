// Runs on each visit; school data itself is cached daily.
import { GrammarComparePage, compareMetadata } from "@/views/GrammarTools";
export const dynamic = "force-dynamic";
export const metadata = compareMetadata;
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <GrammarComparePage sp={await searchParams} />; }
