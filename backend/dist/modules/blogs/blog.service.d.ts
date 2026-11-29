import { BlogResponse, CreateBlogInput, UpdateBlogInput } from './blog.types.js';
declare class BlogService {
    getAllBlogs(type?: string): Promise<BlogResponse>;
    getBlogById(id: string): Promise<BlogResponse>;
    createBlog(data: CreateBlogInput): Promise<BlogResponse>;
    updateBlog(id: string, data: UpdateBlogInput): Promise<BlogResponse>;
    deleteBlog(id: string): Promise<BlogResponse>;
}
export declare const blogService: BlogService;
export {};
//# sourceMappingURL=blog.service.d.ts.map