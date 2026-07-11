import { prisma } from "@/lib/prisma";

interface GetDoctorParams {
    doctorId: string;
    userClinicId: string;
}

export async function getDoctor({ doctorId, userClinicId }: GetDoctorParams) {
    return prisma.doctor.findFirst({
        where: {
            id: doctorId,
            clinicId: userClinicId,
        },
    });
}
