import { Plus } from "lucide-react";
import { CreateServiceFormDialog } from "../table/form/create-service-form-dialog";

export function AddServiceButton() {
    return (
        <CreateServiceFormDialog>
            <Plus className="h-6 w-6" />
            <span>إضافة خدمة</span>
        </CreateServiceFormDialog>
    );
}
