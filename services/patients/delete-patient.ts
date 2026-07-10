import { prisma } from "@/lib/prisma";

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

    return archivedPatient;
}
