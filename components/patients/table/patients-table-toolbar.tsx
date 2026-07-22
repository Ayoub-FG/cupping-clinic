import {
    DatatableToolbar,
    FilterConfig,
    SortOption,
} from "@/components/ui/data-table/data-table-toolbar";

const patientSortOptions: SortOption[] = [
    { value: "createdAt-desc", label: "الأحدث إضافة" },
    { value: "createdAt-asc", label: "الأقدم إضافة" },
    { value: "firstName-asc", label: "الاسم (أ - ي)" },
    { value: "firstName-desc", label: "الاسم (ي - أ)" },
];

const patientFilters: FilterConfig[] = [
    {
        key: "gender",
        label: "الجنس",
        placeholder: "الجنس",
        options: [
            { value: "all", label: "الكل" },
            { value: "male", label: "ذكر" },
            { value: "female", label: "أنثى" },
        ],
    },
];

export function PatientsTableToolbar() {
    return (
        <DatatableToolbar
            searchPlaceholder="ابحث بالاسم أو رقم الهاتف..."
            filters={patientFilters}
            sortOptions={patientSortOptions}
        />
    );
}
