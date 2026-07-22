import { DatatableToolbar } from "@/components/ui/data-table/data-table-toolbar";

export function ServicesTableToolbar() {
    return (
        <DatatableToolbar
            searchPlaceholder="ابحث باسم الخدمة..."
            sortOptions={[
                { value: "createdAt-desc", label: "الأحدث إضافة" },
                { value: "price-asc", label: "السعر (الأقل)" },
                { value: "price-desc", label: "السعر (الأعلى)" },
            ]}
        />
    );
}
