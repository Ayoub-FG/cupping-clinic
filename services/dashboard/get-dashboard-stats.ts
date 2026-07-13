import { getDayRange, getMonthRange } from "@/lib/date";
import { prisma } from "@/lib/prisma";

interface GetDashboardStatsParams {
    clinicId: string;
}

export async function getDashboardStats({ clinicId }: GetDashboardStatsParams) {
    /*
    totalPatients
    totalRevenueThisMonth
    appointmentsToday
    todaySessions
    monthSessions
  */
    const now = new Date();

    const { start: todayStart, end: todayEnd } = getDayRange(now);
    const { start: thisMonthStart, end: thisMonthEnd } = getMonthRange(now);

    const totalPatientsQuery = prisma.patient.count({
        where: {
            clinicId,
        },
    });

    const monthRevenueQuery = prisma.payment.aggregate({
        where: {
            createdAt: {
                gte: thisMonthStart,
                lt: thisMonthEnd,
            },
            treatmentSession: {
                clinicId,
            },
        },
        _sum: {
            amount: true,
        },
    });

    const todaySessionsQuery = prisma.treatmentSession.count({
        where: {
            clinicId,
            scheduledAt: {
                gte: todayStart,
                lt: todayEnd,
            },
        },
    });

    const monthSessionsQuery = prisma.treatmentSession.count({
        where: {
            clinicId,
            scheduledAt: {
                gte: thisMonthStart,
                lt: thisMonthEnd,
            },
        },
    });

    const [totalPatients, monthRevenueResult, todaySessions, monthSessions] =
        await Promise.all([
            totalPatientsQuery,
            monthRevenueQuery,
            todaySessionsQuery,
            monthSessionsQuery,
        ]);

    const monthRevenue = monthRevenueResult._sum.amount?.toNumber() ?? 0;

    return {
        totalPatients,
        monthRevenue,
        todaySessions,
        monthSessions,
    };
}
