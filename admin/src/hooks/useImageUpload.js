import { useState, useCallback } from 'react';
import { uploadApi } from '../api/apiClient';
import { useToast } from '../context/ToastContext';

/**
 * Hook for handling image uploads with Cloudinary
 * @param {string} folder - Cloudinary folder name
 * @returns {Object} Upload state and handlers
 */
export function useImageUpload(folder = 'ohayo-institute') {
  const { showToast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  const uploadImage = useCallback(async (file) => {
    if (!file) return null;

    try {
      setUploading(true);
      const res = await uploadApi.uploadImage(file, folder);
      const { url, publicId } = res.data;
      setPreviewUrl(url);
      showToast('Image uploaded successfully!');
      return { url, publicId };
    } catch (err) {
      showToast(err.message || 'Image upload failed', 'error');
      return null;
    } finally {
      setUploading(false);
    }
  }, [folder, showToast]);

  const updateImage = useCallback(async (file, oldUrl) => {
    if (!file) return null;

    try {
      setUploading(true);
      const res = await uploadApi.updateImage(file, oldUrl, folder);
      const { url, publicId } = res.data;
      setPreviewUrl(url);
      showToast('Image updated successfully!');
      return { url, publicId };
    } catch (err) {
      showToast(err.message || 'Image update failed', 'error');
      return null;
    } finally {
      setUploading(false);
    }
  }, [folder, showToast]);

  const handleFileUpload = useCallback(async (file, currentUrl) => {
    if (!file) return null;

    // Use update if there's an existing URL, otherwise create
    return currentUrl
      ? await updateImage(file, currentUrl)
      : await uploadImage(file);
  }, [uploadImage, updateImage]);

  const clearImage = useCallback(() => {
    setPreviewUrl(null);
  }, []);

  return {
    uploading,
    previewUrl,
    uploadImage,
    updateImage,
    handleFileUpload,
    clearImage,
  };
}