import { prisma } from "@/lib/prisma";
import { UpdateDoctorInput } from "@/lib/validations/doctor";

interface UpdateDoctorParams {
    clinicId: string;
    doctorId: string;
    data: UpdateDoctorInput;
}

export async function updateDoctor({
    clinicId,
    doctorId,
    data,
}: UpdateDoctorParams) {
    const [doctor] = await prisma.doctor.updateManyAndReturn({
        where: {
            id: doctorId,
            clinicId,
        },
        data: {
            ...data,
        },
    });

    if (!doctor) throw new Error("Doctor not found");

    return doctor;
}
