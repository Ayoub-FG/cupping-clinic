import { AdminTopbar } from "@/components/admin-topbar";
import { QuickActionsGrid } from "@/components/dashboard/quick-actions-grid";
import WelcomeCard from "@/components/dashboard/welcome-card";
import { Section } from "@/components/section";
import { StatsSection } from "@/components/stats-section";
import { getCurrentUser } from "@/lib/auth/user";
import { getArabicDates } from "@/lib/date";
import { getDashboardStats } from "@/services/dashboard/get-dashboard-stats";

export default async function DashboardPage() {
    const { gregorian, hijri } = getArabicDates();
    const user = await getCurrentUser();

    const clinicId = user.clinicId;

    if (!clinicId) return;

    const stats = await getDashboardStats({ clinicId });

    return (
        <div className="flex flex-col container space-y-8 w-full">
            <AdminTopbar />

            <WelcomeCard
                name={user?.name}
                hijriDate={"اليوم " + hijri}
                gregorianDate={"الموافق لـ " + gregorian}
            />

            <Section title="آخر الإحصائيات">
                <StatsSection stats={stats} />
            </Section>

            <Section title="إجراءات سريعة">
                <QuickActionsGrid />
            </Section>
        </div>
    );
}
