import { Section } from "@/components/section";
import { AdminTopbar } from "@/components/admin-topbar";
import { getCurrentUser } from "@/lib/auth/user";
import { ServiceRow } from "@/components/services/table/columns";
import { getServices } from "@/services/services/get-services";
import { ServicesView } from "@/components/services/services-view";
import { ServicesHeader } from "@/components/services/header/services-header";
import { DashboardContainer } from "@/components/dashboard-container";

export const metadata = {
    title: "الخدمات",
};

async function getData(clinicId: string): Promise<ServiceRow[]> {
    const services = await getServices({ userClinicId: clinicId });
    return services;
}

export default async function ServicesPage() {
    const user = await getCurrentUser();
    const data = await getData(user.clinicId!);

    return (
        <div className="w-full">
            <AdminTopbar />

            <DashboardContainer>
                <div className="relative mx-auto space-y-8">
                    <ServicesHeader />

                    {/* Services List */}
                    <Section title="لائحة الخدمات">
                        <ServicesView data={data} />
                    </Section>

                    {/* <CreateServiceFloatingButton /> */}
                </div>
            </DashboardContainer>
        </div>
    );
}
