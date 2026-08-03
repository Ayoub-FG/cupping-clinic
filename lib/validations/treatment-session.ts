import z from "zod";
import { TreatmentSessionStatus } from "../types/treatment-session-status";
import { PaymentStatus } from "../types/payment-status";

export const createTreatmentSessionSchema = z.object({
    patient: z.object({
        firstName: z.string().trim().min(1, "الاسم مطلوب"),
        lastName: z.string().trim().min(1, "اللقب مطلوب"),
        phone: z.string().trim().min(1, "رقم الهاتف مطلوب"),
    }),

    doctorId: z.uuid().optional(),
    notes: z.string().trim().optional(),

    scheduledAt: z.coerce.date<string>().optional(),
    status: z.enum(TreatmentSessionStatus).optional(),
    payment: z.object({
        amount: z.coerce.number().nonnegative(),
        status: z.enum(PaymentStatus),
    }),

    services: z
        .array(
            z.object({
                serviceId: z.uuid(),
                quantity: z.number().int().positive().default(1),
                appliedPrice: z.number().int().nonnegative().default(0),
                notes: z.string().optional(),
                serviceName: z.string(),
            }),
        )
        .min(1, "يجب اختيار خدمة واحدة على الأقل أثناء الجلسة"),
});
export const updateTreatmentSessionSchema =
    createTreatmentSessionSchema.partial();

export type CreateTreatmentSessionInput = z.infer<
    typeof createTreatmentSessionSchema
>;
export type UpdateTreatmentSessionInput = z.infer<
    typeof updateTreatmentSessionSchema
>;
