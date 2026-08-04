import { AdminTopbar } from "@/components/admin-topbar";
import { QuickActionsGrid } from "@/components/dashboard/quick-actions-grid";
import WelcomeCard from "@/components/dashboard/welcome-card";
import { Section } from "@/components/section";
import { StatsSectionSkeleton } from "@/components/stats-section";
import { StatsSectionServer } from "@/components/stats-section-server";
import { getCurrentUser } from "@/lib/auth/user";
import { getArabicDates } from "@/lib/date";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata = {
    title: "لوحة التحكم",
};

export default async function DashboardPage() {
    await connection();
    const { gregorian, hijri } = getArabicDates(new Date());
    const user = await getCurrentUser();

    const clinicId = user.clinicId;

    if (!clinicId) return;

    // const stats = await getDashboardStats({ clinicId });

    return (
        <div className="flex flex-col container space-y-8 w-full">
            <AdminTopbar />

            <WelcomeCard
                name={user?.name}
                hijriDate={"اليوم " + hijri}
                gregorianDate={"الموافق لـ " + gregorian}
            />

            {/* <Section title="آخر الإحصائيات">
                <StatsSection stats={stats} />
            </Section> */}

            {/* Stats */}
            <Section title="آخر الإحصائيات">
                {/* <StatsSection stats={stats} /> */}
                <Suspense fallback={<StatsSectionSkeleton />}>
                    <StatsSectionServer clinicId={clinicId} />
                </Suspense>
            </Section>

            <Section title="إجراءات سريعة">
                <QuickActionsGrid />
            </Section>
        </div>
    );
}
