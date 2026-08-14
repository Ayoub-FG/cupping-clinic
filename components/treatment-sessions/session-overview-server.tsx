import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma"; // TODO: confirm actual prisma client import path
import { SessionOverviewCard } from "./session-overview-card";
import { Skeleton } from "@/components/ui/skeleton";

export async function SessionOverviewServer({
    sessionId,
    clinicId,
}: {
    sessionId: string;
    clinicId: string;
}) {
    const session = await prisma.treatmentSession.findFirst({
        where: { id: sessionId, clinicId },
        include: {
            patient: true,
            doctor: true,
            payment: true,
        },
    });

    if (!session) notFound();

    console.log("*************DEBUG*****************");
    console.log(session);
    console.log("*************DEBUG*****************");

    // TODO: consider also fetching `clinic` (name/logo) here if the printable
    // documents or this page need clinic branding beyond what `clinicId` gives us.

    return <SessionOverviewCard session={session} />;
}

export function SessionOverviewSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-8 w-64" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-24 w-full rounded-xl" />
                ))}
            </div>
        </div>
    );
}
