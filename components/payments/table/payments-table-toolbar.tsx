import { DatatableToolbar, SortOption } from "@/components/ui/data-table/data-table-toolbar";

const paymentSortOptions: SortOption[] = [
    { value: "createdAt-desc", label: "الأحدث إضافة" },
    { value: "createdAt-asc", label: "الأقدم إضافة" },
];

export function PaymentsTableToolbar() {
    return (
        <DatatableToolbar
            searchPlaceholder="ابحث بالاسم أو رقم الهاتف..."

            sortOptions={paymentSortOptions}
        />
    );
}
