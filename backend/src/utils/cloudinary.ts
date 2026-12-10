import { v2 as cloudinary } from 'cloudinary';
import { Writable } from 'node:stream';
// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
}

export interface CloudinaryDeleteResult {
  result: string;
}

interface CloudinaryUploadCallbackResult {
  secure_url: string;
  public_id: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
}

interface CloudinaryDestroyResult {
  result: string;
}

/**
 * Upload an image to Cloudinary
 * @param fileBuffer - The file buffer from multer
 * @param folder - The folder to organize images (e.g., 'blogs', 'gallery', 'testimonials', 'services')
 * @param publicId - Optional custom public ID
 * @returns Cloudinary upload result with URL and metadata
 */
export async function uploadToCloudinary(
  fileBuffer: Buffer,
  folder: string = 'ohayo-institute',
  publicId?: string
): Promise<CloudinaryUploadResult> {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: publicId,
        resource_type: 'image',
        transformation: [
          { quality: 'auto:good' },
          { fetch_format: 'auto' },
        ],
      },
      (error: Error | undefined, result: CloudinaryUploadCallbackResult | undefined) => {
        if (error) {
          reject(new Error(`Cloudinary upload failed: ${error.message}`));
        } else if (result) {
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            width: result.width,
            height: result.height,
            format: result.format,
            bytes: result.bytes,
          });
        } else {
          reject(new Error('Cloudinary upload returned no result'));
        }
      }
    );

    (uploadStream as unknown as Writable).end(fileBuffer);
  });
}

/**
 * Delete an image from Cloudinary by public ID
 * @param publicId - The Cloudinary public ID of the image to delete
 * @returns Cloudinary delete result
 */
export async function deleteFromCloudinary(publicId: string): Promise<CloudinaryDeleteResult> {
  try {
    const result = await cloudinary.uploader.destroy(publicId, { resource_type: 'image' }) as CloudinaryDestroyResult;
    return { result: result.result };
  } catch (error) {
    throw new Error(`Cloudinary delete failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Extract public ID from Cloudinary URL
 * @param url - The Cloudinary secure URL
 * @returns The public ID or null if not a valid Cloudinary URL
 */
export function extractPublicIdFromUrl(url: string): string | null {
  try {
    const regex = /\/v\d+\/([^\/]+)\.[^\/]+$/;
    const match = url.match(regex);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

/**
 * Update an image in Cloudinary (delete old, upload new)
 * @param oldUrl - The old Cloudinary URL
 * @param newFileBuffer - The new file buffer
 * @param folder - The folder to organize images
 * @returns New Cloudinary upload result
 */
export async function updateCloudinaryImage(
  oldUrl: string,
  newFileBuffer: Buffer,
  folder: string = 'ohayo-institute'
): Promise<CloudinaryUploadResult> {
  // Extract public ID from old URL and delete
  const oldPublicId = extractPublicIdFromUrl(oldUrl);
  if (oldPublicId) {
    await deleteFromCloudinary(oldPublicId);
  }

  // Upload new image
  return uploadToCloudinary(newFileBuffer, folder);
}

export { cloudinary };