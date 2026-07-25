"use server";

import { getSession } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user";
import { toTreatmentSessionDto } from "@/lib/dtos/mappers/treatment-session";
import { TreatmentSessionDto } from "@/lib/dtos/treatment-session";
import { failure, success } from "@/lib/helpers/action-result";
import { ActionResult } from "@/lib/types/action-result";
// import { createTreatmentSessionSchema } from "@/lib/validations/treatment-session";
import { createSessionSchema } from "@/lib/validations/session";
import { createTreatmentSession } from "@/services/treatment-sessions/create-treatment-session";
import { z } from "zod";

export async function createTreatmentSessionAction(
    input: unknown,
): Promise<ActionResult<TreatmentSessionDto>> {
    // TODO: Use DTO instead

    // Validation
    const validated = createSessionSchema.safeParse(input);

    if (!validated.success) {
        return failure("Validation failed", {
            code: "VALIDATION",
            fieldErrors: z.treeifyError(validated.error),
        });
    }

    // TODO: Determine user role & act based on it
    //  -> if user.role == doctor => doctorId will be determined here aftr getCurrentUser
    //  -> if user.role == owner OR user.role == receptionist
    //        => doctorId should be sent within input

    // For now, assume user is doctor

    const data = validated.data;

    try {
        // Authentication
        const session = await getSession();

        if (!session) {
            return failure("Unauthorized", {
                code: "UNAUTHORIZED",
            });
        }
        const user = await getCurrentUser();

        const clinicId = user.clinicId;
        if (!clinicId) {
            return failure("Clinic ID missing", {
                code: "NOT_FOUND",
            });
        }

        const doctorId = user.doctorId;
        if (!doctorId) {
            return failure("Only doctors can do this action", {
                code: "UNAUTHORIZED",
            });
        }

        const treatmentSession = await createTreatmentSession({
            clinicId,
            data: {
                ...data,
                doctorId,
            },
        });

        return success(toTreatmentSessionDto(treatmentSession));
    } catch (error) {
        console.error(error);
        return failure("Internal Server Error", { code: "INTERNAL" });
    }
}
