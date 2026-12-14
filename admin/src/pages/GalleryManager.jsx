
import React, {
  useMemo,
  useCallback,
  useState,
  useEffect,
} from 'react';

import { galleryApi } from '../api/apiClient';
import { useToast } from '../context/ToastContext';
import { useManager } from '../hooks/useManager';
import { useImageUpload } from '../hooks/useImageUpload';
import { SearchInput } from '../components/ui/SearchInput';
import { FilterChips } from '../components/ui/FilterChips';
import { Pagination } from '../components/ui/Pagination';
import {
  ModalForm,
  ConfirmationModal,
} from '../components/modals/ModalForm';
import { FormField } from '../components/forms/FormField';
import { ImageUpload } from '../components/forms/ImageUpload';

const GALLERY_CATEGORIES = [
  { value: 'General', label: 'General' },
  { value: 'Events', label: 'Events' },
  { value: 'Classes', label: 'Classes' },
  { value: 'Campus', label: 'Campus' },
  { value: 'Students', label: 'Students' },
];

const INITIAL_FORM_DATA = {
  title: '',
  category: 'General',
  imageUrl: '',
  featured: false,
  order: 0,
  caption: '',
};

// Different image heights for a balanced masonry-style grid.
// Each class is explicitly listed so Tailwind can detect it.
const IMAGE_SPANS = [
  'row-span-[16]',
  'row-span-[14]',
  'row-span-[18]',
  'row-span-[14]',
  'row-span-[15]',
  'row-span-[17]',
  'row-span-[14]',
  'row-span-[16]',
  'row-span-[18]',
  'row-span-[15]',
];

