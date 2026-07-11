import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

interface GetServicesParams {
    userClinicId: string;

    orderBy?: "name" | "createdAt" | "updatedAt";
    order?: Prisma.SortOrder;

    search?: string;
    limit?: number;
    page?: number;
}

export async function getServices({
    userClinicId,
    search,
    orderBy = "createdAt",
    order = "desc",
    page = 1,
    limit = 10,
}: GetServicesParams) {
    const where: Prisma.ServiceWhereInput = {};

    where.clinicId = userClinicId;

    const q = search?.trim();

    if (q) {
        where.name = { contains: q, mode: "insensitive" };
    }

    return await prisma.service.findMany({
        where,
        orderBy: {
            [orderBy]: order,
        },
        skip: Math.max(0, (page - 1) * limit),
        take: Math.min(Math.max(limit, 1), 100),
    });
}
