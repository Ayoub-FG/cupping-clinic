import { prisma } from "@/lib/prisma";
import { CreatePatientInput } from "@/lib/validations/patient";

interface CreatePatientParams {
    clinicId: string;
    data: CreatePatientInput;
}

export async function createPatient({ clinicId, data }: CreatePatientParams) {
    const result = await prisma.$queryRaw`
  SELECT current_database(), current_schema()
`;

    console.log("===========================");
    console.log(result);
    console.log("===========================");

    const patient = await prisma.patient.create({
        data: {
            ...data,
            clinicId,
        },
    });

    return patient;

    console.log("===========================");
    console.log("Created patient:", patient);
    console.log("===========================");
}
