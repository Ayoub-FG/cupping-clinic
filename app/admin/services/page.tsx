import { PatientsHeader } from "@/components/patients/header/patients-header";
import { Section } from "@/components/section";
import { AdminTopbar } from "@/components/admin-topbar";
import { getCurrentUser } from "@/lib/auth/user";
import { ServiceRow } from "@/components/services/table/columns";
import { getServices } from "@/services/services/get-services";
import { toServiceDto } from "@/lib/dtos/mappers/service";
import { CreateServiceFloatingButton } from "@/components/services/create-service-floating-button";
import { ServicesView } from "@/components/services/services-view";
import { ServicesHeader } from "@/components/services/header/services-header";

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
            <ServicesHeader />

            {/* Stats */}
            {/* <Section title=""><StatsSection /></Section> */}

            {/* Services List */}
            <Section title="لائحة الخدمات">
                {/* <ServicesTable columns={columns} data={data} /> */}
                <ServicesView data={data} />
            </Section>

            {/* <CreateServiceFloatingButton /> */}
        </div>
    );
}
