export interface BlogDocument {
    _id: string;
    type: 'featured' | 'side' | 'card';
    title: string;
    body: string;
    date: string;
    image: string;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface BlogResponse {
    success: boolean;
    count?: number;
    data: BlogDocument | BlogDocument[];
    message?: string;
}
export interface CreateBlogInput {
    type: 'featured' | 'side' | 'card';
    title: string;
    body: string;
    date: string;
    image: string;
    order: number;
}
export interface UpdateBlogInput {
    type?: 'featured' | 'side' | 'card';
    title?: string;
    body?: string;
    date?: string;
    image?: string;
    order?: number;
}
//# sourceMappingURL=blog.types.d.ts.map