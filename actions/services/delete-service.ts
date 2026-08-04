"use server";

import { requireAuthorizedUser } from "@/lib/auth/authorization";
import { failure, success } from "@/lib/helpers/action-result";
import { deleteService } from "@/services/services/delete-service";
import { UserRole } from "@prisma/client";

export async function deleteServiceAction(serviceId: string) {
    try {
        const user = await requireAuthorizedUser();

        if (user.role !== UserRole.Owner) {
            return failure("Forbidden", {
                code: "FORBIDDEN",
            });
        }

        await deleteService({
            serviceId,
            userClinicId: user.clinicId!,
        });

        return success(null);
    } catch (error) {
        console.error(error);
        return failure("Internal Server Error", { code: "INTERNAL" });
    }
}
