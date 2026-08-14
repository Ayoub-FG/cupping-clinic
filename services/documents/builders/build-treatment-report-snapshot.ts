import { prisma } from "@/lib/prisma";
import { TreatmentReportSnapshot } from "@/lib/types/documents/snapshots/treatment-report-snapshot";
import { Prisma } from "@prisma/client";

export async function buildTreatmentReportSnapshot(
    encounterId: string,
    clinicId: string,
): Promise<TreatmentReportSnapshot> {
    const encounter = await prisma.treatmentSession.findUnique({
        where: {
            id: encounterId,
            clinicId
        },
        include: {
            clinic: true,
            patient: true,
            doctor: true,
            services: true,
            payment: true,
        },
    });

    if (!encounter) {
        throw new Error("Treatment session not found");
    }

    const subtotal = encounter.services.reduce(
        (sum, service) => sum.plus(service.appliedPrice.mul(service.quantity)),
        new Prisma.Decimal(0),
    );

    const paid = encounter.payment
        .filter((payment) => payment.status === "PAID")
        .reduce(
            (sum, payment) => sum.plus(payment.amount),
            new Prisma.Decimal(0),
        );

    const discount = new Prisma.Decimal(0);
    const total = subtotal.minus(discount);
    const remaining = Prisma.Decimal.max(
        total.minus(paid),
        new Prisma.Decimal(0),
    );

    const snapshot: TreatmentReportSnapshot = {
        clinic: {
            name: encounter.clinic.name,
            logoUrl: null,
            phone: null,
            email: null,
            address: null,
        },

        patient: {
            firstName: encounter.patient.firstName,
            lastName: encounter.patient.lastName,
            phone: encounter.patient.phone,
            dateOfBirth: encounter.patient.dateOfBirth?.toISOString() ?? null,
            gender:
                encounter.patient.gender === "UNSET"
                    ? null
                    : encounter.patient.gender,
        },

        practitioner: {
            name: encounter.doctor
                ? `${encounter.doctor.firstName} ${encounter.doctor.lastName}`
                : "—",
            specialty: null,
        },

        encounter: {
            date:
                encounter.endedAt?.toISOString() ??
                encounter.scheduledAt?.toISOString() ??
                encounter.createdAt.toISOString(),

            notes: encounter.notes,
            observations: null,
        },

        services: encounter.services.map((service) => ({
            name: service.serviceName,
            quantity: service.quantity,
            unitPrice: service.appliedPrice.toFixed(2),
            total: service.appliedPrice.mul(service.quantity).toFixed(2),
            notes: service.notes,
        })),

        billing: {
            subtotal: subtotal.toFixed(2),
            discount: discount.toFixed(2),
            total: total.toFixed(2),
            paid: paid.toFixed(2),
            remaining: remaining.toFixed(2),
        },
    };

    return snapshot;
}
