import { Document, Types } from 'mongoose';

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ContactInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export interface ContactDocument extends ContactInput, Document {
  _id: Types.ObjectId;
  status: 'new' | 'in_review' | 'contacted';
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  data?: ContactDocument;
  errors?: Record<string, string>;
}

export interface ContactListResponse {
  success: boolean;
  count: number;
  data: ContactDocument[];
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface ContactQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}