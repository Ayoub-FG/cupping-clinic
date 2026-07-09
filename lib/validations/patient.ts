import { z } from "zod";

enum Gender {
    MALE,
    FEMALE,
}

export const createPatientSchema = z.object({
    firstName: z
        .string()
        .trim()
        .min(2, "First name must contain at least 2 characters.")
        .max(50),

    lastName: z
        .string()
        .trim()
        .min(2, "Last name must contain at least 2 characters.")
        .max(50),

    phone: z
        .string()
        .trim()
        .min(8, "Phone number is too short.")
        .max(20, "Phone number is too long."),

    email: z.email().optional(),
    address: z.string().trim().max(255).optional(),
    dateOfBirth: z.coerce.date().optional(),
    gender: z.enum(Gender).optional(),
});

export const updatePatientSchema = createPatientSchema.partial();

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>;
