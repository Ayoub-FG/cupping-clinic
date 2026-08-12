import { PaginatedResult } from "@/lib/types/pagination";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { TreatmentSessionDto } from "@/lib/dtos/treatment-session";
import { cacheTag } from "next/cache";
import { cacheTags } from "@/lib/cache/tags";
import { toTreatmentSessionDto } from "@/lib/dtos/mappers/treatment-session";

interface GetTreatmentSessionsParams {
    userClinicId: string;

    orderBy?: "createdAt" | "updatedAt";
    order?: Prisma.SortOrder;

    search?: string;
    limit?: number;
    page?: number;
}

export async function getTreatmentSessions({
    userClinicId,
    orderBy = "createdAt",
    order = "desc",
    search,
    page = 1,
    limit = 10,
}: GetTreatmentSessionsParams): Promise<PaginatedResult<TreatmentSessionDto>> {
    "use cache";
    cacheTag(cacheTags.treatmentSessions(userClinicId));

    const pageSize = Math.min(Math.max(1, limit), 100);
    const currentPage = Math.max(1, page);

    const where: Prisma.TreatmentSessionWhereInput = {
        clinicId: userClinicId,
    };

    // TODO: search & filters
    const q = search?.trim();
    if (q) {
        where.patient = {
            OR: [
                {
                    firstName: {
                        contains: q,
                        mode: "insensitive",
                    },
                },
                {
                    lastName: {
                        contains: q,
                        mode: "insensitive",
                    },
                },
                {
                    email: {
                        contains: q,
                        mode: "insensitive",
                    },
                },
                {
                    phone: {
                        contains: q,
                        mode: "insensitive",
                    },
                },
            ],
        };
    }

    const [data, totalItems] = await prisma.$transaction([
        prisma.treatmentSession.findMany({
            where,
            include: {
                patient: true,
                services: {
                    include: {
                        service: true,
                    },
                },
            },
            orderBy: [
                {
                    [orderBy]: order,
                },
                { id: "asc" },
            ],
            skip: Math.max(0, (page - 1) * limit),
            take: Math.min(Math.max(limit, 1), 100),
        }),
        prisma.treatmentSession.count({ where }),
    ]);

    const totalPages = Math.ceil(totalItems / pageSize);

    return {
        data: data.map((ts) => toTreatmentSessionDto(ts)),
        pagination: {
            page: currentPage,
            pageSize,
            totalItems,
            totalPages,
            hasPreviousPage: currentPage > 1,
            hasNextPage: currentPage < totalPages,
        },
    };
}
