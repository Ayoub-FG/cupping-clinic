import StatsCard from "@/components/dashboard/stats-card";
import DateCard from "@/components/date-card";
import QuickActionsGrid from "@/components/quick-actions-grid";
import { Banknote, CalendarDays, CalendarRange, Users } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="flex flex-col space-y-4 w-full p-4">
            {/* Welcome + Date*/}
            <div className="flex-1 flex flex-col sm:flex-row sm:justify-between items-center p-2">
                <div>
                    <div>
                        أهلا <span className="font-bold">حمزة</span>،
                    </div>
                    <div>
                        مرحبا بك في{" "}
                        <span className="font-bold">مركز الشفاء</span>
                    </div>
                </div>

                <DateCard />
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatsCard
                    title="إجمالي المرضى"
                    icon={Users}
                    value={225}
                    trend={0}
                />
                <StatsCard
                    title="إيرادات الشهر"
                    icon={Banknote}
                    value={21000}
                    trend={0.36}
                />
                <StatsCard
                    title="حصص اليوم"
                    icon={CalendarDays}
                    value={3}
                    trend={-0.25}
                />
                <StatsCard title="حصص الشهر" icon={CalendarRange} value={118} />
            </div>

            {/* Quick Actions */}
            <div className="">
                <QuickActionsGrid />
            </div>
        </div>
    );
}
