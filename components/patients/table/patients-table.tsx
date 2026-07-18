"use client";

import { useState } from "react";

import { DataTable } from "@/components/ui/data-table/data-table";
import { getColumns, PatientRow } from "./columns"; // adjust path to where getColumns lives
import { DataTableToolbar } from "@/components/ui/data-table/data-table-toolbar";
import { DataTablePagination } from "@/components/ui/data-table/data-table-pagination";
import { PaginatedResult } from "@/lib/types/pagination";
import { PatientDto } from "@/lib/dtos/patient";
import { DeletePatientDialog } from "../delete-patient-dialog";

interface PatientsTableProps {
    // data: PatientRow[];
    onEdit?: (session: PatientRow) => void;
    result: PaginatedResult<PatientDto>;
}

export function PatientsTable({
    onEdit,

    result,
}: PatientsTableProps) {
    const [patientToDelete, setPatientToDelete] = useState<PatientRow | null>(
        null,
    );

    const handleDeleteRequest = (session: PatientRow) => {
        setPatientToDelete(session);
    };

    const columns = getColumns({
        onEdit,
        onDelete: handleDeleteRequest,
    });

    return (
        <div className="space-y-6">
            {/* TODO: Add Toolbar */}
            <DataTableToolbar />

            {/* DataTable */}
            <DataTable
                columns={columns}
                data={result.data.map((p) => ({ ...p, sessionsCount: 1 }))}
            />

            {/* DataTable Pagination */}
            <DataTablePagination pagination={result.pagination} />

            {/* Delete Session Dialog */}
            <DeletePatientDialog
                open={!!patientToDelete}
                onOpenChange={(open) => {
                    if (!open) setPatientToDelete(null);
                }}
                patientId={patientToDelete?.id ?? null}
                patientName={
                    patientToDelete
                        ? `${patientToDelete.firstName} ${patientToDelete.lastName}`
                        : undefined
                }
            />
        </div>
    );
}
