import { addDays } from "date-fns";
import { prisma } from "@/lib/prisma";
import { SubscriptionPlan, SubscriptionStatus, UserRole } from "@prisma/client";
import { auth } from "@/lib/auth/auth";

const TRIAL_DAYS = 14;

export interface RegisterClinicInput {
    clinicName: string;

    ownerFirstName: string;
    ownerLastName: string;
    ownerPhone: string;

    email: string;
    password: string;
}

export async function registerClinic({
    clinicName,
    ownerFirstName,
    ownerLastName,
    ownerPhone,
    email,
    password,
}: RegisterClinicInput) {
    // 1. Create Better Auth user
    const result = await auth.api.signUpEmail({
        body: {
            email,
            password,
            name: `${ownerFirstName} ${ownerLastName}`,
        },
    });

    if (!result?.user) {
        throw new Error("Failed to create Better Auth user.");
    }

    const user = result.user;

    // 2. Create everything else atomically
    const data = await prisma.$transaction(async (tx) => {
        const clinic = await tx.clinic.create({
            data: {
                name: clinicName,
            },
        });

        const subscription = await tx.subscription.create({
            data: {
                clinicId: clinic.id,
                plan: SubscriptionPlan.TRIAL,
                status: SubscriptionStatus.TRIAL,
                startsAt: new Date(),
                endsAt: addDays(new Date(), TRIAL_DAYS),
            },
        });

        const doctor = await tx.doctor.create({
            data: {
                clinicId: clinic.id,
                firstName: ownerFirstName,
                lastName: ownerLastName,
                email,
                phone: ownerPhone,
            },
        });

        await tx.user.update({
            where: {
                id: user.id,
            },
            data: {
                clinicId: clinic.id,
                doctorId: doctor.id,
                role: UserRole.Owner,
                isActive: true,
            },
        });

        return {
            clinic,
            subscription,
            doctor,
        };
    });

    return {
        user,
        ...data,
    };
}
