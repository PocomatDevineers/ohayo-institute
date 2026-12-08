export interface GalleryDocument {
  _id: string;
  title: string;
  category: string;
  imageUrl: string;
  publicId?: string;
  featured: boolean;
  order: number;
  caption: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface GalleryResponse {
  success: boolean;
  count?: number;
  data: GalleryDocument | GalleryDocument[];
  message?: string;
  pagination?: PaginationMeta;
}

export interface CreateGalleryInput {
  title: string;
  category: string;
  imageUrl: string;
  publicId?: string;
  featured?: boolean;
  order?: number;
  caption?: string;
}

export interface UpdateGalleryInput {
  title?: string;
  category?: string;
  imageUrl?: string;
  publicId?: string;
  featured?: boolean;
  order?: number;
  caption?: string;
}

export interface GalleryQueryParams {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  featured?: boolean;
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