import { Plus } from "lucide-react";
import Link from "next/link";

export function AddSessionButton() {
    return (
        <Link
            href="/admin/sessions/new"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 text-background hover:opacity-90"
        >
            <Plus className="h-6 w-6" />
            <span>إضافة جلسة</span>
        </Link>
    );
}
