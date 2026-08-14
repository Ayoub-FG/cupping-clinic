import { z } from "zod";

export const treatmentReportSnapshotSchema = z.object({
    clinic: z.object({
        name: z.string(),
        logoUrl: z.string().nullable(),
        phone: z.string().nullable(),
        email: z.string().nullable(),
        address: z.string().nullable(),
    }),

    patient: z.object({
        firstName: z.string(),
        lastName: z.string(),
        phone: z.string().nullable(),
        dateOfBirth: z.string().nullable(),
        gender: z.string().nullable(),
    }),

    practitioner: z.object({
        name: z.string(),
        specialty: z.string().nullable(),
    }),

    encounter: z.object({
        date: z.string(),
        notes: z.string().nullable(),
        observations: z.string().nullable(),
    }),

    services: z.array(
        z.object({
            name: z.string(),
            quantity: z.number(),
            unitPrice: z.string(),
            total: z.string(),
        }),
    ),

    billing: z.object({
        subtotal: z.string(),
        discount: z.string(),
        total: z.string(),
        paid: z.string(),
        remaining: z.string(),
    }),
});

export type TreatmentReportSnapshot = z.infer<
    typeof treatmentReportSnapshotSchema
>;
