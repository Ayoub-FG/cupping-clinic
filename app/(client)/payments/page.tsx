import { AdminTopbar } from "@/components/admin-topbar";
import { DashboardContainer } from "@/components/dashboard-container";
import { PaymentsTableSkeleton } from "@/components/payments/table/payments-table";
import { PaymentsTableServer } from "@/components/payments/table/payments-table-server";
import { Section } from "@/components/section";
import { getCurrentUser } from "@/lib/auth/user";
import { Suspense } from "react";

export const metadata = {
    title: "عمليات الدفع",
};

export default async function PaymentsPage() {
    const user = await getCurrentUser();
    const clinicId = user.clinicId;

    if (!clinicId) return;

    return (
        <div className="w-full">
            <AdminTopbar />

            <DashboardContainer>
                <div className="mx-auto space-y-8">
                    {/* Payments List */}
                    <Section title="لائحة عمليات الدفع">
                        <Suspense fallback={<PaymentsTableSkeleton />}>
                            <PaymentsTableServer clinicId={clinicId} />
                        </Suspense>
                    </Section>
                </div>
            </DashboardContainer>
        </div>
    );
}
