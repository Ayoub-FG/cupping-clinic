"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ArrowUpDown, RotateCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export type SortOption = {
    value: string; // `${orderBy}-${order}`
    label: string;
};

export type FilterOption = {
    value: string;
    label: string;
};

export type FilterConfig = {
    key: string; // search param key, e.g. "gender", "status"
    label: string; // accessible label
    placeholder: string;
    width?: string; // tailwind width class, defaults to w-32
    allValue?: string; // sentinel meaning "no filter", default "all"
    options: FilterOption[]; // include the "all" entry yourself
};

type DatatableToolbarProps = {
    searchPlaceholder?: string;
    searchParamKey?: string; // default "search"
    searchDebounceMs?: number; // default 350
    filters?: FilterConfig[]; // entity-specific dropdowns, e.g. gender for patients
    sortOptions: SortOption[]; // required — every table sorts differently
    defaultOrderBy?: string; // default "createdAt"
    defaultOrder?: string; // default "desc"
};

export function DatatableToolbar({
    searchPlaceholder = "ابحث...",
    searchParamKey = "search",
    searchDebounceMs = 350,
    filters = [],
    sortOptions,
    defaultOrderBy = "createdAt",
    defaultOrder = "desc",
}: DatatableToolbarProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const search = searchParams.get(searchParamKey) ?? "";
    const orderBy = searchParams.get("orderBy") ?? defaultOrderBy;
    const order = searchParams.get("order") ?? defaultOrder;

    const [searchValue, setSearchValue] = useState(search);

    const updateParams = useCallback(
        (updates: Record<string, string | null>) => {
            const params = new URLSearchParams(searchParams.toString());

            for (const [key, value] of Object.entries(updates)) {
                if (value === null || value === "") {
                    params.delete(key);
                } else {
                    params.set(key, value);
                }
            }

            // Any filter/search/sort change should reset pagination back to page 1
            params.set("page", "1");

            startTransition(() => {
                router.replace(`${pathname}?${params.toString()}`, {
                    scroll: false,
                });
            });
        },
        [router, pathname, searchParams],
    );

    const handleSearchChange = (value: string) => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            updateParams({ [searchParamKey]: value || null });
        }, searchDebounceMs);
    };

    const handleReset = () => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        startTransition(() => {
            router.replace(pathname, { scroll: false });
        });
    };

    useEffect(() => {
        setSearchValue(search);
    }, [search]);

    const hasActiveFilters =
        Boolean(search) ||
        orderBy !== defaultOrderBy ||
        order !== defaultOrder ||
        filters.some((filter) => {
            const allValue = filter.allValue ?? "all";
            return (searchParams.get(filter.key) ?? allValue) !== allValue;
        });

    return (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            {/* Search */}
            <div className="relative w-full sm:max-w-xs">
                <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                    value={searchValue}
                    placeholder={searchPlaceholder}
                    onChange={(e) => {
                        const value = e.target.value;
                        setSearchValue(value);
                        handleSearchChange(value);
                    }}
                    className="pe-3 ps-9"
                />
            </div>

            <div className="flex items-center gap-2">
                {/* Dynamic entity-specific filters */}
                {filters.map((filter) => {
                    const allValue = filter.allValue ?? "all";
                    const currentValue =
                        searchParams.get(filter.key) ?? allValue;

                    return (
                        <Select
                            key={filter.key}
                            value={currentValue}
                            onValueChange={(value) =>
                                updateParams({
                                    [filter.key]:
                                        value === allValue ? null : value,
                                })
                            }
                        >
                            <SelectTrigger className={filter.width ?? "w-32"}>
                                <SelectValue placeholder={filter.placeholder}>
                                    {(value: string) =>
                                        filter.options.find(
                                            (option) => option.value === value,
                                        )?.label ?? filter.placeholder
                                    }
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                {filter.options.map((option) => (
                                    <SelectItem
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    );
                })}

                {/* Sort */}
                <Select
                    value={`${orderBy}-${order}`}
                    onValueChange={(value) => {
                        const [newOrderBy, newOrder] = value!.split("-");
                        updateParams({ orderBy: newOrderBy, order: newOrder });
                    }}
                >
                    <SelectTrigger className="w-40">
                        <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
                        <SelectValue placeholder="الترتيب">
                            {(value: string) =>
                                sortOptions.find(
                                    (option) => option.value === value,
                                )?.label ?? "الترتيب"
                            }
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {sortOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Reset */}
                {hasActiveFilters && (
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="إعادة تعيين الفلاتر"
                        onClick={handleReset}
                        disabled={isPending}
                        className="text-muted-foreground"
                    >
                        <RotateCw className="h-4 w-4" />
                    </Button>
                )}
            </div>
        </div>
    );
}
