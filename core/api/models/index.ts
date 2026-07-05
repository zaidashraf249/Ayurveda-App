// Generic API Error Model
export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

// DummyJSON Pagination Model
export interface PaginatedResponse<T> {
  limit: number;
  skip: number;
  total: number;
  data: T[]; // Mapped from products/users etc.
}

// MockAPI generally returns arrays, but we can standardise it
export interface MockApiResponse<T> {
  data: T[];
}
