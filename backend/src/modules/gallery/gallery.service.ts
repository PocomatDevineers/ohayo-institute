import { galleryRepository } from './gallery.repository.js';
import { GalleryDocument, GalleryResponse, CreateGalleryInput, UpdateGalleryInput, GalleryQueryParams, PaginationMeta } from './gallery.types.js';
import { ApiError } from '../../middleware/error.middleware.js';
import { deleteFromCloudinary, extractPublicIdFromUrl, updateCloudinaryImage, uploadToCloudinary } from '../../utils/cloudinary.js';

class GalleryService {
  async getAllGalleries(params: GalleryQueryParams = {}): Promise<GalleryResponse> {
    const { galleries, pagination } = await galleryRepository.findAllGalleries(params);
    return {
      success: true,
      count: galleries.length,
      data: galleries,
      pagination,
    };
  }

  async getGalleryById(id: string): Promise<GalleryResponse> {
    const gallery = await galleryRepository.findById(id);
    if (!gallery) {
      throw ApiError.notFound('Gallery item not found');
    }
    return { success: true, data: gallery as GalleryDocument };
  }

  async createGallery(data: CreateGalleryInput): Promise<GalleryResponse> {
    // If imageUrl is a base64 data URL, upload to Cloudinary
    // If imageUrl is already a Cloudinary URL (from /api/upload), keep it as-is with publicId
    let imageUrl = data.imageUrl;
    let publicId = data.publicId;

    if (imageUrl && imageUrl.startsWith('data:')) {
      try {
        const result = await uploadToCloudinary(Buffer.from(imageUrl.split(',')[1], 'base64'), 'gallery');
        imageUrl = result.url;
        publicId = result.publicId;
      } catch (error) {
        throw ApiError.internal('Failed to upload gallery image');
      }
    }

    const gallery = await galleryRepository.create({
      ...data,
      imageUrl,
      publicId,
    });
    return {
      success: true,
      message: 'Gallery item created successfully',
      data: gallery as GalleryDocument,
    };
  }

  async updateGallery(id: string, data: UpdateGalleryInput): Promise<GalleryResponse> {
    const existing = await galleryRepository.findById(id);
    if (!existing) {
      throw ApiError.notFound('Gallery item not found');
    }

    // If image URL changed or new publicId provided, clean up old Cloudinary image
    if (
      (data.imageUrl && data.imageUrl !== existing.imageUrl) ||
      (data.publicId && data.publicId !== existing.publicId)
    ) {
      if (existing.publicId && existing.publicId !== data.publicId) {
        try {
          await deleteFromCloudinary(existing.publicId);
        } catch (error) {
          console.error('Failed to delete old gallery image from Cloudinary:', error);
        }
      } else if (existing.imageUrl && existing.imageUrl !== data.imageUrl) {
        const oldPublicId = extractPublicIdFromUrl(existing.imageUrl);
        if (oldPublicId) {
          try {
            await deleteFromCloudinary(oldPublicId);
          } catch (error) {
            console.error('Failed to delete old gallery image from Cloudinary:', error);
          }
        }
      }
    }

    const gallery = await galleryRepository.updateById(id, data);
    return {
      success: true,
      message: 'Gallery item updated successfully',
      data: gallery as GalleryDocument,
    };
  }

  async deleteGallery(id: string): Promise<GalleryResponse> {
    const gallery = await galleryRepository.findById(id);
    if (!gallery) {
      throw ApiError.notFound('Gallery item not found');
    }

    // Delete image from Cloudinary if it exists
    if (gallery.publicId) {
      await deleteFromCloudinary(gallery.publicId);
    } else if (gallery.imageUrl) {
      const publicId = extractPublicIdFromUrl(gallery.imageUrl);
      if (publicId) {
        await deleteFromCloudinary(publicId);
      }
    }

    await galleryRepository.deleteById(id);

    return {
      success: true,
      message: 'Gallery item deleted successfully',
      data: [] as GalleryDocument[],
    };
  }

  async getCategories(): Promise<{ success: boolean; data: string[] }> {
    const categories = await galleryRepository.getCategories();
    return { success: true, data: categories };
  }
}

export const galleryService = new GalleryService();