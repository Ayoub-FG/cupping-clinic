import { prisma } from "@/lib/prisma";

interface GetPatientsParams {
    userClinicId: string;
    includeArchived?: boolean;
}

export async function getPatients({
    userClinicId,
    includeArchived = false,
}: GetPatientsParams) {
    return await prisma.patient.findMany({
        where: {
            clinicId: userClinicId,
            ...(includeArchived ? {} : { isArchived: false }),
        },
    });
}
