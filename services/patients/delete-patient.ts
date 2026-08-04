import { cacheTags } from "@/lib/cache/tags";
import { prisma } from "@/lib/prisma";
import { revalidateTag } from "next/cache";

interface DeletePatientParams {
    patientId: string;
    userClinicId: string;
}

export async function deletePatient({
    patientId,
    userClinicId,
}: DeletePatientParams) {
    const [archivedPatient] = await prisma.patient.updateManyAndReturn({
        where: {
            id: patientId,
            clinicId: userClinicId,
            isArchived: false,
        },
        data: {
            isArchived: true,
        },
    });

    if (!archivedPatient) {
        throw new Error("Patient not found");
    }
    revalidateTag(cacheTags.patients(userClinicId), "max");
    revalidateTag(cacheTags.dashboard(userClinicId), "max");
    return archivedPatient;
}
