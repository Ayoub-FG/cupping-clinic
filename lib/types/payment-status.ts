export const PaymentStatus = {
    PAID: "PAID",
    PENDING: "PENDING",
} as const;

export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
