import { prisma } from "@/lib/prisma"; // TODO: confirm actual prisma client import path
import { SessionServicesTable } from "./session-services-table";
import { Skeleton } from "@/components/ui/skeleton";

export async function SessionServicesServer({
    sessionId,
    clinicId,
}: {
    sessionId: string;
    clinicId: string;
}) {
    const services = await prisma.treatmentSessionService.findMany({
        where: { sessionId, treatmentSession: { clinicId } },
        orderBy: { createdAt: "asc" },
    });

    return <SessionServicesTable services={services} />;
}

export function SessionServicesSkeleton() {
    return (
        <div className="space-y-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
        </div>
    );
}
