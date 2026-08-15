import type { PaymentReceiptSnapshot } from "../templates/payment-receipt-template";

/**
 * Adjust to your actual Prisma `Payment` query result (e.g.
 * `Payment & { patient, clinic }`). Minimal shape shown here — swap for
 * your generated type once wired up.
 */
type PaymentForReceipt = {
    amount: string | number;
    method: string | null;
    date: Date | string;
    note: string | null;
    clinic: {
        name: string;
        logoUrl: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
    };
    patient: {
        firstName: string;
        lastName: string;
    };
};

export function buildPaymentReceiptSnapshot(
    payment: PaymentForReceipt,
): PaymentReceiptSnapshot {
    return {
        clinic: payment.clinic,
        patient: {
            firstName: payment.patient.firstName,
            lastName: payment.patient.lastName,
        },
        payment: {
            amount: String(payment.amount),
            method: payment.method,
            date: new Date(payment.date).toISOString(),
            note: payment.note,
        },
    };
}
