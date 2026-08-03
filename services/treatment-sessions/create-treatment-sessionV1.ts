import { prisma } from "@/lib/prisma";
import { CreateTreatmentSessionInput } from "@/lib/validations/treatment-session";

interface CreateTreatmentSessionParams {
    clinicId: string;
    data: CreateTreatmentSessionInput;
}

export async function createTreatmentSession({
    clinicId,
    data,
}: CreateTreatmentSessionParams) {
    return prisma.$transaction(async (tx) => {
        // Try to find an existing patient
        const existingPatient = await tx.patient.findFirst({
            where: {
                clinicId,
                firstName: data.patient.firstName,
                lastName: data.patient.lastName,
                phone: data.patient.phone,
                isArchived: false,
            },
            select: {
                id: true,
            },
        });

        const patientId =
            existingPatient?.id ??
            (
                await tx.patient.create({
                    data: {
                        clinicId,
                        firstName: data.patient.firstName,
                        lastName: data.patient.lastName,
                        phone: data.patient.phone,
                    },
                    select: {
                        id: true,
                    },
                })
            ).id;

        return tx.treatmentSession.create({
            data: {
                clinicId,
                patientId,
                doctorId: data.doctorId,
                notes: data.notes,
                status: data.status,
                scheduledAt: data.scheduledAt,

                services: {
                    create: data.services.map((service) => ({
                        service: {
                            connect: {
                                id: service.serviceId,
                            },
                        },
                        quantity: service.quantity,
                        appliedPrice: service.appliedPrice,
                        notes: service.notes,
                        serviceName: service.serviceName,
                    })),
                },
            },

            include: {
                patient: true,
                services: {
                    include: {
                        service: true,
                    },
                },
            },
        });
    });
}
