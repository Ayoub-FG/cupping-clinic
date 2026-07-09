import { Banknote, CalendarDays, CalendarRange, Users } from "lucide-react";
import StatsCard from "./dashboard/stats-card";

export const StatsSection = () => {
    return (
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
                suffix="دج"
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
    );
};
