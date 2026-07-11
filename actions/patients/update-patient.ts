"use server";

import { getSession } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user";
import { toPatientDto } from "@/lib/dtos/mappers/patient";
import { PatientDto } from "@/lib/dtos/patient";
import { failure, success } from "@/lib/helpers/action-result";
import { ActionResult } from "@/lib/types/action-result";
import { updatePatientSchema } from "@/lib/validations/patient";
import { updatePatient } from "@/services/patients/update-patient";
import z from "zod";

export async function updatePatientAction(
    patientId: string,
    input: unknown,
): Promise<ActionResult<PatientDto>> {
    try {
        // Validation
        const validated = updatePatientSchema.safeParse(input);

        if (!validated.success) {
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
        if (!user.clinicId) {
            return failure("Clinic ID missing", {
                code: "NOT_FOUND",
            });
        }

        // Authorization: User can update Patient
        // This is done automatically in patient service

        // Update Patient
        const updatedPatient = await updatePatient({
            data,
            patientId,
            clinicId: user.clinicId,
        });

        return success<PatientDto>(toPatientDto(updatedPatient));
    } catch (error) {
        console.error(error);
        return failure("Internal Server Error", { code: "INTERNAL" });
    }
}
