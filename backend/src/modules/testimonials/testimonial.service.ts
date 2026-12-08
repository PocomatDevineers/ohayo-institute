import { testimonialRepository } from './testimonial.repository.js';
import { TestimonialDocument, CreateTestimonialInput, UpdateTestimonialInput, TestimonialQueryParams } from './testimonial.types.js';
import { deleteFromCloudinary, uploadToCloudinary, extractPublicIdFromUrl } from '../../utils/cloudinary.js';
import { ApiError } from '../../middleware/error.middleware.js';

class TestimonialService {
  async getAllTestimonials(params: TestimonialQueryParams = {}) {
    return testimonialRepository.findAllTestimonials(params);
  }

  async getTestimonialById(id: string): Promise<TestimonialDocument | null> {
    return testimonialRepository.findById(id);
  }

  async createTestimonial(data: CreateTestimonialInput): Promise<TestimonialDocument> {
    // Validate required fields
    if (!data.name || !data.quote) {
      throw ApiError.badRequest('Name and quote are required');
    }

    // Validate rating
    if (data.rating && (data.rating < 1 || data.rating > 5)) {
      throw ApiError.badRequest('Rating must be between 1 and 5');
    }

    // If avatar is a base64 data URL, upload to Cloudinary
    // If avatar is already a Cloudinary URL (from /api/upload), keep it as-is with publicId
    let avatar = data.avatar || '';
    let publicId = data.publicId;

    if (avatar && avatar.startsWith('data:')) {
      try {
        const result = await uploadToCloudinary(Buffer.from(avatar.split(',')[1], 'base64'), 'testimonials');
        avatar = result.url;
        publicId = result.publicId;
      } catch (error) {
        throw ApiError.internal('Failed to upload avatar image');
      }
    }

    return testimonialRepository.create({
      ...data,
      avatar,
      publicId,
    });
  }

  async updateTestimonial(id: string, data: UpdateTestimonialInput): Promise<TestimonialDocument | null> {
    const existing = await testimonialRepository.findById(id);
    if (!existing) {
      throw ApiError.notFound('Testimonial not found');
    }

    // Validate rating if provided
    if (data.rating && (data.rating < 1 || data.rating > 5)) {
      throw ApiError.badRequest('Rating must be between 1 and 5');
    }

    // Handle avatar update
    let avatar = data.avatar;
    let publicId = data.publicId;

    if (avatar && avatar.startsWith('data:')) {
      // Delete old image from Cloudinary if exists
      if (existing.publicId) {
        try {
          await deleteFromCloudinary(existing.publicId);
        } catch (error) {
          console.error('Failed to delete old avatar from Cloudinary:', error);
        }
      } else if (existing.avatar) {
        const oldPublicId = extractPublicIdFromUrl(existing.avatar);
        if (oldPublicId) { try { await deleteFromCloudinary(oldPublicId); } catch {} }
      }

      // Upload new image
      try {
        const result = await uploadToCloudinary(Buffer.from(avatar.split(',')[1], 'base64'), 'testimonials');
        avatar = result.url;
        publicId = result.publicId;
      } catch (error) {
        throw ApiError.internal('Failed to upload new avatar image');
      }
    } else if (avatar === '' && (existing.publicId || existing.avatar)) {
      // Explicitly removing avatar - delete from Cloudinary
      if (existing.publicId) {
        try { await deleteFromCloudinary(existing.publicId); } catch {}
      } else if (existing.avatar) {
        const oldPublicId = extractPublicIdFromUrl(existing.avatar);
        if (oldPublicId) { try { await deleteFromCloudinary(oldPublicId); } catch {} }
      }
      publicId = undefined;
    } else if (
      (data.avatar && data.avatar !== existing.avatar) ||
      (data.publicId && data.publicId !== existing.publicId)
    ) {
      // Image URL or publicId changed (e.g., uploaded via /api/upload)
      if (existing.publicId && existing.publicId !== data.publicId) {
        try { await deleteFromCloudinary(existing.publicId); } catch {}
      } else if (existing.avatar && existing.avatar !== data.avatar) {
        const oldPublicId = extractPublicIdFromUrl(existing.avatar);
        if (oldPublicId) { try { await deleteFromCloudinary(oldPublicId); } catch {} }
      }
    }

    return testimonialRepository.updateById(id, {
      ...data,
      avatar: avatar ?? existing.avatar,
      publicId: publicId ?? existing.publicId,
    });
  }

  async deleteTestimonial(id: string): Promise<boolean> {
    const existing = await testimonialRepository.findById(id);
    if (!existing) {
      throw ApiError.notFound('Testimonial not found');
    }

    // Delete from Cloudinary if publicId exists
    if (existing.publicId) {
      try {
        await deleteFromCloudinary(existing.publicId);
      } catch (error) {
        console.error('Failed to delete testimonial avatar from Cloudinary:', error);
      }
    } else if (existing.avatar) {
      const publicId = extractPublicIdFromUrl(existing.avatar);
      if (publicId) {
        try {
          await deleteFromCloudinary(publicId);
        } catch (error) {
          console.error('Failed to delete testimonial avatar from Cloudinary:', error);
        }
      }
    }

    const result = await testimonialRepository.deleteById(id);
    return !!result;
  }
}

export const testimonialService = new TestimonialService();