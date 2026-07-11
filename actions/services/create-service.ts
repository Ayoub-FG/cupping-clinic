"use server";

import { getSession } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user";
import { toServiceDto } from "@/lib/dtos/mappers/service";
import { ServiceDto } from "@/lib/dtos/service";
import { failure, success } from "@/lib/helpers/action-result";
import { ActionResult } from "@/lib/types/action-result";
import { createServiceSchema } from "@/lib/validations/service";
import { createService } from "@/services/services/create-service";
import { z } from "zod";

export async function createServiceAction(
    input: unknown,
): Promise<ActionResult<ServiceDto>> {
    // Validation
    const validated = createServiceSchema.safeParse(input);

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

    try {
        const clinicId = user.clinicId;

        if (!clinicId) {
            return failure("Clinic ID missing", {
                code: "NOT_FOUND",
            });
        }

        const newService = await createService({
            clinicId,
            data,
        });

        return success(toServiceDto(newService));
    } catch (error) {
        console.error(error);
        return failure("Internal Server Error", { code: "INTERNAL" });
    }
}
