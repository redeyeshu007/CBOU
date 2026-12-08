export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface MediaAsset {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}
