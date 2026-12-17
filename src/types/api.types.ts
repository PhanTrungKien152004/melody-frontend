export interface ApiResponse<T> {
  readonly data: T;
}

export interface CursorPaginationMeta {
  readonly limit: number;
  readonly nextCursor: string | null;
  readonly hasNextPage: boolean;
}

export interface PaginatedResponse<T> {
  readonly data: T[];
  readonly meta: CursorPaginationMeta;
}

export interface ApiErrorPayload {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly details?: unknown;
    readonly requestId?: string;
  };
}
