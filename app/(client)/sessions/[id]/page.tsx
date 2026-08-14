import { AdminTopbar } from "@/components/admin-topbar";
import { DashboardContainer } from "@/components/dashboard-container";
import { Section } from "@/components/section";
import { getCurrentUser } from "@/lib/auth/user";
import { Suspense } from "react";
import {
    SessionOverviewServer,
    SessionOverviewSkeleton,
} from "@/components/treatment-sessions/session-overview-server";
import {
    SessionServicesServer,
    SessionServicesSkeleton,
} from "@/components/treatment-sessions/session-services-server";
import {
    SessionDocumentsServer,
    SessionDocumentsSkeleton,
} from "@/components/treatment-sessions/session-documents-server";

export const metadata = {
    title: "تفاصيل الجلسة",
};

export default async function SessionPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const user = await getCurrentUser();
    const clinicId = user.clinicId;

    if (!clinicId) return;

    return (
        <div className="w-full">
            <AdminTopbar />

            <DashboardContainer>
                <div className="mx-auto space-y-8">
                    {/* Overview: patient, doctor, schedule, payment, notes */}
                    <Section title="تفاصيل الجلسة">
                        <Suspense fallback={<SessionOverviewSkeleton />}>
                            <SessionOverviewServer
                                sessionId={id}
                                clinicId={clinicId}
                            />
                        </Suspense>
                    </Section>

                    {/* Services applied during the session */}
                    <Section title="الخدمات المقدمة">
                        <Suspense fallback={<SessionServicesSkeleton />}>
                            <SessionServicesServer
                                sessionId={id}
                                clinicId={clinicId}
                            />
                        </Suspense>
                    </Section>

                    {/* Generate/download documents (treatment report, receipt, ...)
                    + history of previously issued documents for this session */}
                    <Section title="المستندات">
                        <Suspense fallback={<SessionDocumentsSkeleton />}>
                            <SessionDocumentsServer
                                sessionId={id}
                                clinicId={clinicId}
                            />
                        </Suspense>
                    </Section>

                    {/* TODO: consider a "الجلسات السابقة لهذا المريض" (patient's
                    other sessions) section — extra query against
                    `treatmentSession.findMany({ where: { patientId, id: { not: id } } })` —
                    useful context for the doctor/receptionist but not essential for v1. */}

                    {/* TODO: session-level actions (edit, cancel, mark completed,
                    delete) aren't in this page yet — wire up whatever
                    server actions/dialogs the sessions list already uses,
                    probably as buttons next to the title in
                    SessionOverviewCard or in the AdminTopbar area. */}
                </div>
            </DashboardContainer>
        </div>
    );
}
