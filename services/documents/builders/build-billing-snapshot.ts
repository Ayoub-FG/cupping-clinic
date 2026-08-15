import { prisma } from "@/lib/prisma";
import type { BillingSnapshot } from "../templates/billing-template";
import { Prisma } from "@prisma/client";

/**
 * Adjust this to whatever your actual Prisma query for a session/encounter
 * returns (e.g. `Encounter & { patient, clinic, services, payments }`).
 * This is a minimal shape covering what the snapshot needs — swap it for
 * your generated Prisma type once wired up.
 */
// type EncounterForBilling = {
//   date: Date | string;
//   clinic: {
//     name: string;
//     logoUrl: string | null;
//     phone: string | null;
//     email: string | null;
//     address: string | null;
//   };
//   patient: {
//     firstName: string;
//     lastName: string;
//   };
//   services: {
//     name: string;
//     quantity: number;
//     unitPrice: string | number;
//     total: string | number;
//     notes: string | null;
//   }[];
//   // TODO: replace with however billing totals are actually computed/stored
//   // (a related `Invoice`/`Billing` record, or a computed helper) — this
//   // builder assumes they're already available on the encounter.
//   billing: {
//     subtotal: string | number;
//     discount: string | number;
//     total: string | number;
//     paid: string | number;
//     remaining: string | number;
//   };
// };

export async function buildBillingSnapshot(
    encounterId: string,
    clinicId: string,
): Promise<BillingSnapshot> {
    const encounter = await prisma.treatmentSession.findFirst({
        where: {
            id: encounterId,
            clinicId,
        },
        include: {
            services: true,
            clinic: {
                select: {
                    name: true,
                },
            },
            patient: {
                select: {
                    firstName: true,
                    lastName: true,
                },
            },
            payment: {
                select: {
                    amount: true,
                    status: true,
                },
            },
        },
    });

    if (!encounter) {
        // TODO:
        throw new Error("Not found");
    }

    const clinic = {
        ...encounter.clinic,
        phone: "/",
        email: "ayoubfergeg@gmail.com",
        address: "/",
    };

    const patient = encounter.patient;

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

    const services = encounter.services.map((service) => ({
        name: service.serviceName,
        quantity: service.quantity,
        unitPrice: String(service.appliedPrice),
        total: String(total),
        notes: service.notes,
    }));

    return {
        clinic: {
            name: clinic.name,
            logoUrl: null,
            phone: clinic.phone,
            email: clinic.phone,
            address: clinic.address,
        },
        patient,
        encounter: {
            date: new Date(encounter.createdAt).toISOString(),
        },
        services,
        billing: {
            subtotal: String(total),
            discount: String("0%"),
            total: String(total),
            paid: String(paid),
            remaining: String(remaining),
        },
    };
}