function GalleryIcon({ name, size = 22 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  const paths = {
    close: <path d="m18 6-12 12M6 6l12 12" />,
    left: <path d="m15 18-6-6 6-6" />,
    right: <path d="m9 18 6-6-6-6" />,
    edit: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
      </>
    ),
    delete: (
      <>
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="m19 6-1 14H6L5 6" />
        <path d="M10 11v5M14 11v5" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

export default function GalleryManager() {
  const { showToast } = useToast();

  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [previewIndex, setPreviewIndex] = useState(null);

  const {
    uploading: imageUploading,
    handleFileUpload,
    clearImage: clearImageUpload,
  } = useImageUpload('gallery');

  const {
    items: galleryItems,
    pagination,
    isLoading,
    searchQuery,
    activeFilter,
    pageSize,
    isModalOpen,
    editingItem,
    formData,
    createMutation,
    updateMutation,
    deleteMutation,
    handleSearch,
    handleFilterChange,
    handlePageChange,
    handlePageSizeChange,
    openModal,
    closeModal,
    handleInputChange,
    handleDelete,
    setUploading,
    setFormData,
  } = useManager({
    api: galleryApi,
    queryKey: 'gallery',
    initialFormData: INITIAL_FORM_DATA,
    filterFields: [{ key: 'category', value: 'All' }],
    onDelete: (id, mutate, items) => {
      const item = items.find((i) => i._id === id);

      if (item) {
        setDeleteConfirm({ id, mutate, item });
      }
    },
  });

  const filterOptions = useMemo(
    () => ['All', ...GALLERY_CATEGORIES.map((c) => c.value)],
    []
  );

  // Fullscreen image preview
  const closePreview = useCallback(() => {
    setPreviewIndex(null);
  }, []);

  const showPreviousImage = useCallback(() => {
    setPreviewIndex((current) => {
      if (current === null || !galleryItems?.length) return current;

      return current === 0
        ? galleryItems.length - 1
        : current - 1;
    });
  }, [galleryItems]);

  const showNextImage = useCallback(() => {
    setPreviewIndex((current) => {
      if (current === null || !galleryItems?.length) return current;

      return current === galleryItems.length - 1
        ? 0
        : current + 1;
    });
  }, [galleryItems]);

  // Keyboard navigation
  useEffect(() => {
    if (previewIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closePreview();
      if (event.key === 'ArrowLeft') showPreviousImage();
      if (event.key === 'ArrowRight') showNextImage();
    };

    const previousOverflow = document.body.style.overflow;

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [
    previewIndex,
    closePreview,
    showPreviousImage,
    showNextImage,
  ]);

  // Image upload
  const handleGalleryImageUpload = useCallback(
    async (file, currentUrl) => {
      setUploading(true);

      try {
        const result = await handleFileUpload(file, currentUrl);

        if (result) {
          setFormData((prev) => ({
            ...prev,
            imageUrl: result.url,
            publicId: result.publicId,
          }));

          showToast('Image uploaded successfully!');
        }

        return result;
      } catch (err) {
        showToast(err.message || 'Image upload failed', 'error');
        return null;
      } finally {
        setUploading(false);
      }
    },
    [handleFileUpload, setFormData, setUploading, showToast]
  );

 

const handleFormSubmit = useCallback(
  (e) => {
    e.preventDefault();

    const submitData = { ...formData };

    if (!submitData.publicId) {
      delete submitData.publicId;
    }

    const handleSuccess = () => {
      closeModal();
      showToast(
        editingItem
          ? 'Gallery photo updated successfully!'
          : 'Gallery photo added successfully!'
      );
    };

    const handleError = (err) => {
      showToast(
        err.message || 'Failed to save gallery photo',
        'error'
      );
    };

    if (editingItem) {
      updateMutation.mutate(
        {
          id: editingItem._id,
          itemData: submitData,
        },
        {
          onSuccess: handleSuccess,
          onError: handleError,
        }
      );
    } else {
      createMutation.mutate(submitData, {
        onSuccess: handleSuccess,
        onError: handleError,
      });
    }
  },
  [
    formData,
    editingItem,
    updateMutation,
    createMutation,
    closeModal,
    showToast,
  ]
);






  // Clear image
  const handleClearImage = useCallback(() => {
    clearImageUpload();

    setFormData((prev) => ({
      ...prev,
      imageUrl: '',
      publicId: '',
    }));
  }, [clearImageUpload, setFormData]);

  // Confirm delete
  const handleConfirmDelete = useCallback(() => {
    if (!deleteConfirm || deleteMutation.isPending) return;

    deleteConfirm.mutate(deleteConfirm.id, {
      onSuccess: () => {
        setDeleteConfirm(null);
      },
      onError: (err) => {
        showToast(err.message || 'Failed to delete gallery photo', 'error');
      },
    });
  }, [deleteConfirm, deleteMutation, showToast]);

  const modalTitle = editingItem
    ? 'Edit Gallery Photo'
    : 'Add New Photo';

  return (
    <div className="flex flex-col gap-12">

      {/* Header and filters */}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search photos..."
            minWidth="250px"
          />

          <FilterChips
            options={filterOptions}
            active={activeFilter}
            onChange={handleFilterChange}
            variant="outline"
          />
        </div>

        <button
          type="button"
          className="btn-add"
          onClick={() => openModal()}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add New Photo
        </button>
      </div>

      {/* Gallery area - padding creates visible space below filters */}
      <div className="w-full mt-12 pt-4">

        {isLoading ? (
          <div className="grid grid-cols-1 auto-rows-[8px] gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className={`overflow-hidden rounded-xl bg-gray-100 animate-pulse ${
                  IMAGE_SPANS[index % IMAGE_SPANS.length]
                }`}
              />
            ))}
          </div>
        ) : galleryItems.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-20 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <GalleryIcon name="delete" size={25} />
            </div>

            <p className="text-sm text-gray-500">
              No photos found in this category.
            </p>
          </div>
        ) : (
          <>
            {/* Responsive masonry-style grid */}
            <div className="grid grid-cols-1 auto-rows-[8px] gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {galleryItems.map((item, index) => (
                <div
                  key={item._id}
                  className={`group relative min-h-0 overflow-hidden rounded-xl bg-gray-100 ${
                    IMAGE_SPANS[index % IMAGE_SPANS.length]
                  }`}
                >
                  {/* Image */}
                  <button
                    type="button"
                    onClick={() => setPreviewIndex(index)}
                    className="absolute inset-0 z-0 block h-full w-full cursor-zoom-in"
                    aria-label={`Preview gallery image ${index + 1}`}
                  >
                    <img
                      src={item.imageUrl || '/placeholder.jpg'}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>

                  {/* Hover action buttons */}
                  <div className="pointer-events-none absolute inset-0 z-10 flex items-end justify-end bg-gradient-to-t from-black/50 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                    <div className="pointer-events-auto flex items-center gap-2">

                      <button
                        type="button"
                        onClick={() => openModal(item)}
                        title="Edit photo"
                        aria-label="Edit photo"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg transition hover:bg-gray-100"
                      >
                        <GalleryIcon name="edit" size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        disabled={deleteMutation.isPending}
                        title="Delete photo"
                        aria-label="Delete photo"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-600 shadow-lg transition hover:bg-red-50 disabled:opacity-50"
                      >
                        <GalleryIcon name="delete" size={18} />
                      </button>

                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-6">
              <Pagination
                pagination={pagination}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                pageSize={pageSize}
              />
            </div>
          </>
        )}
      </div>

      {/* Fullscreen image preview */}
      {previewIndex !== null && galleryItems[previewIndex] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={closePreview}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
        >
          {/* Close */}
          <button
            type="button"
            onClick={closePreview}
            aria-label="Close preview"
            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <GalleryIcon name="close" size={24} />
          </button>

          {/* Previous */}
          {galleryItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPreviousImage();
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:left-6 sm:h-14 sm:w-14"
            >
              <GalleryIcon name="left" size={28} />
            </button>
          )}

          {/* Main image */}
          <div
            className="flex h-full w-full max-w-7xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={galleryItems[previewIndex]._id}
              src={
                galleryItems[previewIndex].imageUrl ||
                '/placeholder.jpg'
              }
              alt=""
              className="max-h-[85vh] max-w-full rounded-lg object-contain"
            />
          </div>

          {/* Next */}
          {galleryItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNextImage();
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:right-6 sm:h-14 sm:w-14"
            >
              <GalleryIcon name="right" size={28} />
            </button>
          )}

          {/* Image counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md">
            {previewIndex + 1} / {galleryItems.length}
          </div>
        </div>
      )}

      {/* Add / Edit modal */}
      <ModalForm
        isOpen={isModalOpen}
        onClose={closeModal}
        title={modalTitle}
        maxWidth="500px"
        onSubmit={handleFormSubmit}
        submitting={
          createMutation.isPending ||
          updateMutation.isPending ||
          imageUploading
        }
        submitText={editingItem ? 'Save Changes' : 'Add Photo'}
      >
        <div className="flex flex-col gap-4">

          <FormField
            label="Photo Title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="E.g. Classroom Activity"
            required
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              as="select"
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              {GALLERY_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </FormField>

            <FormField
              label="Display Order"
              name="order"
              type="number"
              value={formData.order}
              onChange={handleInputChange}
            />
          </div>

          <ImageUpload
            value={formData.imageUrl}
            onChange={() => {}}
            onUpload={handleGalleryImageUpload}
            uploading={imageUploading}
            label="Image Source"
            accept="image/*"
            previewSize={150}
            circular={false}
          />

          {formData.imageUrl && (
            <button
              type="button"
              className="btn-secondary"
              onClick={handleClearImage}
            >
              Remove Image
            </button>
          )}

          <FormField
            as="textarea"
            label="Caption / Description"
            name="caption"
            value={formData.caption}
            onChange={handleInputChange}
            placeholder="Short description of the photo..."
          />

          <FormField
            type="checkbox"
            label="Feature this photo on homepage"
            name="featured"
            checked={formData.featured}
            onChange={handleInputChange}
          />

        </div>
      </ModalForm>

      {/* Delete confirmation */}
      <ConfirmationModal
        isOpen={Boolean(deleteConfirm)}
        onClose={() => {
          if (!deleteMutation.isPending) {
            setDeleteConfirm(null);
          }
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Gallery Photo"
        message="Are you sure you want to delete the photo"
        itemName={deleteConfirm?.item?.title || ''}
        warning="This action cannot be undone. The photo will be permanently deleted."
        confirmText="Yes, Delete"
        cancelText="Cancel"
        confirming={deleteMutation.isPending}
        variant="danger"
      />

    </div>
  );
}
