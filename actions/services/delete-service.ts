"use server";

import { getSession } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user";
import { failure, success } from "@/lib/helpers/action-result";
import { deleteService } from "@/services/services/delete-service";

export async function deleteServiceAction(serviceId: string) {
    try {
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
        const result = await deleteService({
            serviceId,
            userClinicId: user.clinicId,
        });

        if (result.count === 0) {
            return failure("Service not found", {
                code: "NOT_FOUND",
            });
        }

        return success(null);
    } catch (error) {
        console.error(error);
        return failure("Internal Server Error", { code: "INTERNAL" });
    }
}
