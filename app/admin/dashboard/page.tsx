import { AdminTopbar } from "@/components/admin-topbar";
import { QuickActionsGrid } from "@/components/dashboard/quick-actions-grid";
import WelcomeCard from "@/components/dashboard/welcome-card";
import { Section } from "@/components/section";
import { StatsSection } from "@/components/stats-section";
import { getCurrentUser } from "@/lib/auth/user";
import { getArabicDates } from "@/lib/date";

export default async function DashboardPage() {
    const { gregorian, hijri } = getArabicDates();
    const user = await getCurrentUser();

    return (
        <div className="flex flex-col container space-y-8 w-full">
            <AdminTopbar />

            <WelcomeCard
                name={user?.name}
                hijriDate={"اليوم " + hijri}
                gregorianDate={"الموافق لـ " + gregorian}
            />

            <Section title="آخر الإحصائيات">
                <StatsSection />
            </Section>

            <Section title="إجراءات سريعة">
                <QuickActionsGrid />
            </Section>
        </div>
    );
}
