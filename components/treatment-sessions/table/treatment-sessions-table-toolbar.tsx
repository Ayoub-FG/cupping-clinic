import { DatatableToolbar } from "@/components/ui/data-table/data-table-toolbar";

export function TreatmentSessionsTableToolbar() {
    return (
        <DatatableToolbar
            searchPlaceholder="ابحث باسم المريض، رقم الهاتف أو الإيمايل..."
            filters={[
                {
                    key: "status",
                    label: "الحالة",
                    placeholder: "الحالة",
                    width: "w-36",
                    options: [
                        { value: "all", label: "الكل" },
                        { value: "scheduled", label: "مجدولة" },
                        { value: "completed", label: "مكتملة" },
                        { value: "cancelled", label: "ملغاة" },
                    ],
                },
            ]}
            sortOptions={[
                { value: "date-desc", label: "الأحدث" },
                { value: "date-asc", label: "الأقدم" },
            ]}
            defaultOrderBy="date"
        />
    );
}
