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
import { DataTable } from "@/components/ui/data-table";
// import { deleteTreatmentSession } from "@/actions/treatment-sessions/";
import { getColumns, TreatmentSessionRow } from "./columns"; // adjust path to where getColumns lives

interface TreatmentSessionsTableProps {
    data: TreatmentSessionRow[];
    onEdit?: (session: TreatmentSessionRow) => void;
}

export function TreatmentSessionsTable({
    data,
    onEdit,
}: TreatmentSessionsTableProps) {
    const [sessionToDelete, setSessionToDelete] =
        useState<TreatmentSessionRow | null>(null);
    const [isPending, startTransition] = useTransition();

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
                toast.error("حدث خطأ أثناء حذف الجلسة");
            } finally {
                setSessionToDelete(null);
            }
        });
    };

    const columns = getColumns({
        onEdit,
        onDelete: handleDeleteRequest,
    });

    return (
        <>
            <DataTable columns={columns} data={data} />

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
        </>
    );
}
