"use server";

import { getSession } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user";
import { failure, success } from "@/lib/helpers/action-result";
import { deletePatient } from "@/services/patients/delete-patient";

export async function deletePatientAction(patientId: string) {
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

        // Ensure the patient belongs to the user's clinic.
        // The service scopes the operation by clinicId.

        // Soft delete Patient (isArchived = true)
        const archivedPatient = await deletePatient({
            patientId,
            userClinicId: user.clinicId,
        });

        return success(archivedPatient);
    } catch (error) {
        console.error(error);
        return failure("Internal Server Error", { code: "INTERNAL" });
    }
}
