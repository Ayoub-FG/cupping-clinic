import { prisma } from "@/lib/prisma";
import { Gender, Prisma } from "@prisma/client";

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
}: GetPatientsParams) {
    const where: Prisma.PatientWhereInput = {};

    console.log("====================");
    console.log(gender);
    console.log("====================");

    where.clinicId = userClinicId;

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

    return await prisma.patient.findMany({
        where,
        orderBy: {
            [orderBy]: order,
        },
        skip: Math.max(0, (page - 1) * limit),
        // skip: (page - 1) * limit,
        take: Math.min(Math.max(limit, 1), 100),
    });
}
