import { PatientsHeader } from "@/components/patients/header/patients-header";
import { FixedAddPatientButton } from "@/components/patients/fixed-add-patient-button";
import { Section } from "@/components/section";
import { StatsSection } from "@/components/stats-section";
import { AdminTopbar } from "@/components/admin-topbar";
import { getPatients } from "@/services/patients/get-patients";
import { getCurrentUser } from "@/lib/auth/user";
import { PatientsTableToolbar } from "@/components/patients/table/patients-table-toolbar";
import { Gender, Prisma } from "@prisma/client";
import { getDashboardStats } from "@/services/dashboard/get-dashboard-stats";
import { PaginatedResult } from "@/lib/types/pagination";
import { PatientDto } from "@/lib/dtos/patient";
import { toPatientDto } from "@/lib/dtos/mappers/patient";
import { PatientsTable } from "@/components/patients/table/patients-table";

type PatientsPageProps = {
    searchParams: Promise<{
        search?: string;
        gender?: Gender;
        page?: string;
    }>;
};

async function getData({
    clinicId,
    search,
    gender,
    page,
    limit,
    order,
    orderBy,
}: {
    clinicId: string;
    search?: string;
    order?: Prisma.SortOrder;
    orderBy?: "firstName" | "lastName" | "createdAt" | "updatedAt";
    gender?: Gender;
    page?: number;
    limit?: number;
}): Promise<PaginatedResult<PatientDto>> {
    const result = await getPatients({
        userClinicId: clinicId,
        search,
        gender,
        page,
        limit,
        order,
        orderBy,
    });
    return { ...result, data: result.data.map((p) => toPatientDto(p)) };
}

export default async function PatientsPage({
    searchParams,
}: PatientsPageProps) {
    const params = await searchParams;
    const user = await getCurrentUser();

    const page = Math.max(1, Number(params.page) || 1);

    const result = await getData({
        clinicId: user.clinicId!,
        search: params.search,
        gender: params.gender,
        page,
    });

    const clinicId = user.clinicId;

    if (!clinicId) return;
    const stats = await getDashboardStats({ clinicId });

    return (
        <div className="relative container mx-auto space-y-8">
            {/* Topbar */}
            <AdminTopbar />

            {/* Header */}
            <PatientsHeader />

            {/* Stats */}
            <Section title="">
                <StatsSection stats={stats} />
            </Section>

            {/* Patients List */}
            <Section title="لائحة المرضى">
                <div className="space-y-4">
                    {/* <PatientsTableToolbar /> */}
                    {/* <PatientsList
                        data={data.map((p) => ({ ...p, sessionsCount: 1 }))}
                    /> */}

                    <PatientsTable result={result} />
                </div>
            </Section>

            <FixedAddPatientButton />
        </div>
    );
}
