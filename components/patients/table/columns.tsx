"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { UpdatePatientTrigger } from "../update-patient-trigger";
import { PatientDto } from "@/lib/dtos/patient";

export type PatientRow = PatientDto & {
    sessionsCount: number;
};

interface GetColumnsProps {
    onView?: (id: string) => void;
    onEdit?: (patient: PatientRow) => void;
    onDelete?: (patient: PatientRow) => void;
}

// Small helper to keep both header and cell centered without repeating classNames everywhere
const centered = (content: React.ReactNode) => (
    <div className="flex items-center justify-center text-center w-full">
        {content}
    </div>
);

export function getColumns({
    onView,
    // onEdit,
    onDelete,
}: GetColumnsProps = {}): ColumnDef<PatientRow>[] {
    return [
        {
            accessorKey: "firstName",
            header: () => centered("الاسم"),
            cell: ({ getValue }) => centered(getValue<string>()),
        },
        {
            accessorKey: "lastName",
            header: () => centered("اللقب"),
            cell: ({ getValue }) => centered(getValue<string>()),
        },
        {
            accessorKey: "phone",
            header: () => centered("رقم الهاتف"),
            cell: ({ getValue }) =>
                centered(
                    <span dir="ltr" className="tabular-nums">
                        {getValue<string>()}
                    </span>,
                ),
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
            accessorKey: "sessionsCount",
            header: () => centered("عدد الحصص"),
            cell: ({ getValue }) => centered(getValue<number>()),
        },
        {
            id: "actions",
            header: () => centered("إجراءات"),
            cell: ({ row }) => {
                const patient = row.original;
                const updateInput = {
                    id: patient.id,
                    firstName: patient.firstName,
                    lastName: patient.lastName,
                    email: patient.email ?? undefined,
                    phone: patient.phone,
                    address: patient.address ?? undefined,
                    dateOfBirth: patient.dateOfBirth ?? undefined,
                    gender: patient.gender,
                };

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

                        <UpdatePatientTrigger patient={updateInput}>
                            {(onClick) => (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-primary hover:text-primary"
                                    onClick={onClick}
                                    aria-label="تعديل"
                                >
                                    <Pencil className="h-4 w-4" />
                                </Button>
                            )}
                        </UpdatePatientTrigger>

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

export const columns = getColumns();
