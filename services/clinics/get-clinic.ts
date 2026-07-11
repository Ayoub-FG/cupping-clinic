import { prisma } from "@/lib/prisma";

interface GetClinicParams {
    clinicId: string;
}

export async function getClinic({ clinicId }: GetClinicParams) {
    return prisma.clinic.findFirst({
        where: {
            id: clinicId,
        },
    });
}
