// Drawn at /cuet/paper-planner (see src/proxy.ts). Runs on each visit; CUET data itself is cached daily.
import { PlannerPage, plannerMetadata } from "@/views/CuetTools";
export const dynamic = "force-dynamic";
export const metadata = plannerMetadata;
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <PlannerPage sp={await searchParams} />; }
