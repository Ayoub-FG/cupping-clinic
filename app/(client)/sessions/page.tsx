import { AdminTopbar } from "@/components/admin-topbar";
import { DashboardContainer } from "@/components/dashboard-container";
import { Section } from "@/components/section";
import { CreateSessionFloatingButton } from "@/components/treatment-sessions/create-session-floating-button";
import { SessionsHeader } from "@/components/treatment-sessions/header/sessions-header";
import { TreatmentSessionsTableSkeleton } from "@/components/treatment-sessions/table/treatment-sessions-table";
import { TreatmentSessionsTableServer } from "@/components/treatment-sessions/table/treatment-sessions-table-server";
import { getCurrentUser } from "@/lib/auth/user";
import { Prisma } from "@prisma/client";
import { Suspense } from "react";

export const metadata = {
    title: "الجلسات",
};

type SessionsPageProps = {
    searchParams: Promise<{
        search?: string;
        limit?: string;
        orderBy?: "createdAt" | "updatedAt";
        order?: Prisma.SortOrder;
        page?: string;
    }>;
};

export default async function SessionsPage({
    searchParams,
}: SessionsPageProps) {
    const user = await getCurrentUser();
    const userClinicId = user.clinicId;

    if (!userClinicId) {
        return;
    }

    // Set up params
    const params = await searchParams;
    const page = Math.max(1, Number(params.page) || 1);
    const limit = params.limit ? Number(params.limit) : undefined;

    return (
        <div className="w-full">
            <AdminTopbar />

            <DashboardContainer>
                <div className="relative mx-auto space-y-8">
                    <SessionsHeader />

                    {/* Treatment Sessions List */}
                    <Section title="لائحة الجلسات">
                        <Suspense fallback={<TreatmentSessionsTableSkeleton />}>
                            <TreatmentSessionsTableServer
                                clinicId={userClinicId}
                                page={page}
                                limit={limit}
                                order={params.order}
                                search={params.search}
                                orderBy={params.orderBy}
                            />
                        </Suspense>
                    </Section>

                    {/* Floating Button */}
                    <CreateSessionFloatingButton />
                </div>
            </DashboardContainer>
        </div>
    );
}
