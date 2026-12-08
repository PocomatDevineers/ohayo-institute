import { Request, Response } from 'express';
import { asyncHandler } from '../../shared/BaseController.js';
import { ApiError } from '../../middleware/error.middleware.js';
import { uploadToCloudinary, extractPublicIdFromUrl, deleteFromCloudinary, updateCloudinaryImage } from '../../utils/cloudinary.js';
import { requireAuth, requireRole } from '../../middleware/auth.middleware.js';

/**
 * @swagger
 * /api/upload:
 *   post:
 *     summary: Upload an image to Cloudinary (Admin only)
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Image file to upload
 *               folder:
 *                 type: string
 *                 description: Folder to organize uploads (blogs, gallery, testimonials, services)
 *                 enum: [blogs, gallery, testimonials, services]
 *                 default: ohayo-institute
 *     responses:
 *       200:
 *         description: Image uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     url:
 *                       type: string
 *                     publicId:
 *                       type: string
 *                     width:
 *                       type: number
 *                     height:
 *                       type: number
 *                     format:
 *                       type: string
 *                     bytes:
 *                       type: number
 *       400:
 *         description: No file uploaded or invalid file type
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Upload failed
 */

export const uploadImage = asyncHandler(async (req: Request, res: Response) => {
  // Check if file exists
  if (!req.file) {
    throw ApiError.badRequest('No image file provided');
  }

  // Validate file type
  const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowedMimeTypes.includes(req.file.mimetype)) {
    throw ApiError.badRequest('Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.');
  }

  // Validate file size (max 10MB)
  const maxSize = 10 * 1024 * 1024; // 10MB
  if (req.file.size > maxSize) {
    throw ApiError.badRequest('File size exceeds 10MB limit');
  }

  // Get folder from query or body
  const folder = req.body.folder || req.query.folder || 'ohayo-institute';
  const validFolders = ['blogs', 'gallery', 'testimonials', 'services', 'ohayo-institute'];
  const uploadFolder = validFolders.includes(folder as string) ? folder : 'ohayo-institute';

  try {
    // Upload to Cloudinary
    const result = await uploadToCloudinary(req.file.buffer, uploadFolder);

    res.json({
      success: true,
      message: 'Image uploaded successfully',
      url: result.url,
      publicId: result.publicId,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
    });
  } catch (error) {
    console.log(error);
    throw ApiError.internal(`Image upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
});

/**
 * @swagger
 * /api/upload:
 *   delete:
 *     summary: Delete an image from Cloudinary (Admin only)
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               url:
 *                 type: string
 *                 description: Cloudinary URL of the image to delete
 *               publicId:
 *                 type: string
 *                 description: Cloudinary public ID (alternative to URL)
 *     responses:
 *       200:
 *         description: Image deleted successfully
 *       400:
 *         description: URL or publicId required
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Delete failed
 */
export const deleteImage = asyncHandler(async (req: Request, res: Response) => {
  const { url, publicId } = req.body;

  let imagePublicId: string | null = publicId || null;

  // If URL provided, extract public ID
  if (!imagePublicId && url) {
    imagePublicId = extractPublicIdFromUrl(url);
  }

  if (!imagePublicId) {
    throw ApiError.badRequest('Either URL or publicId is required to delete the image');
  }

  try {
    const result = await deleteFromCloudinary(imagePublicId);

    if (result.result !== 'ok') {
      throw ApiError.notFound('Image not found in Cloudinary');
    }

    res.json({
      success: true,
      message: 'Image deleted successfully',
      publicId: imagePublicId,
    });
  } catch (error) {
    throw ApiError.internal(`Image delete failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
});

/**
 * @swagger
 * /api/upload:
 *   put:
 *     summary: Update an image in Cloudinary (Admin only)
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: New image file to upload
 *               url:
 *                 type: string
 *                 description: Current Cloudinary URL of the image to replace
 *               folder:
 *                 type: string
 *                 description: Folder to organize uploads (blogs, gallery, testimonials, services)
 *                 enum: [blogs, gallery, testimonials, services]
 *                 default: ohayo-institute
 *     responses:
 *       200:
 *         description: Image updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     url:
 *                       type: string
 *                     publicId:
 *                       type: string
 *                     width:
 *                       type: number
 *                     height:
 *                       type: number
 *                     format:
 *                       type: string
 *                     bytes:
 *                       type: number
 *       400:
 *         description: No file uploaded or URL required
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Update failed
 */
export const updateImage = asyncHandler(async (req: Request, res: Response) => {
  // Check if file exists
  if (!req.file) {
    throw ApiError.badRequest('No new image file provided');
  }

  // Validate file type
  const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowedMimeTypes.includes(req.file.mimetype)) {
    throw ApiError.badRequest('Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.');
  }

  // Validate file size (max 10MB)
  const maxSize = 10 * 1024 * 1024; // 10MB
  if (req.file.size > maxSize) {
    throw ApiError.badRequest('File size exceeds 10MB limit');
  }

  // Get the old URL to extract public ID for deletion
  const oldUrl = req.body.url;
  if (!oldUrl) {
    throw ApiError.badRequest('Current image URL is required for update');
  }

  // Get folder from query or body
  const folder = req.body.folder || req.query.folder || 'ohayo-institute';
  const validFolders = ['blogs', 'gallery', 'testimonials', 'services', 'ohayo-institute'];
  const uploadFolder = validFolders.includes(folder as string) ? folder : 'ohayo-institute';

  try {
    // Update image in Cloudinary (delete old, upload new)
    const result = await updateCloudinaryImage(oldUrl, req.file.buffer, uploadFolder);

    res.json({
      success: true,
      message: 'Image updated successfully',
      url: result.url,
      publicId: result.publicId,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
    });
  } catch (error) {
    throw ApiError.internal(`Image update failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
});