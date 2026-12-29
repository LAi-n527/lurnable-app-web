// Drawn at /cuet/universities (see src/proxy.ts). Refreshed daily.
import { UniversitiesPage, universitiesMetadata } from "@/views/CuetListPages";
export const dynamic = "force-dynamic";
export const metadata = universitiesMetadata;
export default function Page() { return <UniversitiesPage />; }
