import { prisma } from "@/lib/prisma";
import { CreateServiceInput } from "@/lib/validations/service";

interface CreateServiceParams {
    clinicId: string;
    data: CreateServiceInput;
}

export async function createService({ clinicId, data }: CreateServiceParams) {
    return prisma.service.create({
        data: {
            ...data,
            clinicId,
        },
    });
}
