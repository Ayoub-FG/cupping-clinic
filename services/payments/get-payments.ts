import { cacheTags } from "@/lib/cache/tags";
import { toPaymentDto } from "@/lib/dtos/mappers/payment";
import { PaymentDto } from "@/lib/dtos/payment";
import { prisma } from "@/lib/prisma";
import { PaginatedResult } from "@/lib/types/pagination";
import { Prisma } from "@prisma/client";
import { cacheTag } from "next/cache";

interface GetPaymentsParams {
    userClinicId: string;
    orderBy?: "createdAt" | "updatedAt";
    order?: Prisma.SortOrder;

    search?: string;
    limit?: number;
    page?: number;
}
export async function getPayments({
    userClinicId,
    order = "desc",
    orderBy = "createdAt",
    page = 1,
    limit = 10,
}: GetPaymentsParams): Promise<PaginatedResult<PaymentDto>> {
    "use cache";
    cacheTag(cacheTags.payments(userClinicId));

    const where: Prisma.PaymentWhereInput = {
        treatmentSession: {
            clinicId: userClinicId,
        },
    };
    // TODO:

    const [data, totalItems] = await prisma.$transaction([
        // Get Payments
        prisma.payment.findMany({
            where,
            orderBy: {
                [orderBy]: order,
            },
            skip: Math.max(0, (page - 1) * limit),
            take: Math.min(Math.max(limit, 1), 100),
        }),

        // Total Payments
        prisma.payment.count({ where }),
    ]);

    const pageSize = limit;
    const currentPage = page;
    const totalPages = pageSize === 0 ? 1 : Math.ceil(totalItems / pageSize);
    return {
        data: data.map((payment) => toPaymentDto(payment)),
        pagination: {
            hasNextPage: currentPage < totalPages,
            hasPreviousPage: currentPage > 1,
            page,
            pageSize,
            totalItems,
            totalPages,
        },
    };
}
