import { cacheTags } from "@/lib/cache/tags";
import { getDayRange, getMonthRange } from "@/lib/date";
import { prisma } from "@/lib/prisma";
import { subDays, subMonths } from "date-fns";
import { cacheLife, cacheTag } from "next/cache";

interface GetDashboardStatsParams {
    now: Date;
    clinicId: string;
}

interface CountPatientsOptions {
    start?: Date;
    end?: Date;
}
function countPatients(clinicId: string, options?: CountPatientsOptions) {
    return prisma.patient.count({
        where: {
            clinicId,
            isArchived: false,
            ...(options && {
                createdAt: {
                    gte: options.start,
                    lt: options.end,
                },
            }),
        },
    });
}

function monthRevenueQuery(clinicId: string, start: Date, end: Date) {
    return prisma.payment.aggregate({
        where: {
            createdAt: {
                gte: start,
                lt: end,
            },
            treatmentSession: {
                clinicId,
            },
        },
        _sum: {
            amount: true,
        },
    });
}

function sessionsCountQuery(clinicId: string, start: Date, end: Date) {
    return prisma.treatmentSession.count({
        where: {
            clinicId,
            OR: [
                {
                    scheduledAt: {
                        gte: start,
                        lt: end,
                    },
                },

                {
                    scheduledAt: null,
                    createdAt: {
                        gte: start,
                        lt: end,
                    },
                },
            ],
        },
    });
}

function calculatePercentageChange(current: number, previous: number) {
    if (previous === 0) {
        if (current === 0) return 0;
        return null;
    }

    return (current - previous) / previous;
}

export async function getDashboardStats({
    clinicId,
    now,
}: GetDashboardStatsParams) {
    "use cache";
    cacheTag(cacheTags.dashboard(clinicId));

    const { start: todayStart, end: todayEnd } = getDayRange(now);
    const { start: yesterdayStart, end: yesterdayEnd } = getDayRange(
        subDays(now, 1),
    );

    const { start: thisMonthStart, end: thisMonthEnd } = getMonthRange(now);
    const { start: previousMonthStart, end: previousMonthEnd } = getMonthRange(
        subMonths(now, 1),
    );

    const [
        totalPatients,
        totalPatientsTillPreviousMonth,

        currentMonthRevenueResult,
        previousMonthRevenueResult,

        todaySessions,
        yesterdaySessions,

        currentMonthSessions,
        previousMonthSessions,
    ] = await Promise.all([
        // Total Patients
        countPatients(clinicId),
        countPatients(clinicId, {
            end: previousMonthEnd,
        }),

        // Month Revenue
        monthRevenueQuery(clinicId, thisMonthStart, thisMonthEnd),
        monthRevenueQuery(clinicId, previousMonthStart, previousMonthEnd),

        // Today Sessions
        sessionsCountQuery(clinicId, todayStart, todayEnd),
        sessionsCountQuery(clinicId, yesterdayStart, yesterdayEnd),

        // Month Sessions
        sessionsCountQuery(clinicId, thisMonthStart, thisMonthEnd),
        sessionsCountQuery(clinicId, previousMonthStart, previousMonthEnd),
    ]);
    const currentMonthRevenue =
        currentMonthRevenueResult._sum.amount?.toNumber() ?? 0;

    const previousMonthRevenue =
        previousMonthRevenueResult._sum.amount?.toNumber() ?? 0;

    return {
        // Total patients are compared to total patients till the last day of previous month,
        // So change rate represents the monthly increase
        totalPatients: {
            value: totalPatients,
            change: calculatePercentageChange(
                totalPatients,
                totalPatientsTillPreviousMonth,
            ),
        },

        todaySessions: {
            value: todaySessions,
            change: calculatePercentageChange(todaySessions, yesterdaySessions),
        },

        monthSessions: {
            value: currentMonthSessions,
            change: calculatePercentageChange(
                currentMonthSessions,
                previousMonthSessions,
            ),
        },

        monthRevenue: {
            value: currentMonthRevenue,
            change: calculatePercentageChange(
                currentMonthRevenue,
                previousMonthRevenue,
            ),
        },
    };
}
