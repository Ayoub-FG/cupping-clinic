import { prisma } from "@/lib/prisma";
import { UpdatePatientInput } from "@/lib/validations/patient";

interface UpdatePatientParams {
    clinicId: string;
    patientId: string;
    data: UpdatePatientInput;
}

export async function updatePatient({
    clinicId,
    patientId,
    data,
}: UpdatePatientParams) {
    const [patient] = await prisma.patient.updateManyAndReturn({
        where: {
            id: patientId,
            clinicId,
        },
        data: {
            ...data,
        },
    });

    if (!patient) throw new Error("Patient not found");

    return patient;
}
