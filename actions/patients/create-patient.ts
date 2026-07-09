"use server";

import { getSession } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user";
import { createPatientSchema } from "@/lib/validations/patient";
import { createPatient } from "@/services/patients/create-patient";

export async function createPatientAction(input: unknown) {
    // Validate
    const validated = createPatientSchema.safeParse(input);

    if (!validated.success) {
        return {
            success: false,
            error: validated.error.flatten,
        };
    }

    const data = validated.data;

    // Authentication
    const session = await getSession();

    if (!session) {
        return {
            success: false,
            message: "Unauthorized",
        };
    }

    const user = await getCurrentUser();
    const clinicId = user.clinicId!;

    await createPatient({
        clinicId,
        data,
    });
}
