import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

interface GetDoctorsParams {
    userClinicId: string;

    orderBy?: "firstName" | "lastName" | "createdAt" | "updatedAt";
    order?: Prisma.SortOrder;

    search?: string;
    limit?: number;
    page?: number;
}

export async function getDoctors({
    userClinicId,
    search,
    orderBy = "createdAt",
    order = "desc",
    page = 1,
    limit = 10,
}: GetDoctorsParams) {
    const where: Prisma.DoctorWhereInput = { clinicId: userClinicId };

    const q = search?.trim();

    if (q) {
        where.OR = [
            { firstName: { contains: q, mode: "insensitive" } },
            { lastName: { contains: q, mode: "insensitive" } },
            { phone: { contains: q } },
            { email: { contains: q, mode: "insensitive" } },
        ];
    }

    return prisma.doctor.findMany({
        where,
        orderBy: {
            [orderBy]: order,
        },
        skip: Math.max(0, (page - 1) * limit),
        take: Math.min(Math.max(limit, 1), 100),
    });
}
