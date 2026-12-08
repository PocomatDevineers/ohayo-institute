import React, { memo, useCallback } from 'react';

/**
 * Reusable image upload component with preview
 * @param {Object} props
 * @param {string} props.value - Current image URL
 * @param {Function} props.onChange - Change handler receiving { url, publicId }
 * @param {Function} props.onUpload - Upload handler (file, currentUrl) => Promise<{url, publicId}>
 * @param {boolean} props.uploading - Loading state
 * @param {string} props.label - Label text
 * @param {string} props.accept - Accept attribute for file input
 * @param {boolean} props.circular - Whether to show circular preview
 * @param {number} props.previewSize - Preview size in pixels
 */
export const ImageUpload = memo(function ImageUpload({
  value,
  onChange,
  onUpload,
  uploading = false,
  label = 'Image',
  accept = 'image/*',
  circular = false,
  previewSize = 150,
  required = false,
}) {
  const fileInputRef = React.useRef(null);

  const handleFileSelect = useCallback(async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }



    try {
      const result = await onUpload(file, value || '');
      if (result) {
        onChange(result);
      }
    } catch (err) {
      console.error('Upload error:', err);
    } finally {
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }, [onUpload, value, onChange]);

  const handleRemove = useCallback(() => {
    onChange({ url: '', publicId: '' });
  }, [onChange]);

  const hasImage = Boolean(value);

  const handleButtonClick = useCallback((e) => {
    e.preventDefault();
    if (fileInputRef.current && !uploading) {
      fileInputRef.current.click();
    }
  }, [uploading]);

  return (
    <div className="form-group">
      <label className="form-label">
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          ref={fileInputRef}
          type="file"
          className="form-input"
          accept={accept}
          onChange={handleFileSelect}
          disabled={uploading}
          style={{ display: 'none' }}
        />

        <button
          type="button"
          className="btn-secondary"
          style={{ width: 'fit-content', padding: '10px 20px', cursor: uploading ? 'not-allowed' : 'pointer' }}
          disabled={uploading}
          onClick={handleButtonClick}
        >
          {uploading ? 'Uploading...' : hasImage ? 'Replace Image' : 'Upload Image'}
        </button>

        {uploading && (
          <p style={{ fontSize: '12px', color: '#2563eb', margin: 0 }}>
            Uploading image...
          </p>
        )}

        {hasImage && (
          <div className="image-preview-box" style={{
            height: `${previewSize}px`,
            width: `${previewSize}px`,
            borderRadius: circular ? '50%' : '8px',
            margin: '8px auto 0',
            border: '2px solid #e2e8f0',
            overflow: 'hidden',
            position: 'relative',
            background: '#f8fafc'
          }}>
            <img
              src={value}
              alt="Preview"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: circular ? '50%' : '8px'
              }}
            />
            <button
              type="button"
              onClick={handleRemove}
              style={{
                position: 'absolute',
                top: '4px',
                right: '4px',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.6)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                lineHeight: 1,
                padding: 0
              }}
              aria-label="Remove image"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

ImageUpload.displayName = 'ImageUpload';