import { Banknote, CalendarDays, CalendarRange, Users } from "lucide-react";
import StatsCard, { StatsCardSkeleton } from "./dashboard/stats-card";
import { getDashboardStats } from "@/services/dashboard/get-dashboard-stats";

type DashboardStats = Awaited<ReturnType<typeof getDashboardStats>>;
interface StatsSectionProps {
    stats: DashboardStats;
}

export const StatsSection = ({ stats }: StatsSectionProps) => {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard
                title="إجمالي المرضى"
                icon={Users}
                value={stats.totalPatients.value}
                trend={stats.totalPatients.change ?? undefined}
            />

            <StatsCard
                title="إيرادات الشهر"
                icon={Banknote}
                value={stats.monthRevenue.value}
                suffix="دج"
                trend={stats.monthRevenue.change ?? undefined}
            />
            <StatsCard
                title="حصص اليوم"
                icon={CalendarDays}
                value={stats.todaySessions.value}
                trend={stats.todaySessions.change ?? undefined}
            />
            <StatsCard
                title="حصص الشهر"
                icon={CalendarRange}
                value={stats.monthSessions.value}
                trend={stats.monthSessions.change ?? undefined}
            />
        </div>
    );
};

export const StatsSectionSkeleton = () => {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
        </div>
    );
};
