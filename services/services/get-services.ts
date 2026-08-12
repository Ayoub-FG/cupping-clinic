import { cacheTags } from "@/lib/cache/tags";
import { toServiceDto } from "@/lib/dtos/mappers/service";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { cacheTag } from "next/cache";

interface GetServicesParams {
    userClinicId: string;

    orderBy?: "name" | "createdAt" | "updatedAt";
    order?: Prisma.SortOrder;
    includeArchived?: boolean;

    search?: string;
    limit?: number;
    page?: number;
}

export async function getServices({
    userClinicId,
    search,
    orderBy = "createdAt",
    order = "desc",
    // page = 1,
    // limit = 10,

    includeArchived = false,
}: GetServicesParams) {
    "use cache";
    cacheTag(cacheTags.services(userClinicId));

    // const pageSize = Math.min(Math.max(1, limit), 100);
    // const currentPage = Math.max(1, page);

    const where: Prisma.ServiceWhereInput = {
        clinicId: userClinicId,
        ...(includeArchived ? {} : { isArchived: false }),
    };

    const q = search?.trim();

    if (q) {
        where.name = { contains: q, mode: "insensitive" };
    }

    const services = await prisma.service.findMany({
        where,
        orderBy: [
            {
                [orderBy]: order,
            },
            { id: "asc" },
        ],
        // skip: Math.max(0, (page - 1) * limit),
        // take: Math.min(Math.max(limit, 1), 100),
    });

    return services.map((s) => toServiceDto(s));
}
