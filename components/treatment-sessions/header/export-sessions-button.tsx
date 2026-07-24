import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export function ExportSessionsButton() {
    // TODO
    return (
        <Button className="text-black bg-secondary p-4 rounded-md">
            <Download className="h-6 w-6" />
            <span>تصدير البيانات</span>
        </Button>
    );
}
