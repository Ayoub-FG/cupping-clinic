import { PatientRow } from "@/components/patients/table/columns";
import { PatientsHeader } from "@/components/patients/header/patients-header";
import { FixedAddPatientButton } from "@/components/patients/fixed-add-patient-button";
import { Section } from "@/components/section";
import { StatsSection } from "@/components/stats-section";
import { AdminTopbar } from "@/components/admin-topbar";
import { getPatients } from "@/services/patients/get-patients";
import { getCurrentUser } from "@/lib/auth/user";
import { PatientsTableToolbar } from "@/components/patients/table/patients-table-toolbar";
import { Gender, Prisma } from "@prisma/client";
import { PatientsList } from "@/components/patients/patients-list";

type PatientsPageProps = {
    searchParams: Promise<{
        search?: string;
        gender?: Gender;
        page?: number;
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
}): Promise<PatientRow[]> {
    console.log("++++++++++++++++++++++++++++++++");
    console.log(gender);
    console.log("++++++++++++++++++++++++++++++++");
    const patients = await getPatients({
        userClinicId: clinicId,
        search,
        gender,
        page,
        limit,
        order,
        orderBy,
    });
    return patients.map((p) => ({ ...p, sessionsCount: 1 }));
}

export default async function PatientsPage({
    searchParams,
}: PatientsPageProps) {
    const params = await searchParams;
    const user = await getCurrentUser();

    const obj = { ...params };
    // Gender
    if (params.gender) {
        console.log("2 +++++++++++");
        let tmp = params.gender!.toUpperCase();
        if (!["MALE", "FEMALE"].includes(tmp)) tmp = "UNSET";
        obj.gender = tmp as Gender;
    }

    const data = await getData({
        clinicId: user.clinicId!,
        ...obj,
    });

    return (
        <div className="relative container mx-auto space-y-8">
            {/* Topbar */}
            <AdminTopbar />

            {/* Header */}
            <PatientsHeader />

            {/* Stats */}
            <Section title="">
                <StatsSection />
            </Section>

            {/* Patients List */}
            <Section title="لائحة المرضى">
                <div className="space-y-4">
                    <PatientsTableToolbar />
                    <PatientsList data={data} />
                </div>
            </Section>

            <FixedAddPatientButton />
        </div>
    );
}
