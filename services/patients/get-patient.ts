import { prisma } from "@/lib/prisma";

interface GetPatientParams {
    patientId: string;
    userClinicId: string;
}

export async function getPatient({
    patientId,
    userClinicId,
}: GetPatientParams) {
    return await prisma.patient.findFirst({
        where: {
            id: patientId,
            clinicId: userClinicId,
        },
    });
}
