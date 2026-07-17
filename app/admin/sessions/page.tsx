import { TreatmentSessionsTable } from "@/components/treatment-sessions/table/treatment-sessions-table";
import { getCurrentUser } from "@/lib/auth/user";
import { toTreatmentSessionDto } from "@/lib/dtos/mappers/treatment-session";
import { getTreatmentSessions } from "@/services/treatment-sessions/get-treatment-sessions";

export default async function SessionsPage() {
    const user = await getCurrentUser();
    const userClinicId = user.clinicId;

    if (!userClinicId) {
        return;
    }

    const result = await getTreatmentSessions({ userClinicId });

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
