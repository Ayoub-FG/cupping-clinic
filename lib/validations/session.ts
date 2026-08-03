import { z } from "zod";
import { createPatientSchema } from "@/lib/validations/patient";

const serviceLineSchema = z.object({
    serviceId: z.uuid("اختر خدمة"),
    quantity: z.coerce.number().int().min(1, "الكمية يجب أن تكون 1 على الأقل"),
    appliedPrice: z.coerce.number().min(0, "السعر غير صالح"),
    serviceName: z.string("اسم الخدمة إجباري"),
    notes: z.string().optional(),
});

export const createSessionSchema = z
    .object({
        patient: createPatientSchema,
        doctorId: z.uuid().optional(),
        notes: z.string().optional(),
        mode: z.enum(["now", "scheduled"]),
        scheduledAt: z.date().optional(),
        services: z.array(serviceLineSchema).default([]),
        recordPayment: z.boolean().default(false),
        paymentAmount: z.coerce.number().min(0).optional(),
        paymentStatus: z.enum(["PAID", "PENDING"]).optional(),
    })
    .superRefine((data, ctx) => {
        if (data.mode === "scheduled") {
            if (!data.scheduledAt) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    path: ["scheduledAt"],
                    message: "الرجاء اختيار تاريخ ووقت الموعد",
                });
            } else if (data.scheduledAt < new Date()) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    path: ["scheduledAt"],
                    message: "لا يمكن أن يكون تاريخ الموعد في الماضي",
                });
            }
        }

        if (data.recordPayment && data.paymentAmount === undefined) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["paymentAmount"],
                message: "أدخل مبلغ الدفع",
            });
        }
    });

export type CreateSessionInput = z.infer<typeof createSessionSchema>;

export type CreateSessionFormInput = z.input<typeof createSessionSchema>;
