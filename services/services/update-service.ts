import { cacheTags } from "@/lib/cache/tags";
import { prisma } from "@/lib/prisma";
import { UpdateServiceInput } from "@/lib/validations/service";
import { revalidateTag } from "next/cache";

interface UpdateServiceParams {
    clinicId: string;
    serviceId: string;
    data: UpdateServiceInput;
}

export async function updateService({
    clinicId,
    serviceId,
    data,
}: UpdateServiceParams) {
    if (!serviceId) {
        throw new Error("Missing serviceId");
    }

    if (!clinicId) {
        throw new Error("Missing clinicId");
    }

    const [service] = await prisma.service.updateManyAndReturn({
        where: {
            id: serviceId,
            clinicId,
        },
        data: {
            ...data,
        },
    });

    if (!service) throw new Error("Service not found");
    revalidateTag(cacheTags.services(clinicId), "max");

    return service;
}
