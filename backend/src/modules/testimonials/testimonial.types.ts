export interface TestimonialDocument {
  _id: string;
  name: string;
  avatar: string;
  publicId?: string;
  quote: string;
  rating: number;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TestimonialResponse {
  success: boolean;
  count?: number;
  data: TestimonialDocument | TestimonialDocument[];
  message?: string;
  pagination?: PaginationMeta;
}

export interface CreateTestimonialInput {
  name: string;
  avatar: string;
  publicId?: string;
  quote: string;
  rating: number;
  order?: number;
}

export interface UpdateTestimonialInput {
  name?: string;
  avatar?: string;
  publicId?: string;
  quote?: string;
  rating?: number;
  order?: number;
}

export interface TestimonialQueryParams {
  page?: number;
  limit?: number;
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