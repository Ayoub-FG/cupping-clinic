import { prisma } from "@/lib/prisma";
import { UpdateClinicInput } from "@/lib/validations/clinic";

interface UpdateClinicParams {
    clinicId: string;
    data: UpdateClinicInput;
}

export async function updateClinic({ clinicId, data }: UpdateClinicParams) {
    const [clinic] = await prisma.clinic.updateManyAndReturn({
        where: {
            id: clinicId,
        },
        data: {
            ...data,
        },
    });

    if (!clinic) throw new Error("Clinic not found");

    return clinic;
}
