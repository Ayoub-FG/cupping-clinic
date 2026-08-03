"use client";

import { usePathname, useSearchParams } from "next/navigation";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { PaginationMeta } from "@/lib/types/pagination";
import { Skeleton } from "../skeleton";

interface DataTablePaginationProps {
    pagination: PaginationMeta;
}

// Builds a URL for the current path, keeping existing search params
// (filters, search query, etc.) and only overriding the given ones.
function createPageUrl(
    pathname: string,
    searchParams: URLSearchParams,
    updates: Record<string, string | number>,
) {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
        params.set(key, String(value));
    });

    return `${pathname}?${params.toString()}`;
}

// Returns page numbers with ellipsis placeholders, ex: [1, "...", 4, 5, 6, "...", 10]
function getPageRange(current: number, total: number): (number | "ellipsis")[] {
    const delta = 1;
    const range: (number | "ellipsis")[] = [];

    for (let i = 1; i <= total; i++) {
        if (
            i === 1 ||
            i === total ||
            (i >= current - delta && i <= current + delta)
        ) {
            range.push(i);
        } else if (range[range.length - 1] !== "ellipsis") {
            range.push("ellipsis");
        }
    }

    return range;
}

export function DataTablePagination({ pagination }: DataTablePaginationProps) {
    const { page, totalPages, totalItems } = pagination;
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const pageRange = getPageRange(page, totalPages);

    const canPreviousPage = page > 1;
    const canNextPage = page < totalPages;

    return (
        <Pagination>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious
                        text="السابق"
                        dir="rtl"
                        href={createPageUrl(pathname, searchParams, {
                            page: page - 1,
                        })}
                        aria-disabled={!canPreviousPage}
                        className={
                            !canPreviousPage
                                ? "pointer-events-none opacity-50"
                                : undefined
                        }
                    />
                </PaginationItem>

                {pageRange.map((p, index) =>
                    p === "ellipsis" ? (
                        <PaginationItem key={`ellipsis-${index}`}>
                            <PaginationEllipsis />
                        </PaginationItem>
                    ) : (
                        <PaginationItem key={p}>
                            <PaginationLink
                                href={createPageUrl(pathname, searchParams, {
                                    page: p,
                                })}
                                isActive={p === page}
                            >
                                {p}
                            </PaginationLink>
                        </PaginationItem>
                    ),
                )}

                <PaginationItem>
                    <PaginationNext
                        text="التالي"
                        dir="rtl"
                        href={createPageUrl(pathname, searchParams, {
                            page: page + 1,
                        })}
                        aria-disabled={!canNextPage}
                        className={
                            !canNextPage
                                ? "pointer-events-none opacity-50"
                                : undefined
                        }
                    />
                </PaginationItem>

                <PaginationItem>
                    <span className="px-3 text-sm font-medium text-muted-foreground">
                        إجمالي النتائج: {totalItems}
                    </span>
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
}

export function DataTablePaginationSkeleton() {
    return (
        <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-28" />

            <div className="flex items-center gap-2">
                <Skeleton className="h-9 w-20" />
                <Skeleton className="h-9 w-24" />
                <Skeleton className="h-9 w-9" />
                <Skeleton className="h-9 w-9" />
            </div>
        </div>
    );
}
