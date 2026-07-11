import { prisma } from "@/lib/prisma";
import { CreateDoctorInput } from "@/lib/validations/doctor";

interface CreateDoctorParams {
    data: CreateDoctorInput;
}

export async function createDoctor({ data }: CreateDoctorParams) {
    return prisma.doctor.create({
        data,
    });
}
