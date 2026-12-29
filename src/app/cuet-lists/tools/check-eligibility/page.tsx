// Drawn at /cuet/check-eligibility (see src/proxy.ts). Runs on each visit; CUET data itself is cached daily.
import { FinderPage, finderMetadata } from "@/views/CuetTools";
export const dynamic = "force-dynamic";
export const metadata = finderMetadata;
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <FinderPage sp={await searchParams} />; }
