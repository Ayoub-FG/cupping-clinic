"use server";

import { getSession } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user";
import { toPatientDto } from "@/lib/dtos/mappers/patient";
import { PatientDto } from "@/lib/dtos/patient";
import { failure, success } from "@/lib/helpers/action-result";
import { ActionResult } from "@/lib/types/action-result";
import { createPatientSchema } from "@/lib/validations/patient";
import { createPatient } from "@/services/patients/create-patient";
import z from "zod";

export async function createPatientAction(
    input: unknown,
): Promise<ActionResult<PatientDto>> {
    // Validation
    const validated = createPatientSchema.safeParse(input);

    if (!validated.success) {
        // return {
        //     success: false,
        //     error: z.treeifyError(validated.error),
        // };
        return failure("Validation failed", {
            code: "VALIDATION",
            fieldErrors: z.treeifyError(validated.error),
        });
    }

    const data = validated.data;

    // Authentication
    const session = await getSession();

    if (!session) {
        return failure("Unauthorized", {
            code: "UNAUTHORIZED",
        });
    }

    const user = await getCurrentUser();

    try {
        const clinicId = user.clinicId;

        if (!clinicId) {
            return failure("Clinic ID missing", {
                code: "NOT_FOUND",
            });
        }

        const newPatient = await createPatient({
            clinicId,
            data,
        });

        return success<PatientDto>(toPatientDto(newPatient));
    } catch (error) {
        console.error(error);
        return failure("Internal Server Error", { code: "INTERNAL" });
    }
}
