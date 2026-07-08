import { UserPlus, CalendarPlus, FileText, Stethoscope } from "lucide-react";
import { QuickActionCard } from "./quick-action-card";

export const quickActions = [
    {
        title: "إضافة مريض",
        description: "تسجيل مريض جديد وإضافة بياناته الأساسية.",
        icon: UserPlus,
    },
    {
        title: "حجز موعد",
        description: "إنشاء موعد جديد للمريض وتحديد وقت الجلسة.",
        icon: CalendarPlus,
    },
    {
        title: "إنشاء تقرير",
        description: "إعداد تقرير عن الجلسة أو حالة المريض.",
        icon: FileText,
    },
    {
        title: "بدء جلسة",
        description: "فتح جلسة حجامة جديدة وتوثيق تفاصيلها.",
        icon: Stethoscope,
    },
];

export function QuickActionsGrid() {
    return (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {quickActions.map((action, i) => (
                <QuickActionCard
                    key={i}
                    title={action.title}
                    description={action.description}
                    icon={action.icon}
                />
            ))}
        </div>
    );
}
