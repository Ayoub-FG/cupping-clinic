export type PaginationMeta = {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasPreviousPage: boolean;
    hasNextPage: boolean;
};

export type PaginatedResult<T> = {
    data: T[];
    pagination: PaginationMeta;
};
