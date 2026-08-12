import { cacheTags } from "@/lib/cache/tags";
import { PatientDto } from "@/lib/dtos/patient";
import { prisma } from "@/lib/prisma";
import { PaginatedResult } from "@/lib/types/pagination";
import { Gender, Prisma } from "@prisma/client";
import { cacheTag } from "next/cache";

interface GetPatientsParams {
    userClinicId: string;
    includeArchived?: boolean;

    orderBy?: "firstName" | "lastName" | "createdAt" | "updatedAt";
    order?: Prisma.SortOrder;

    search?: string;
    gender?: Gender;
    limit?: number;
    page?: number;
}

export async function getPatients({
    userClinicId,
    includeArchived = false,
    search,
    gender,
    orderBy = "createdAt",
    order = "desc",
    page = 1,
    limit = 10,
}: GetPatientsParams): Promise<PaginatedResult<PatientDto>> {
    "use cache";
    cacheTag(cacheTags.patients(userClinicId));

    const pageSize = Math.min(Math.max(1, limit), 100);
    const currentPage = Math.max(1, page);

    const where: Prisma.PatientWhereInput = { clinicId: userClinicId };

    const q = search?.trim();

    if (q) {
        where.OR = [
            { firstName: { contains: q, mode: "insensitive" } },
            { lastName: { contains: q, mode: "insensitive" } },
            { phone: { contains: q } },
            { email: { contains: q, mode: "insensitive" } },
        ];
    }

    if (gender) {
        where.gender = gender;
    }
    if (!includeArchived) {
        where.isArchived = false;
    }

    const [data, totalItems] = await prisma.$transaction([
        // Find Patients
        prisma.patient.findMany({
            where,
            orderBy: [
                {
                    [orderBy]: order,
                },
                { id: "asc" },
            ],
            skip: (currentPage - 1) * pageSize,
            take: pageSize,
        }),

        // Total Patients
        prisma.patient.count({ where }),
    ]);

    const totalPages = Math.ceil(totalItems / pageSize);

    return {
        data,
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
