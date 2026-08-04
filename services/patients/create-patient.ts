import { cacheTags } from "@/lib/cache/tags";
import { prisma } from "@/lib/prisma";
import { CreatePatientInput } from "@/lib/validations/patient";
import { revalidateTag } from "next/cache";

interface CreatePatientParams {
    clinicId: string;
    data: CreatePatientInput;
}

export async function createPatient({ clinicId, data }: CreatePatientParams) {
    const patient = await prisma.patient.create({
        data: {
            ...data,
            clinicId,
        },
    });

    revalidateTag(cacheTags.patients(clinicId), "max");
    revalidateTag(cacheTags.dashboard(clinicId), "max");
    return patient;
}
