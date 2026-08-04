import { prisma } from "@/lib/prisma";

interface DeleteServiceParams {
    serviceId: string;
    userClinicId: string;
}

export async function deleteService({
    serviceId,
    userClinicId,
}: DeleteServiceParams) {
    return prisma.service.updateMany({
        where: {
            id: serviceId,
            clinicId: userClinicId,
            isArchived: false,
        },
        data: {
            isArchived: true,
        },
    });
}
