import { AdminTopbar } from "@/components/admin-topbar";
import { DashboardContainer } from "@/components/dashboard-container";
import { PageHeader } from "@/components/page-header";
import { NewSessionForm } from "@/components/treatment-sessions/new/new-session-form";
import { getCurrentUser } from "@/lib/auth/user";
import { getDoctors } from "@/services/doctors/get-doctors";
import { getServices } from "@/services/services/get-services";

export const metadata = {
    title: "جلسة جديدة",
};

export default async function NewSessionPage() {
    const user = await getCurrentUser();
    const clinicId = user.clinicId;

    if (!clinicId) {
        return null;
    }

    const [doctors, services] = await Promise.all([
        getDoctors({ userClinicId: clinicId }),
        getServices({ userClinicId: clinicId }),
    ]);

    return (
        <div className="w-full">
            <AdminTopbar />

            <DashboardContainer>
                <div className="relative mx-auto space-y-8 pb-28">
                    <PageHeader
                        title="جلسة جديدة"
                        description="أدخل بيانات المريض والجلسة، ثم ابدأ الجلسة أو احجز موعدًا"
                    />
                    <NewSessionForm doctors={doctors} services={services} />
                </div>
            </DashboardContainer>
        </div>
    );
}
