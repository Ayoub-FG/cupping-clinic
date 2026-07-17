import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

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
    page = 1,
    limit = 10,
}: GetTreatmentSessionsParams) {
    const where: Prisma.TreatmentSessionWhereInput = {};

    where.clinicId = userClinicId;

    // TODO: FILTERS & SEARCH

    // const q = search?.trim();

    // if (q) {
    // }

    return prisma.treatmentSession.findMany({
        where,
        include: {
            // patient: {
            //     select: {
            //         firstName: true,
            //         lastName: true,
            //         phone: true,
            //     },
            // },
            patient: true,
            services: {
                include: {
                    service: true,
                },
            },

            // services: {
            //     select: {
            //         quantity: true,
            //         appliedPrice: true,
            //         // service: true,
            //         service: {
            //             select: {
            //                 id: true,
            //                 name: true,
            //                 price: true,
            //             },
            //         },
            //     },
            // },
        },
        orderBy: {
            [orderBy]: order,
        },
        skip: Math.max(0, (page - 1) * limit),
        take: Math.min(Math.max(limit, 1), 100),
    });
}
