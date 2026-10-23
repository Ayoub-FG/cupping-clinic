import "dotenv/config";

import { prisma } from "@/lib/prisma";
import { confirm, input, select } from "@inquirer/prompts";

const SUBSCRIPTION_PLANS = ["TRIAL", "BASIC", "PRO", "ENTERPRISE"] as const;

type SubscriptionPlan = (typeof SUBSCRIPTION_PLANS)[number];

const SUBSCRIPTION_DURATIONS = [
    { name: "1 month", value: 1 },
    { name: "3 months", value: 3 },
    { name: "6 months", value: 6 },
    { name: "12 months", value: 12 },
] as const;

function heading(title: string) {
    console.log(`\n=== ${title} ===\n`);
}

function formatDate(date: Date | null | undefined) {
    return date ? date.toLocaleString() : "Not set";
}

function addMonths(date: Date, months: number): Date {
    // Clamp the day to the last day of the target month.
    // Example: January 31 + 1 month = February 28/29.
    const result = new Date(date);
    const originalDay = result.getDate();

    result.setDate(1);
    result.setMonth(result.getMonth() + months);

    const lastDay = new Date(
        result.getFullYear(),
        result.getMonth() + 1,
        0,
    ).getDate();

    result.setDate(Math.min(originalDay, lastDay));

    return result;
}

// function formatDateInput(date: Date): string {
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, "0");
//     const day = String(date.getDate()).padStart(2, "0");

//     return `${year}-${month}-${day}`;
// }

function parseDateInput(value: string): Date | null {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return null;
    }

    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    // Reject invalid dates such as 2026-02-31.
    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return null;
    }

    return date;
}

function getRecommendedStartDate(endsAt: Date | null | undefined) {
    const now = new Date();

    return endsAt && endsAt > now ? endsAt : now;
}

async function findClinic() {
    const query = await input({
        message: "Enter clinic name or ID:",
        validate: (value) =>
            value.trim().length > 0 || "Please enter a clinic name or ID.",
    });

    const searchTerm = query.trim();

    const isUuid =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
            searchTerm,
        );

    const clinics = await prisma.clinic.findMany({
        where: {
            OR: [
                {
                    name: {
                        contains: searchTerm,
                        mode: "insensitive",
                    },
                },
                ...(isUuid ? [{ id: searchTerm }] : []),
            ],
        },
        select: {
            id: true,
            name: true,
            createdAt: true,
            subscription: {
                select: {
                    id: true,
                    plan: true,
                    status: true,
                    startsAt: true,
                    endsAt: true,
                },
            },
        },
        orderBy: {
            name: "asc",
        },
        take: 20,
    });

    if (clinics.length === 0) {
        throw new Error(`No clinic found matching "${searchTerm}".`);
    }

    const clinicId = await select({
        message: "Select the clinic:",
        choices: clinics.map((clinic) => ({
            name: `${clinic.name} — ${clinic.id}`,
            value: clinic.id,
            description: `Plan: ${clinic.subscription?.plan ?? "No subscription"} | Status: ${
                clinic.subscription?.status ?? "Not set"
            }`,
        })),
        pageSize: 10,
    });

    return clinics.find((clinic) => clinic.id === clinicId)!;
}

async function main() {
    heading("Renew Clinic Subscription");

    const clinic = await findClinic();
    const currentSubscription = clinic.subscription;

    console.log("\nClinic selected:");
    console.log(`  Name:       ${clinic.name}`);
    console.log(`  ID:         ${clinic.id}`);
    console.log(`  Created:    ${formatDate(clinic.createdAt)}`);

    console.log("\nCurrent subscription:");

    if (currentSubscription) {
        console.log(`  Plan:       ${currentSubscription.plan}`);
        console.log(`  Status:     ${currentSubscription.status}`);
        console.log(
            `  Starts at:  ${formatDate(currentSubscription.startsAt)}`,
        );
        console.log(`  Ends at:    ${formatDate(currentSubscription.endsAt)}`);
    } else {
        console.log("  No subscription record exists.");
    }

    const plan = await select<SubscriptionPlan>({
        message: "Select the new subscription plan:",
        choices: SUBSCRIPTION_PLANS.map((value) => ({
            name: value,
            value,
        })),
        default: currentSubscription?.plan ?? "BASIC",
    });

    const durationMonths = await select({
        message: "Select the subscription duration:",
        choices: SUBSCRIPTION_DURATIONS.map((duration) => ({
            name: duration.name,
            value: duration.value,
        })),
        default: 1,
    });

    const recommendedStart = getRecommendedStartDate(
        currentSubscription?.endsAt,
    );

    const startDateInput = await input({
        message:
            "Start date (YYYY-MM-DD), or press Enter to use the recommended start:",
        default: "",
        validate: (value) => {
            if (!value.trim()) return true;

            return (
                parseDateInput(value.trim()) !== null ||
                "Enter a valid date in YYYY-MM-DD format."
            );
        },
    });

    // Keep the exact timestamp for an early renewal when using
    // the recommended start. A manually entered date starts at midnight.
    const startsAt = startDateInput.trim()
        ? parseDateInput(startDateInput.trim())!
        : recommendedStart;

    const endsAt = addMonths(startsAt, durationMonths);

    // A trial plan has TRIAL status; paid plans become ACTIVE.
    // This schema has no separate payment confirmation field.
    const status = plan === "TRIAL" ? "TRIAL" : "ACTIVE";

    console.log("\nProposed subscription change:");
    console.log(`  Clinic:     ${clinic.name}`);
    console.log(`  Plan:       ${plan}`);
    console.log(`  Status:     ${status}`);
    console.log(`  Starts at:  ${formatDate(startsAt)}`);
    console.log(`  Ends at:    ${formatDate(endsAt)}`);
    console.log(
        `  Operation:  ${currentSubscription ? "Update existing subscription" : "Create subscription"}`,
    );

    if (startsAt < new Date()) {
        console.log("\nWarning: The selected start date is in the past.");
    }

    if (currentSubscription?.endsAt && startsAt < currentSubscription.endsAt) {
        console.log(
            "\nWarning: The selected start date is before the current expiration date.",
        );
    }

    const approved = await confirm({
        message: "Apply this subscription change?",
        default: false,
    });

    if (!approved) {
        console.log("\nOperation cancelled. No changes were made.");
        return;
    }

    // Re-read and write within a transaction to use the latest
    // subscription state and preserve the clinic's unique subscription.
    const subscription = await prisma.$transaction(async (tx) => {
        const latest = await tx.clinic.findUnique({
            where: { id: clinic.id },
            select: {
                id: true,
                subscription: {
                    select: { id: true },
                },
            },
        });

        if (!latest) {
            throw new Error("The clinic no longer exists.");
        }

        return tx.subscription.upsert({
            where: {
                clinicId: clinic.id,
            },
            create: {
                clinicId: clinic.id,
                plan,
                status,
                startsAt,
                endsAt,
            },
            update: {
                plan,
                status,
                startsAt,
                endsAt,
            },
        });
    });

    console.log("\nSubscription saved successfully.");
    console.log(`  Subscription ID: ${subscription.id}`);
    console.log(`  Plan:            ${subscription.plan}`);
    console.log(`  Status:          ${subscription.status}`);
    console.log(`  Starts at:       ${formatDate(subscription.startsAt)}`);
    console.log(`  Ends at:         ${formatDate(subscription.endsAt)}`);
}

main()
    .catch((error: unknown) => {
        if (error instanceof Error && error.name === "ExitPromptError") {
            console.log("\nOperation cancelled.");
            return;
        }

        console.error("\nFailed to renew subscription:");
        console.error(error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
