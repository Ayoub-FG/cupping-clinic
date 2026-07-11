import { columns } from "@/components/patients/table/columns";
import { PatientsTable } from "@/components/patients/table/patients-table";

import { PatientRow } from "@/components/patients/table/columns";
import { PatientsHeader } from "@/components/patients/header/patients-header";
import { PatientCard } from "@/components/patients/card/patient-card";
import { FixedAddPatientButton } from "@/components/patients/fixed-add-patient-button";
import { Section } from "@/components/section";
import { StatsSection } from "@/components/stats-section";
import { AdminTopbar } from "@/components/admin-topbar";
import { getPatients } from "@/services/patients/get-patients";
import { getCurrentUser } from "@/lib/auth/user";
import { PatientsTableToolbar } from "@/components/patients/table/patients-table-toolbar";
import { Gender, Prisma } from "@prisma/client";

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

                    <div className="block sm:hidden">
                        {data.length &&
                            data.map((patient) => (
                                <PatientCard
                                    key={patient.id}
                                    patient={patient}
                                />
                            ))}
                    </div>

                    <div className="hidden sm:block">
                        <PatientsTable columns={columns} data={data} />
                    </div>
                </div>
            </Section>

            <FixedAddPatientButton />
        </div>
    );
}
