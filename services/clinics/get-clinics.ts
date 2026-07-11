import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

interface GetClinicsParams {
    userClinicId: string;

    orderBy?: "name" | "createdAt" | "updatedAt";
    order?: Prisma.SortOrder;

    search?: string;
    limit?: number;
    page?: number;
}

export async function getClinics({
    search,
    orderBy = "createdAt",
    order = "desc",
    page = 1,
    limit = 10,
}: GetClinicsParams) {
    const where: Prisma.ClinicWhereInput = {};

    const q = search?.trim();

    if (q) {
        where.OR = [{ name: { contains: q, mode: "insensitive" } }];
    }

    return prisma.clinic.findMany({
        where,
        orderBy: {
            [orderBy]: order,
        },
        skip: Math.max(0, (page - 1) * limit),
        take: Math.min(Math.max(limit, 1), 100),
    });
}
