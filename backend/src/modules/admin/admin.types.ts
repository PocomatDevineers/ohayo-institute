import { Document } from 'mongoose';

export interface AdminDocument extends Document {
  email: string;
  password: string;
  name: string;
  role: 'super_admin' | 'admin';
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface AdminResponse {
  success: boolean;
  message?: string;
  data?: AdminDocument | AdminDocument[] | null;
  count?: number;
  errors?: Record<string, string>;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message?: string;
  data?: {
    admin: {
      id: string;
      email: string;
      name: string;
      role: string;
    };
  };
}

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
  type: 'access' | 'refresh';
}

export interface JwtTokens {
  accessToken: string;
  refreshToken: string;
}


export interface UpdateInput{
  id:string,
  email:string,
}

export interface UpdateProfileResponse{
  success:boolean,
  message:string,
  data?: {
    admin: {
      id: string;
      email: string;
      name: string;
      role: string;
    };
  };
}