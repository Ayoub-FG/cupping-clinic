import { cacheTags } from "@/lib/cache/tags";
import { prisma } from "@/lib/prisma";
import { revalidateTag } from "next/cache";

interface DeleteServiceParams {
    serviceId: string;
    userClinicId: string;
}

export async function deleteService({
    serviceId,
    userClinicId,
}: DeleteServiceParams) {
    const archivedService = prisma.service.updateMany({
        where: {
            id: serviceId,
            clinicId: userClinicId,
            isArchived: false,
        },
        data: {
            isArchived: true,
        },
    });

    revalidateTag(cacheTags.services(userClinicId), "max");
    
    return archivedService;
}
