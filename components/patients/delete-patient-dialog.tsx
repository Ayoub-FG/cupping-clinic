"use client";

import { deletePatientAction } from "@/actions/patients/delete-patient";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { useState } from "react";

interface DeletePatientDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    patientId: string | null;
    patientName?: string;
}

export function DeletePatientDialog({
    open,
    onOpenChange,
    patientId,
    patientName,
}: DeletePatientDialogProps) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (!patientId) return;

        setIsDeleting(true);

        const result = await deletePatientAction(patientId);

        setIsDeleting(false);

        if (!result.success) {
            console.error(result.error);

            // TODO: Error Toast
            return;
        }

        // TODO: Success Toast
        console.log("Patient deleted successfully");
        onOpenChange(false);
    };

    return (
        <Dialog onOpenChange={onOpenChange} open={open}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader className="text-right pr-8">
                    <DialogTitle>حذف المريض</DialogTitle>
                    <DialogDescription>
                        {patientName
                            ? `هل أنت متأكد أنك تريد حذف "${patientName}"؟ سيتم حذف جميع البيانات المرتبطة به ولا يمكن التراجع عن هذا الإجراء.`
                            : "هل أنت متأكد أنك تريد حذف هذا المريض؟ لا يمكن التراجع عن هذا الإجراء."}
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter className="pt-6">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isDeleting}
                    >
                        إلغاء
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={isDeleting}
                    >
                        {isDeleting && (
                            <Loader2 className="me-2 h-4 w-4 animate-spin" />
                        )}
                        حذف
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
