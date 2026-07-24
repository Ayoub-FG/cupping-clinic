import { TreatmentSessionsTable } from "@/components/treatment-sessions/table/treatment-sessions-table";
import { getCurrentUser } from "@/lib/auth/user";
import { toTreatmentSessionDto } from "@/lib/dtos/mappers/treatment-session";
import { getTreatmentSessions } from "@/services/treatment-sessions/get-treatment-sessions";
import { Prisma } from "@prisma/client";

type SessionsPageProps = {
    searchParams: Promise<{
        search?: string;
        limit?: string;
        orderBy?: "createdAt" | "updatedAt";
        order?: Prisma.SortOrder;
        page?: string;
    }>;
};

export default async function SessionsPage({
    searchParams,
}: SessionsPageProps) {
    const user = await getCurrentUser();
    const userClinicId = user.clinicId;

    if (!userClinicId) {
        return;
    }

    const params = await searchParams;
    const page = Math.max(1, Number(params.page) || 1);
    const limit = params.limit ? Number(params.limit) : undefined;

    const result = await getTreatmentSessions({
        userClinicId,
        page,
        limit,
        order: params.order,
        orderBy: params.orderBy,
        search: params.search,
    });

    return (
        <>
            <TreatmentSessionsTable
                result={{
                    ...result,
                    data: result.data.map((ts) => toTreatmentSessionDto(ts)),
                }}
            />
        </>
    );
}
