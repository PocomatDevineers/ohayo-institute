export interface BlogDocument {
  _id: string;
  type: 'featured' | 'side' | 'card';
  title: string;
  body: string;
  date: string;
  image: string;
  publicId?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface BlogResponse {
  success: boolean;
  count?: number;
  data: BlogDocument | BlogDocument[];
  message?: string;
  pagination?: PaginationMeta;
}

export interface CreateBlogInput {
  type: 'featured' | 'side' | 'card';
  title: string;
  body: string;
  date: string;
  image: string;
  publicId?: string;
  order: number;
}

export interface UpdateBlogInput {
  type?: 'featured' | 'side' | 'card';
  title?: string;
  body?: string;
  date?: string;
  image?: string;
  publicId?: string;
  order?: number;
}

export interface BlogQueryParams {
  page?: number;
  limit?: number;
  type?: 'featured' | 'side' | 'card';
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}