import z from "zod";

export const createPatientSchema = z.object({
    firstName: z
        .string()
        .trim()
        .min(2, "First name must contain at least 2 characters."),

    lastName: z
        .string()
        .trim()
        .min(2, "Last name must contain at least 2 characters.")
        .max(50),

    phone: z.string().trim().min(8, "Invalid phone number.").max(20),
});

export const updatePatientSchema = createPatientSchema.partial();

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>;
