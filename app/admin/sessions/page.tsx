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
    const data = (await getTreatmentSessions({ userClinicId })).map((ts) =>
        toTreatmentSessionDto(ts),
    );

    return (
        <>
            <TreatmentSessionsTable data={data} />
            {/* {JSON.stringify(data)} */}
        </>
    );
}
