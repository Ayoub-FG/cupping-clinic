import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function AddPatientButton() {
    return (
        <Button className="text-background bg-primary p-4 rounded-md">
            <Plus className="h-6 w-6" />
            <span>إضافة مريض</span>
        </Button>
    );
}
