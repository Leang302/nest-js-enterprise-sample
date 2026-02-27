export declare class PaginationMetaDto {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    constructor(total: number, page: number, limit: number);
}
