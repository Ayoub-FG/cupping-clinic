import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { priceFormatter } from "@/lib/currency";
import { getArabicDates } from "@/lib/date";
import { TreatmentSessionDto } from "@/lib/dtos/treatment-session";
import { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";

export type TreatmentSessionRow = TreatmentSessionDto;

interface GetColumnsProps {
    onEdit?: (session: TreatmentSessionRow) => void;
    onDelete?: (session: TreatmentSessionRow) => void;
    onView?: (sessionId: string) => void
}

const centered = (content: React.ReactNode) => (
    <div className="flex items-center justify-center text-center w-full">
        {content}
    </div>
);

// TODO:
const statusConfig: Record<
    string,
    {
        label: string;
        variant: "default" | "secondary" | "destructive" | "outline";
    }
> = {
    SCHEDULED: { label: "مجدولة", variant: "secondary" },
    // IN_PROGRESS: { label: "قيد التنفيذ", variant: "default" },
    COMPLETED: { label: "مكتملة", variant: "outline" },
    CANCELLED: { label: "ملغاة", variant: "destructive" },
    // NO_SHOW: { label: "لم يحضر", variant: "destructive" },
};

export function getColumns({
    onEdit,
    onDelete,
    onView
}: GetColumnsProps = {}): ColumnDef<TreatmentSessionRow>[] {
    return [
        {
            accessorKey: "patient",
            header: () => centered("المريض"),
            cell: ({ row }) => {
                const patient = row.original.patient;
                const fullName = `${patient.firstName} ${patient.lastName}`;

                return centered(
                    <div className="flex flex-col items-center min-w-30">
                        <p className="font-medium truncate max-w-40">
                            {fullName}
                        </p>
                        <p className="text-sm text-muted-foreground truncate max-w-40">
                            {patient.phone}
                        </p>
                    </div>,
                );
            },
        },
        {
            accessorKey: "services",
            header: () => centered("الخدمات"),
            meta: {
                className: "hidden sm:table-cell",
            },
            cell: ({ row }) => {
                const services = row.original.services;

                return centered(
                    <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-55">
                        {services.map((s) => (
                            <Badge
                                key={s.serviceId}
                                variant="outline"
                                className="whitespace-nowrap"
                            >
                                {s.serviceName}
                                {s.quantity > 1 ? ` ×${s.quantity}` : ""}
                            </Badge>
                        ))}
                    </div>,
                );
            },
        },
        {
            id: "total",
            header: () => centered("الإجمالي"),
            meta: {
                className: "hidden md:table-cell",
            },
            cell: ({ row }) => {
                const total = row.original.services.reduce(
                    (sum, s) =>
                        sum + Number(s.appliedPrice) * (s.quantity ?? 0),
                    0,
                );

                return centered(
                    <span className="font-medium whitespace-nowrap">
                        {priceFormatter.format(total)}
                    </span>,
                );
            },
        },
        {
            accessorKey: "scheduledAt",
            header: () => centered("موعد الجلسة"),
            meta: {
                className: "hidden lg:table-cell",
            },
            cell: ({ row }) => {
                const scheduledAt = row.original.scheduledAt;

                if (!scheduledAt) {
                    return centered(
                        <span className="whitespace-nowrap text-sm">/</span>,
                    );
                }

                const { gregorian, hijri } = getArabicDates(scheduledAt);

                return centered(
                    <span className="whitespace-nowrap text-sm flex flex-col gap-2">
                        <span>{gregorian}</span>
                        <span>{hijri}</span>
                    </span>,
                );
            },
        },
        {
            accessorKey: "status",
            header: () => centered("الحالة"),
            cell: ({ getValue }) => {
                const status = getValue() as string;
                const config = statusConfig[status] ?? {
                    label: status,
                    variant: "secondary" as const,
                };

                return centered(
                    <Badge variant={config.variant}>{config.label}</Badge>,
                );
            },
        },
        {
            id: "actions",
            header: () => centered("إجراءات"),
            cell: ({ row }) => {
                const session = row.original;

                return centered(
                    <div className="flex items-center justify-center gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                            onClick={() => onView?.(session.id )}
                            aria-label="عرض الملف"
                        >
                            <Eye className="h-4 w-4" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-primary hover:text-primary cursor-pointer"
                            onClick={() => onEdit?.(session)}
                            aria-label="تعديل"
                        >
                            <Pencil className="h-4 w-4" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive cursor-pointer"
                            onClick={() => onDelete?.(session)}
                            aria-label="حذف"
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>,
                );
            },
        },
    ];
}
