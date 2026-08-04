import { getDashboardStats } from "@/services/dashboard/get-dashboard-stats";
import { StatsSection } from "./stats-section";

export async function StatsSectionServer({ clinicId }: { clinicId: string }) {
    if (!clinicId) return;
    const now = new Date();
    const stats = await getDashboardStats({ clinicId, now });

    return <StatsSection stats={stats} />;
}
