import { getTreatmentSessions } from "@/services/treatment-sessions/get-treatment-sessions";
import { TreatmentSessionsTable } from "./treatment-sessions-table";
import { toTreatmentSessionDto } from "@/lib/dtos/mappers/treatment-session";
import { Prisma } from "@prisma/client";

interface TreatmentSessionsTableServerProps {
    clinicId: string;
    search?: string;
    limit?: number;
    orderBy?: "createdAt" | "updatedAt";
    order?: Prisma.SortOrder;
    page?: number;
}

export async function TreatmentSessionsTableServer({
    clinicId,
    page,
    limit,
    order,
    orderBy,
    search,
}: TreatmentSessionsTableServerProps) {
    const result = await getTreatmentSessions({
        userClinicId: clinicId,
        page,
        limit,
        order,
        orderBy,
        search,
    });
    return (
        <TreatmentSessionsTable
            result={{
                ...result,
                data: result.data.map((ts) => toTreatmentSessionDto(ts)),
            }}
        />
    );
}
