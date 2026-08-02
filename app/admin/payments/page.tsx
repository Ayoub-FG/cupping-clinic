import { AdminTopbar } from "@/components/admin-topbar";
import { PaymentsTable } from "@/components/payments/table/payments-table";
import { Section } from "@/components/section";
import { getCurrentUser } from "@/lib/auth/user";
import { toPaymentDto } from "@/lib/dtos/mappers/payment";
import { getPayments } from "@/services/payments/get-payments";

export default async function PaymentsPage() {
    const user = await getCurrentUser();
    const clinicId = user.clinicId;

    if (!clinicId) return;

    const result = await getPayments({ userClinicId: clinicId });

    return (
        <div className="relative container mx-auto space-y-8">
            {/* Topbar */}
            <AdminTopbar />

            {/* Header */}

            {/* Stats */}
            {/* <Section title="">
            </Section> */}

            {/* Payments List */}
            <Section title="لائحة عمليات الدفع">
                <div className="space-y-4">
                    {/* <PatientsTable result={result} /> */}
                    <PaymentsTable
                        result={{
                            ...result,
                            data: result.data.map((payment) =>
                                toPaymentDto(payment),
                            ),
                        }}
                    />
                </div>
            </Section>
        </div>
    );
}
