import { cacheTags } from "@/lib/cache/tags";
import { prisma } from "@/lib/prisma";
import { CreateServiceInput } from "@/lib/validations/service";
import { revalidateTag } from "next/cache";

interface CreateServiceParams {
    clinicId: string;
    data: CreateServiceInput;
}

export async function createService({ clinicId, data }: CreateServiceParams) {
    const service = await prisma.service.create({
        data: {
            ...data,
            clinicId,
        },
    });
    revalidateTag(cacheTags.services(clinicId), "max");

    return service;
}
