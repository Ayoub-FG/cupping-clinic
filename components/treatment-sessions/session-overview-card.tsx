import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SessionStatusBadge } from "./session-status-badge";
import {
    CalendarClock,
    NotebookText,
    Phone,
    Stethoscope,
    Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
    Doctor,
    Patient,
    Payment,
    TreatmentSession,
} from "@prisma/client";

type SessionWithRelations = TreatmentSession & {
    patient: Patient;
    doctor: Doctor | null;
    payment: Payment[];
};

// TODO: if the app already has a shared date formatter (e.g. `@/lib/format-date`
// with Hijri/Gregorian support like the welcome card), use that instead of this
// local one for consistency.
function formatDateTime(date: Date | null) {
    if (!date) return "—";
    return new Intl.DateTimeFormat("ar-DZ", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(date);
}

const PAYMENT_LABELS: Record<
    Payment["status"],
    { label: string; className: string }
> = {
    PAID: {
        label: "مدفوع",
        className: "text-emerald-600 dark:text-emerald-400",
    },
    PENDING: {
        label: "غير مدفوع",
        className: "text-amber-600 dark:text-amber-400",
    },
};

export function SessionOverviewCard({
    session,
}: {
    session: SessionWithRelations;
}) {
    const patientName = `${session.patient.firstName} ${session.patient.lastName}`;
    const doctorName = session.doctor
        ? `${session.doctor.firstName} ${session.doctor.lastName}`
        : null;
    console.log("--DEBUG-------------");
    console.log(session.payment[0].status);
    console.log("--DEBUG-------------");
    return (
        <Card className="overflow-hidden">
            <CardContent className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <Link
                            href={`/patients/${session.patient.id}`}
                            className="text-lg font-semibold hover:underline underline-offset-4"
                        >
                            {patientName}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-0.5">
                            {/* TODO: add a human-friendly session reference/number if the
                            product wants one (e.g. #A-0231), rather than the raw uuid */}
                            جلسة بتاريخ {formatDateTime(session.scheduledAt)}
                        </p>
                    </div>

                    <SessionStatusBadge status={session.status} />
                </div>

                <Separator className="my-5" />

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <InfoTile
                        icon={Stethoscope}
                        label="الطبيب"
                        value={doctorName ?? "غير محدد"}
                    />

                    <InfoTile
                        icon={CalendarClock}
                        label="موعد الجلسة"
                        value={formatDateTime(session.scheduledAt)}
                    />

                    <InfoTile
                        icon={Wallet}
                        label="الدفع"
                        value={
                            session.payment[0] ? (
                                <span
                                    className={cn(
                                        "font-medium",
                                        PAYMENT_LABELS[session.payment[0]?.status]
                                            ?.className,
                                    )}
                                >
                                    {
                                        PAYMENT_LABELS[session.payment[0]?.status]
                                            ?.label
                                    }{" "}
                                    · {session.payment[0]?.amount.toString()} دج
                                </span>
                            ) : (
                                <span className="text-muted-foreground">
                                    لا يوجد دفع مسجل
                                </span>
                            )
                        }
                    />

                    <InfoTile
                        icon={Phone}
                        label="هاتف المريض"
                        value={session.patient.phone}
                    />
                </div>

                {session.notes && (
                    <>
                        <Separator className="my-5" />
                        <div className="flex items-start gap-3">
                            <NotebookText className="size-4 text-muted-foreground mt-0.5 shrink-0" />
                            <div>
                                <p className="text-sm font-medium mb-1">
                                    ملاحظات
                                </p>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {session.notes}
                                </p>
                            </div>
                        </div>
                    </>
                )}
            </CardContent>
        </Card>
    );
}

function InfoTile({
    icon: Icon,
    label,
    value,
}: {
    icon: typeof Phone;
    label: string;
    value: React.ReactNode;
}) {
    return (
        <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Icon className="size-4 text-muted-foreground" />
            </div>
            <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                <div className="text-sm font-medium truncate">{value}</div>
            </div>
        </div>
    );
}
