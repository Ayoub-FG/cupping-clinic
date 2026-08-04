import { PatientsHeader } from "@/components/patients/header/patients-header";
import { FixedAddPatientButton } from "@/components/patients/fixed-add-patient-button";
import { Section } from "@/components/section";
import { StatsSectionSkeleton } from "@/components/stats-section";
import { AdminTopbar } from "@/components/admin-topbar";
import { getCurrentUser } from "@/lib/auth/user";
import { Suspense } from "react";
import { StatsSectionServer } from "@/components/stats-section-server";
import { PatientsTableServer } from "@/components/patients/table/patients-table-server";
import { PatientsTableSkeleton } from "@/components/patients/table/patients-table";
import { Gender } from "@/lib/types/gender";

export const metadata = {
    title: "المرضى",
};

type PatientsPageProps = {
    searchParams: Promise<{
        search?: string;
        gender?: string;
        page?: string;
    }>;
};

export default async function PatientsPage({
    searchParams,
}: PatientsPageProps) {
    const params = await searchParams;
    const user = await getCurrentUser();

    const page = Math.max(1, Number(params.page) || 1);
    const gender = params.gender
        ? params.gender.toLowerCase() === "male"
            ? Gender.MALE
            : Gender.FEMALE
        : undefined;

    const clinicId = user.clinicId;

    if (!clinicId) return;
    // const stats = await getDashboardStats({ clinicId });

    return (
        <div className="relative container mx-auto space-y-8">
            {/* Topbar */}
            <AdminTopbar />

            {/* Header */}
            <PatientsHeader />

            {/* Stats */}
            <Section title="">
                <Suspense fallback={<StatsSectionSkeleton />}>
                    <StatsSectionServer clinicId={clinicId} />
                </Suspense>
            </Section>

            {/* Patients List */}
            <Section title="لائحة المرضى">
                <Suspense fallback={<PatientsTableSkeleton />}>
                    <PatientsTableServer
                        clinicId={user.clinicId!}
                        search={params.search}
                        gender={gender}
                        page={page}
                    />
                </Suspense>
            </Section>

            <FixedAddPatientButton />
        </div>
    );
}
