import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { priceFormatter } from "@/lib/currency";
import { PaymentDto } from "@/lib/dtos/payment";
import { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";

export type PaymentRow = PaymentDto;

interface GetColumnsProps {
    onView?: (id: string) => void;
    onEdit?: (payment: PaymentRow) => void;
    onDelete?: (payment: PaymentRow) => void;
}

// Small helper to keep both header and cell centered without repeating classNames everywhere
const centered = (content: React.ReactNode) => (
    <div className="flex items-center justify-center text-center w-full">
        {content}
    </div>
);

export function getColumns({
    onView,
    onEdit,
    onDelete,
}: GetColumnsProps = {}): ColumnDef<PaymentRow>[] {
    return [
        {
            accessorKey: "id",
            header: () => centered("ID"),
            cell: ({ getValue }) => centered(getValue<string>()),
        },
        {
            accessorKey: "amount",
            header: () => centered("المجموع"),
            cell: ({ row }) => {
                const amount = row.original.amount;

                return centered(priceFormatter.format(amount));
            },
        },

        {
            accessorKey: "createdAt",
            header: () => centered("تاريخ الإضافة"),
            cell: ({ getValue }) => {
                const date = getValue<Date>();
                const formatted = new Intl.DateTimeFormat("ar-DZ", {
                    dateStyle: "medium",
                    timeStyle: "short",
                }).format(date);

                return centered(formatted);
            },
        },
        {
            accessorKey: "sessionId",
            header: () => centered("معرّف الجلسة"),
            cell: ({ getValue }) => centered(getValue<string>()),
        },
        {
            accessorKey: "status",
            header: () => centered("الحالة"),
            cell: ({ row }) => {
                const status = row.original.status;
                const config: {
                    label: string;
                    variant:
                        "default" | "secondary" | "destructive" | "outline";
                } = {
                    label: status === "PAID" ? "تم الدفع" : "معلّق",
                    variant: status === "PAID" ? "secondary" : "destructive",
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
                const patient = row.original;

                return centered(
                    <div className="flex items-center justify-center gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                            onClick={() => onView?.(patient.id ?? "")}
                            aria-label="عرض الملف"
                        >
                            <Eye className="h-4 w-4" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-primary hover:text-primary"
                            // onClick={onClick}
                            aria-label="تعديل"
                        >
                            <Pencil className="h-4 w-4" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => onDelete?.(patient)}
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
