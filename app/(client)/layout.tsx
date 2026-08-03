import AdminSidebar from "@/components/admin-sidebar";
import { DashboardProvider } from "@/components/providers/dashboard-provider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { requireAuthorizedUser } from "@/lib/auth/authorization";
import { getCurrentUser } from "@/lib/auth/user";
import { getArabicDates } from "@/lib/date";
import { ReactNode } from "react";

export default async function AdminLayout({
    children,
}: {
    children: ReactNode;
}) {
    // const user = await getCurrentUser();
    const user = await requireAuthorizedUser();
    const { gregorian, hijri } = getArabicDates();

    return (
        <SidebarProvider>
            <div className="min-h-screen w-full flex bg-background">
                <AdminSidebar user={user} />

                <div className="flex-1 flex flex-col">
                    <DashboardProvider
                        clinicName={user.clinic?.name ?? "عيادة"}
                        hijriDate={"اليوم " + hijri}
                        gregorianDate={"الموافق لـ " + gregorian}
                    >
                        {/* Page content - each page renders its own <AdminTopbar /> */}
                        <main className="flex-1 overflow-auto p-8">
                            {children}
                        </main>
                    </DashboardProvider>
                </div>
            </div>
        </SidebarProvider>
    );
}
