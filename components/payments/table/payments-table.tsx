"use client";
import {
    DataTable,
    DataTableSkeleton,
} from "@/components/ui/data-table/data-table";
import {
    DataTablePagination,
    DataTablePaginationSkeleton,
} from "@/components/ui/data-table/data-table-pagination";
import { PaymentDto } from "@/lib/dtos/payment";
import { PaginatedResult } from "@/lib/types/pagination";
import { PaymentsTableToolbar } from "./payments-table-toolbar";
import { getColumns, PaymentRow } from "./columns";
import { useState } from "react";

interface PaymentsTableProps {
    result: PaginatedResult<PaymentDto>;
}

export function PaymentsTable({ result }: PaymentsTableProps) {
    const [paymentToDelete, setPaymentToDelete] = useState<PaymentRow | null>(
        null,
    );

    const handleDeleteRequest = (session: PaymentRow) => {
        setPaymentToDelete(session);
    };

    const columns = getColumns({
        // onEdit,
        onDelete: handleDeleteRequest,
    });

    return (
        <div className="space-y-6">
            {/* Toolbar */}
            <PaymentsTableToolbar />

            {/* Datatable */}
            <DataTable columns={columns} data={result.data} />

            {/* Pagination */}
            <DataTablePagination pagination={result.pagination} />
        </div>
    );
}

export function PaymentsTableSkeleton() {
    return (
        <div className="space-y-6">
            <PaymentsTableToolbar />

            <DataTableSkeleton rows={8} columns={5} />

            <DataTablePaginationSkeleton />
        </div>
    );
}
