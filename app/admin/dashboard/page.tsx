import Header from "@/components/dashboard/header";
import { StatsSection } from "@/components/dashboard/stats-section";
import WelcomeCard from "@/components/dashboard/welcome-card";
import { QuickActionsGrid } from "@/components/dashboard/quick-actions-grid";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { getCurrentUser } from "@/lib/auth/user";
import { getArabicDates } from "@/lib/date";
import { Section } from "@/components/dashboard/section";

export default async function DashboardPage() {
    const { gregorian, hijri } = getArabicDates();
    const user = await getCurrentUser();

    return (
        <div className="flex flex-col space-y-8 w-full p-4">
            {/* Header */}
            <Header
                hijriDate={"اليوم " + hijri}
                gregorianDate={"الموافق لـ " + gregorian}
                // onSearch={(value) => console.log("search:", value)}
                sidebarTrigger={<SidebarTrigger />}
            />

            {/* Welcome + Date*/}
            <WelcomeCard
                name={user?.name}
                hijriDate={"اليوم " + hijri}
                gregorianDate={"الموافق لـ " + gregorian}
            />

            {/* Stats Cards Section */}
            <Section title="آخر الإحصائيات">
                <StatsSection />
            </Section>

            {/* Quick Actions */}
            <Section title="إجراءات سريعة">
                <QuickActionsGrid />
            </Section>

            <div className="">
                {/* <QuickActionCard
                    title="إضافة مريض"
                    description="إضافة مريض جديد"
                    icon={Plus}
                /> */}

                {/* <QuickActionsGrid /> */}
            </div>
        </div>
    );
}
