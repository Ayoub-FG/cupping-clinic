import { PatientsHeader } from "@/components/patients/header/patients-header";
import { FixedAddPatientButton } from "@/components/patients/fixed-add-patient-button";
import { Section } from "@/components/section";
import { StatsSection } from "@/components/stats-section";
import { AdminTopbar } from "@/components/admin-topbar";
import { getCurrentUser } from "@/lib/auth/user";
import { columns, ServiceRow } from "@/components/services/table/columns";
import { getServices } from "@/services/services/get-services";
import { ServicesTable } from "@/components/services/table/services-table";
import { toServiceDto } from "@/lib/dtos/mappers/service";

async function getData(clinicId: string): Promise<ServiceRow[]> {
    const services = await getServices({ userClinicId: clinicId });
    return services.map((s) => toServiceDto(s));
}

export default async function ServicesPage() {
    const user = await getCurrentUser();
    const data = await getData(user.clinicId!);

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
            <Section title="لائحة الخدمات">
                <ServicesTable columns={columns} data={data} />
            </Section>

            <FixedAddPatientButton />
        </div>
    );
}
