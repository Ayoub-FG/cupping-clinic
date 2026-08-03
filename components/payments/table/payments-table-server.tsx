import { getPayments } from "@/services/payments/get-payments";
import { PaymentsTable } from "./payments-table";
import { toPaymentDto } from "@/lib/dtos/mappers/payment";

interface PaymentsTableServerProps {
    clinicId: string;
}

export async function PaymentsTableServer({ clinicId }: PaymentsTableServerProps) {
    const result = await getPayments({ userClinicId: clinicId });

    return (
        <PaymentsTable
            result={{
                ...result,
                data: result.data.map((payment) => toPaymentDto(payment)),
            }}
        />
    );
}
