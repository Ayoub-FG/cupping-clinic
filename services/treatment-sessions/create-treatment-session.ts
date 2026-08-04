import { cacheTags } from "@/lib/cache/tags";
import { prisma } from "@/lib/prisma";
import { type CreateSessionInput } from "@/lib/validations/session";
import { TreatmentSessionStatus } from "@prisma/client";
import { revalidateTag } from "next/cache";

interface CreateTreatmentSessionParams {
    clinicId: string;
    data: CreateSessionInput;
}
export async function createTreatmentSession({
    clinicId,
    data,
}: CreateTreatmentSessionParams) {
    const session = await prisma.$transaction(async (tx) => {
        // Find-or-create the patient, scoped to this clinic, by
        // firstName + lastName + phone (no explicit patientId from the client).
        let patient = await tx.patient.findFirst({
            where: {
                clinicId,
                firstName: data.patient.firstName,
                lastName: data.patient.lastName,
                phone: data.patient.phone,
            },
        });

        if (!patient) {
            patient = await tx.patient.create({
                data: {
                    clinicId,
                    firstName: data.patient.firstName,
                    lastName: data.patient.lastName,
                    phone: data.patient.phone,
                    email: data.patient.email,
                    address: data.patient.address,
                    dateOfBirth: data.patient.dateOfBirth,
                    gender: data.patient.gender ?? "MALE",
                },
            });
        }

        const created = await tx.treatmentSession.create({
            data: {
                clinicId,
                patientId: patient.id,
                doctorId: data.doctorId,
                notes: data.notes,
                status:
                    data.mode === "scheduled"
                        ? TreatmentSessionStatus.SCHEDULED
                        : TreatmentSessionStatus.COMPLETED,
                scheduledAt:
                    data.mode === "scheduled" ? data.scheduledAt : undefined,
                services: data.services.length
                    ? {
                          create: data.services.map((line) => ({
                              serviceId: line.serviceId,
                              quantity: line.quantity,
                              appliedPrice: line.appliedPrice,
                              notes: line.notes,
                              serviceName: line.serviceName,
                          })),
                      }
                    : undefined,
            },

            include: {
                patient: true,
                doctor: true,
                services: { include: { service: true } }, // TODO
            },
        });

        if (
            data.mode === "now" &&
            data.recordPayment &&
            data.paymentAmount !== undefined
        ) {
            await tx.payment.create({
                data: {
                    sessionId: created.id,
                    amount: data.paymentAmount,
                    status: data.paymentStatus ?? "PAID",
                },
            });
        }

        return created;
    });

    revalidateTag(cacheTags.treatmentSessions(clinicId), "max");
    revalidateTag(cacheTags.dashboard(clinicId), "max");
    revalidateTag(cacheTags.payments(clinicId), "max");

    return session;
}
