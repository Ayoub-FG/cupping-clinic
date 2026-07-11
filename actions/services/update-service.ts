"use server";

import { getSession } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user";
import { toServiceDto } from "@/lib/dtos/mappers/service";
import { ServiceDto } from "@/lib/dtos/service";
import { failure, success } from "@/lib/helpers/action-result";
import { ActionResult } from "@/lib/types/action-result";
import { updateServiceSchema } from "@/lib/validations/service";
import { updateService } from "@/services/services/update-service";
import z from "zod";

export async function updateServiceAction(
    serviceId: string,
    input: unknown,
): Promise<ActionResult<ServiceDto>> {
    try {
        // Validation
        const validated = updateServiceSchema.safeParse(input);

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

        // Update Service
        const updatedService = await updateService({
            data,
            serviceId,
            clinicId: user.clinicId,
        });

        return success<ServiceDto>(toServiceDto(updatedService));
    } catch (error) {
        console.error(error);
        return failure("Internal Server Error", { code: "INTERNAL" });
    }
}
