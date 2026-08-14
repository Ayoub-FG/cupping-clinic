import { Badge } from "@/components/ui/badge";
import type { TreatmentSessionStatus } from "@prisma/client";
import { cn } from "@/lib/utils";

// TODO: if a status badge for sessions already exists elsewhere in the
// codebase (e.g. next to a sessions table), reuse that one instead and
// delete this file to avoid two sources of truth.

const STATUS_CONFIG: Record<
    TreatmentSessionStatus,
    { label: string; className: string }
> = {
    SCHEDULED: {
        label: "مجدولة",
        className:
            "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
    },
    COMPLETED: {
        label: "مكتملة",
        className:
            "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
    },
    CANCELLED: {
        label: "ملغاة",
        className:
            "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20",
    },
};

export function SessionStatusBadge({
    status,
    className,
}: {
    status: TreatmentSessionStatus;
    className?: string;
}) {
    const config = STATUS_CONFIG[status];

    return (
        <Badge
            variant="outline"
            className={cn(config.className, "font-medium", className)}
        >
            {config.label}
        </Badge>
    );
}
