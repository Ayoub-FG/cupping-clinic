import { prisma } from "@/lib/prisma";
import { CreateClinicInput } from "@/lib/validations/clinic";

interface CreateClinicParams {
    data: CreateClinicInput;
}

export async function createClinic({ data }: CreateClinicParams) {
    return prisma.clinic.create({
        data,
    });
}
