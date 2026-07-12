"use client";

import { ColumnDef } from "@tanstack/react-table";
import type { ServiceDto } from "@/lib/dtos/service";
import { Prisma } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

export type ServiceRow = ServiceDto;

interface GetColumnsProps {
    onEdit?: (service: ServiceRow) => void;
    onDelete?: (service: ServiceRow) => void;
}

const centered = (content: React.ReactNode) => (
    <div className="flex items-center justify-center text-center w-full">
        {content}
    </div>
);

const priceFormatter = new Intl.NumberFormat("ar-DZ", {
    style: "currency",
    currency: "DZD",
    maximumFractionDigits: 2,
});

export function getColumns({
    onEdit,
    onDelete,
}: GetColumnsProps = {}): ColumnDef<ServiceRow>[] {
    return [
        {
            accessorKey: "name",
            header: () => centered("اسم الخدمة"),
            cell: ({ getValue }) => centered(getValue<string>()),
        },
        {
            accessorKey: "price",
            header: () => centered("السعر"),
            cell: ({ getValue }) => {
                const price = getValue<Prisma.Decimal | number>();
                const formatted = priceFormatter.format(Number(price));

                return centered(
                    <span dir="ltr" className="tabular-nums">
                        {formatted}
                    </span>,
                );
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
            id: "actions",
            header: () => centered("إجراءات"),
            cell: ({ row }) => {
                const service = row.original;

                return centered(
                    <div className="flex items-center justify-center gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-primary hover:text-primary cursor-pointer"
                            onClick={() => onEdit?.(service)}
                            aria-label="تعديل"
                        >
                            <Pencil className="h-4 w-4" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => onDelete?.(service)}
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

export const columns = getColumns({});
