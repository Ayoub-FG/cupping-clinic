import { z } from "zod";

export const createDoctorSchema = z.object({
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

    email: z.email("Email is required"),

    phone: z
        .string()
        .trim()
        .min(8, "Phone number is too short.")
        .max(20, "Phone number is too long."),

    clinicId: z.uuid("Clinic ID is required"),

    address: z.string().trim().max(255).optional(),
});

export const updateDoctorSchema = createDoctorSchema.partial();

export type CreateDoctorInput = z.infer<typeof createDoctorSchema>;
export type UpdateDoctorInput = z.infer<typeof updateDoctorSchema>;
