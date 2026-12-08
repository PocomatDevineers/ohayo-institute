import { blogRepository } from './blog.repository.js';
import { BlogDocument, BlogResponse, CreateBlogInput, UpdateBlogInput, BlogQueryParams, PaginationMeta } from './blog.types.js';
import { deleteFromCloudinary, uploadToCloudinary, extractPublicIdFromUrl } from '../../utils/cloudinary.js';
import { ApiError } from '../../middleware/error.middleware.js';

class BlogService {
  async getAllBlogs(params: BlogQueryParams = {}): Promise<{ blogs: BlogDocument[]; pagination: PaginationMeta }> {
    return blogRepository.findAllBlogs(params);
  }

  async getBlogById(id: string): Promise<BlogDocument | null> {
    return blogRepository.findById(id);
  }

  async createBlog(data: CreateBlogInput): Promise<BlogDocument> {
    // Validate required fields
    if (!data.title) {
      throw ApiError.badRequest('Blog title is required');
    }

    // If image is a base64 data URL, upload to Cloudinary
    // If image is already a Cloudinary URL (from /api/upload), keep it as-is with publicId
    let image = data.image || '';
    let publicId = data.publicId;

    if (image && image.startsWith('data:')) {
      try {
        const result = await uploadToCloudinary(Buffer.from(image.split(',')[1], 'base64'), 'blogs');
        image = result.url;
        publicId = result.publicId;
      } catch (error) {
        throw ApiError.internal('Failed to upload blog image');
      }
    }

    return blogRepository.create({
      ...data,
      image,
      publicId,
    });
  }

  async updateBlog(id: string, data: UpdateBlogInput): Promise<BlogDocument | null> {
    const existing = await blogRepository.findById(id);
    if (!existing) {
      throw ApiError.notFound('Blog post not found');
    }

    // Handle image update
    let image = data.image;
    let publicId = data.publicId;

    if (image && image.startsWith('data:')) {
      // Delete old image from Cloudinary if exists
      if (existing.publicId) {
        try {
          await deleteFromCloudinary(existing.publicId);
        } catch (error) {
          console.error('Failed to delete old blog image from Cloudinary:', error);
        }
      } else if (existing.image) {
        const oldPublicId = extractPublicIdFromUrl(existing.image);
        if (oldPublicId) {
          try { await deleteFromCloudinary(oldPublicId); } catch {}
        }
      }

      // Upload new image
      try {
        const result = await uploadToCloudinary(Buffer.from(image.split(',')[1], 'base64'), 'blogs');
        image = result.url;
        publicId = result.publicId;
      } catch (error) {
        throw ApiError.internal('Failed to upload new blog image');
      }
    } else if (image === '' && (existing.publicId || existing.image)) {
      // Explicitly removing image - delete from Cloudinary
      if (existing.publicId) {
        try { await deleteFromCloudinary(existing.publicId); } catch {}
      } else if (existing.image) {
        const oldPublicId = extractPublicIdFromUrl(existing.image);
        if (oldPublicId) { try { await deleteFromCloudinary(oldPublicId); } catch {} }
      }
      publicId = undefined;
    } else if (
      (data.image && data.image !== existing.image) ||
      (data.publicId && data.publicId !== existing.publicId)
    ) {
      // Image URL or publicId changed (e.g., uploaded via /api/upload)
      if (existing.publicId && existing.publicId !== data.publicId) {
        try { await deleteFromCloudinary(existing.publicId); } catch {}
      } else if (existing.image && existing.image !== data.image) {
        const oldPublicId = extractPublicIdFromUrl(existing.image);
        if (oldPublicId) { try { await deleteFromCloudinary(oldPublicId); } catch {} }
      }
    }

    return blogRepository.updateById(id, {
      ...data,
      image: image ?? existing.image,
      publicId: publicId ?? existing.publicId,
    });
  }

  async deleteBlog(id: string): Promise<boolean> {
    const existing = await blogRepository.findById(id);
    if (!existing) {
      throw ApiError.notFound('Blog post not found');
    }

    // Delete from Cloudinary if publicId or image exists
    if (existing.publicId) {
      try {
        await deleteFromCloudinary(existing.publicId);
      } catch (error) {
        console.error('Failed to delete blog image from Cloudinary:', error);
      }
    } else if (existing.image) {
      const publicId = extractPublicIdFromUrl(existing.image);
      if (publicId) {
        try {
          await deleteFromCloudinary(publicId);
        } catch (error) {
          console.error('Failed to delete blog image from Cloudinary:', error);
        }
      }
    }

    const result = await blogRepository.deleteById(id);
    return !!result;
  }
}

export const blogService = new BlogService();
