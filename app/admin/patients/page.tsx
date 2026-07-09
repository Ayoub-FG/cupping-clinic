import { columns } from "@/components/patients/table/columns";
import { PatientsTable } from "@/components/patients/table/patients-table";

import { PatientRow } from "@/components/patients/table/columns";
import { PatientsHeader } from "@/components/patients/header/patients-header";
import { PatientCard } from "@/components/patients/card/patient-card";
import { FixedAddPatientButton } from "@/components/patients/fixed-add-patient-button";
import { Section } from "@/components/section";
import { StatsSection } from "@/components/stats-section";

async function getData(): Promise<PatientRow[]> {
    // Fetch data from your API here.
    return [
        {
            id: "728ed52f",
            clinicId: "788555",
            createdAt: new Date(),
            updatedAt: new Date(),
            firstName: "أيوب",
            lastName: "فرقاق",
            phone: "0792692434",
            sessionsCount: 45,
            address: "",
            dateOfBirth: new Date(),
            email: "",
            gender: "MALE",
            isArchived: false,
        },
        {
            id: "728ed53f",
            clinicId: "788555",
            createdAt: new Date(),
            updatedAt: new Date(),
            firstName: "أحمد",
            lastName: "محسن",
            phone: "0792682434",
            sessionsCount: 5,
            address: "",
            dateOfBirth: new Date(),
            email: "",
            gender: "MALE",
            isArchived: false,
        },
        {
            id: "728ed54f",
            clinicId: "788555",
            createdAt: new Date(),
            updatedAt: new Date(),
            firstName: "أحمد",
            lastName: "ابو حميد",
            phone: "0792282434",
            sessionsCount: 2,
            address: "",
            dateOfBirth: new Date(),
            email: "",
            gender: "MALE",
            isArchived: false,
        },
        // ...
    ];
}

export default async function PatientsPage() {
    const data = await getData();

    return (
        <div className="relative container mx-auto py-10 gap-8 space-y-8">
            {/* Header */}
            <PatientsHeader />

            {/* Stats */}
            <Section title="">
                <StatsSection />
            </Section>

            {/* Patients List */}
            <Section title="لائحة المرضى">
                <div className="block sm:hidden">
                    {data.length &&
                        data.map((patient) => (
                            <PatientCard key={patient.id} patient={patient} />
                        ))}
                </div>

                <div className="hidden sm:block">
                    <PatientsTable columns={columns} data={data} />
                </div>
            </Section>

            <FixedAddPatientButton />
        </div>
    );
}
