import { getCurrentUser } from "@/lib/auth/user";
import { getPatients } from "@/services/patients/get-patients";

export async function PatientsList() {
    const user = await getCurrentUser();
    const patients = await getPatients({ userClinicId: user.clinicId! });

    return (
        <div className="flex flex-col gap-4 ">
            {patients.map((patient) => (
                <div key={patient.id}>
                    {patient.firstName +
                        " " +
                        patient.lastName +
                        " | " +
                        patient.phone}
                </div>
            ))}
        </div>
    );
}
