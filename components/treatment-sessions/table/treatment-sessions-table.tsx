"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
    DataTable,
    DataTableSkeleton,
} from "@/components/ui/data-table/data-table";
// import { deleteTreatmentSession } from "@/actions/treatment-sessions/";
import { getColumns, TreatmentSessionRow } from "./columns"; // adjust path to where getColumns lives
import {
    DataTablePagination,
    DataTablePaginationSkeleton,
} from "@/components/ui/data-table/data-table-pagination";
import { PaginatedResult } from "@/lib/types/pagination";
import { TreatmentSessionDto } from "@/lib/dtos/treatment-session";
import { TreatmentSessionsTableToolbar } from "./treatment-sessions-table-toolbar";
import { useRouter } from "next/navigation";

interface TreatmentSessionsTableProps {
    // data: TreatmentSessionRow[];
    onEdit?: (session: TreatmentSessionRow) => void;
    result: PaginatedResult<TreatmentSessionDto>;
}

export function TreatmentSessionsTable({
    // data,
    onEdit,

    result,
}: TreatmentSessionsTableProps) {
    const [sessionToDelete, setSessionToDelete] =
        useState<TreatmentSessionRow | null>(null);
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    const handleDeleteRequest = (session: TreatmentSessionRow) => {
        setSessionToDelete(session);
    };

    const handleConfirmDelete = () => {
        if (!sessionToDelete) return;

        startTransition(async () => {
            try {
                // await deleteTreatmentSession(sessionToDelete.id);
                toast.success("تم حذف الجلسة بنجاح");
            } catch (error) {
                console.error(error);
                toast.error("حدث خطأ أثناء حذف الجلسة");
            } finally {
                setSessionToDelete(null);
            }
        });
    };

    const columns = getColumns({
        onEdit,
        onDelete: handleDeleteRequest,
        onView: (sessionId) => router.push(`/sessions/${sessionId}`),
    });

    return (
        <div className="space-y-6">
            {/* Datatable Toolbar */}
            <TreatmentSessionsTableToolbar />

            {/* DataTable */}
            <DataTable columns={columns} data={result.data} />

            {/* TODO: Add Pagination */}
            <DataTablePagination pagination={result.pagination} />

            {/* Delete Session Dialog */}
            <AlertDialog
                open={!!sessionToDelete}
                onOpenChange={(open) => !open && setSessionToDelete(null)}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>تأكيد الحذف</AlertDialogTitle>
                        <AlertDialogDescription>
                            هل أنت متأكد من حذف هذه الجلسة العلاجية؟ لا يمكن
                            التراجع عن هذا الإجراء.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={isPending}>
                            إلغاء
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleConfirmDelete}
                            disabled={isPending}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            {isPending ? "جارٍ الحذف..." : "حذف"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

export function TreatmentSessionsTableSkeleton() {
    return (
        <div className="space-y-6">
            <TreatmentSessionsTableToolbar />

            <DataTableSkeleton rows={8} columns={6} />

            <DataTablePaginationSkeleton />
        </div>
    );
}
