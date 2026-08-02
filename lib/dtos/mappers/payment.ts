import { Payment } from "@prisma/client";

export function toPaymentDto(payment: Payment) {
    return {
        ...payment,
        amount: payment.amount.toNumber(),
    };
}
