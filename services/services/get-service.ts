import { prisma } from "@/lib/prisma";

interface GetServiceParams {
    serviceId: string;
    userClinicId: string;
}

export async function getService({
    serviceId,
    userClinicId,
}: GetServiceParams) {
    return prisma.service.findFirst({
        where: {
            id: serviceId,
            clinicId: userClinicId,
        },
    });
}
