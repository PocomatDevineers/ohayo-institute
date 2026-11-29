import { BlogDocument, CreateBlogInput, UpdateBlogInput } from './blog.types.js';
declare class BlogRepository {
    findAll(filter?: Record<string, unknown>): Promise<BlogDocument[]>;
    findById(id: string): Promise<BlogDocument | null>;
    create(data: CreateBlogInput): Promise<BlogDocument>;
    updateById(id: string, data: UpdateBlogInput): Promise<BlogDocument | null>;
    deleteById(id: string): Promise<BlogDocument | null>;
}
export declare const blogRepository: BlogRepository;
export {};
//# sourceMappingURL=blog.repository.d.ts.map