import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function AddServiceButton() {
    return (
        <Button className="text-background bg-primary p-4 rounded-md">
            <Plus className="h-6 w-6" />
            <span>إضافة خدمة</span>
        </Button>
    );
}
