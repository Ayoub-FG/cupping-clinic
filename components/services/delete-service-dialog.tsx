"use client";

import { deleteServiceAction } from "@/actions/services/delete-service";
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
import { useRouter } from "next/navigation";
import { useState } from "react";

interface DeleteServiceDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    serviceId: string | null;
    serviceName?: string;
}

export function DeleteServiceDialog({
    open,
    onOpenChange,
    serviceId,
    serviceName,
}: DeleteServiceDialogProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!serviceId) return;
        setIsDeleting(true);

        try {
            const result = await deleteServiceAction(serviceId);

            if (!result.success) {
                console.error(result.error);
                // TODO: Error Toast
                return;
            }

            // TODO: Success Toast
            console.log("Service deleted successfully");
            onOpenChange(false);
            router.refresh();
        } catch (error) {
            console.error(error);
            // TODO: Error Toast
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <Dialog onOpenChange={onOpenChange} open={open}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader className="text-right pr-8">
                    <DialogTitle>حذف الخدمة</DialogTitle>
                    <DialogDescription>
                        {serviceName
                            ? `هل أنت متأكد أنك تريد حذف "${serviceName}"؟ لا يمكن التراجع عن هذا الإجراء.`
                            : "هل أنت متأكد أنك تريد حذف هذه الخدمة؟ لا يمكن التراجع عن هذا الإجراء."}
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
