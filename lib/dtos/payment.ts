import { Payment } from "@prisma/client";

export type PaymentDto = Omit<Payment, "amount"> & {
    amount: number;
};
