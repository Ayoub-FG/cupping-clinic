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

    const pageSize = Math.min(Math.max(1, limit), 100);
    const currentPage = Math.max(1, page);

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
            orderBy: [
                {
                    [orderBy]: order,
                },
                { id: "asc" },
            ],
            skip: (currentPage - 1) * pageSize,
            take: pageSize,
        }),

        // Total Payments
        prisma.payment.count({ where }),
    ]);

    const totalPages = Math.ceil(totalItems / pageSize);
    
    return {
        data: data.map((payment) => toPaymentDto(payment)),
        pagination: {
            hasNextPage: currentPage < totalPages,
            hasPreviousPage: currentPage > 1,
            page: currentPage,
            pageSize,
            totalItems,
            totalPages,
        },
    };
}
