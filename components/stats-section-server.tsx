import { getDashboardStats } from "@/services/dashboard/get-dashboard-stats";
import { StatsSection } from "./stats-section";

export async function StatsSectionServer({ clinicId }: { clinicId: string }) {
    if (!clinicId) return;
    const stats = await getDashboardStats({ clinicId });

    return <StatsSection stats={stats} />;
}
