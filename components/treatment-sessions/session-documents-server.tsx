import { prisma } from "@/lib/prisma"; // TODO: confirm actual prisma client import path
import { notFound } from "next/navigation";
import { SessionDocumentActions } from "./session-document-actions";
import { SessionDocumentsHistory } from "./session-documents-history";
import { Skeleton } from "@/components/ui/skeleton";

export async function SessionDocumentsServer({
    sessionId,
    clinicId,
}: {
    sessionId: string;
    clinicId: string;
}) {
    // Fetched separately from SessionOverviewServer (Suspense boundaries run in
    // parallel) — kept intentionally minimal since only status/payment are
    // needed to decide which document buttons are available.
    const session = await prisma.treatmentSession.findFirst({
        where: { id: sessionId, clinicId },
        select: {
            id: true,
            status: true,
            payment: { select: { status: true } },
        },
    });

    if (!session) notFound();

    const documents = await prisma.document.findMany({
        where: { encounterId: sessionId, clinicId },
        orderBy: { issuedAt: "desc" },
    });

    return (
        <div className="space-y-6">
            <SessionDocumentActions sessionId={sessionId} session={session} />

            {documents.length > 0 && (
                <SessionDocumentsHistory documents={documents} />
            )}
        </div>
    );
}

export function SessionDocumentsSkeleton() {
    return (
        <div className="flex gap-3">
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-10 w-40" />
        </div>
    );
}
