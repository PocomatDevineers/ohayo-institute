
import React, { useMemo, useCallback, useState } from 'react';

import { blogsApi } from '../api/apiClient';
import { useToast } from '../context/ToastContext';
import { useManager } from '../hooks/useManager';
import { useImageUpload } from '../hooks/useImageUpload';

import { SearchInput } from '../components/ui/SearchInput';
import { FilterChips } from '../components/ui/FilterChips';
import { Pagination } from '../components/ui/Pagination';
import { DataTable } from '../components/tables/DataTable';
import {
  ModalForm,
  ConfirmationModal,
} from '../components/modals/ModalForm';
import { FormField } from '../components/forms/FormField';
import { ImageUpload } from '../components/forms/ImageUpload';

const BLOG_TYPES = [
  { value: 'card', label: 'Card' },
  { value: 'featured', label: 'Featured' },
  { value: 'side', label: 'Side' },
];

const INITIAL_FORM_DATA = {
  title: '',
  type: 'card',
  imageUrl: '',
  image: '',
  date: new Date().toISOString().split('T')[0],
  description: '',
  content: '',
};

// Convert date values into YYYY-MM-DD for the date input.
const formatDateForInput = (value) => {
  if (!value) {
    return new Date().toISOString().split('T')[0];
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value).slice(0, 10);
  }

  return date.toISOString().split('T')[0];
};

// Normalize API data before putting it into the edit form.
const normalizeBlog = (item = {}) => {
  const imageUrl = item.imageUrl || item.image || '';

  return {
    ...INITIAL_FORM_DATA,
    ...item,
    title: item.title || '',
    type: item.type || 'card',
    imageUrl,
    image: imageUrl,
    date: formatDateForInput(
      item.date || item.publishDate || item.publishedAt
    ),
    description: item.description || item.excerpt || '',
    content:
      item.content ||
      item.body ||
      item.articleContent ||
      '',
  };
};

export default function BlogManager() {
  const { showToast } = useToast();

  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Image upload hook
  const {
    uploading: imageUploading,
    handleFileUpload,
    clearImage: clearImageUpload,
  } = useImageUpload('blogs');

  // Manager hook for CRUD operations
  const {
    items: blogs,
    pagination,
    isLoading,
    searchQuery,
    activeFilter,
    currentPage,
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
    setUploading,
    setFormData,
  } = useManager({
    api: blogsApi,
    queryKey: 'blogs',
    initialFormData: INITIAL_FORM_DATA,
    filterFields: [{ key: 'type', value: 'All' }],
    transformItem: (item) => normalizeBlog(item),
  });

  // Derive filter options from blog types
  const filterOptions = useMemo(
    () => ['All', ...BLOG_TYPES.map((t) => t.value)],
    []
  );

  // Open modal with normalized data.
  const handleOpenModal = useCallback(
    (item = null) => {
      if (item) {
        openModal(normalizeBlog(item));
      } else {
        openModal();
      }
    },
    [openModal]
  );

  // Delete handler is defined locally instead of relying on
  // handleDelete being returned by useManager.
  const handleDelete = useCallback(
    (id) => {
      const item = blogs.find((blog) => blog._id === id);

      if (item) {
        setDeleteConfirm({ id, item });
      }
    },
    [blogs]
  );

  // Column definitions for the blog table.
  const BLOG_COLUMNS = useMemo(
    () => [
      {
        key: 'image',
        header: 'Image',
        width: '80px',
        align: 'center',
        render: (item) => (
          <img
            src={
              item.imageUrl ||
              item.image ||
              'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=120&q=80'
            }
            alt={item.title}
            style={{
              width: '50px',
              height: '40px',
              objectFit: 'cover',
              borderRadius: '6px',
            }}
          />
        ),
      },
      {
        key: 'title',
        header: 'Title',
        minWidth: '200px',
        render: (item) => (
          <div
            style={{
              fontWeight: '600',
              color: '#0f172a',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '300px',
            }}
          >
            {item.title}
          </div>
        ),
      },
      {
        key: 'type',
        header: 'Type',
        width: '100px',
        align: 'center',
        render: (item) => (
          <span
            style={{
              background: '#f1f5f9',
              padding: '3px 10px',
              borderRadius: '999px',
              fontSize: '11px',
              fontWeight: '600',
              color: '#334155',
              textTransform: 'capitalize',
            }}
          >
            {item.type}
          </span>
        ),
      },
      {
        key: 'date',
        header: 'Date',
        width: '120px',
        align: 'center',
        noWrap: true,
      },
      {
        key: 'actions',
        header: 'Actions',
        width: '140px',
        align: 'center',
        render: (item) => (
          <div
            style={{
              display: 'flex',
              gap: '8px',
              justifyContent: 'center',
            }}
          >
            <button
              type="button"
              className="btn-card-action"
              onClick={() => handleOpenModal(item)}
              style={{
                padding: '6px 12px',
                fontSize: '12px',
              }}
            >
              Edit
            </button>

            <button
              type="button"
              className="btn-card-action danger"
              onClick={() => handleDelete(item._id)}
              style={{
                padding: '6px 12px',
                fontSize: '12px',
              }}
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    [handleOpenModal, handleDelete]
  );

  // Handle image upload for blog
  const handleBlogImageUpload = useCallback(
    async (file, currentUrl) => {
      setUploading(true);

      try {
        const result = await handleFileUpload(file, currentUrl);

        if (result) {
          setFormData((prev) => ({
            ...prev,
            imageUrl: result.url,
            image: result.url,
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

  // Handle form submit with image handling
  const handleFormSubmit = useCallback(
    (e) => {
      e.preventDefault();

      const submitData = {
        ...formData,
        image: formData.imageUrl || formData.image || '',
        imageUrl: formData.imageUrl || formData.image || '',
        date: formatDateForInput(formData.date),
      };

      if (!submitData.publicId) {
        delete submitData.publicId;
      }

      if (editingItem) {
        updateMutation.mutate({
          id: editingItem._id,
          itemData: submitData,
        });
      } else {
        createMutation.mutate(submitData);
      }
    },
    [formData, editingItem, createMutation, updateMutation]
  );

  // Handle date change
  const handleDateChange = useCallback(
    (e) => {
      handleInputChange(e);
    },
    [handleInputChange]
  );

  // Handle type change
  const handleTypeChange = useCallback(
    (e) => {
      handleInputChange(e);
    },
    [handleInputChange]
  );

  // Handle description change
  const handleDescriptionChange = useCallback(
    (e) => {
      handleInputChange(e);
    },
    [handleInputChange]
  );

  // Handle content change
  const handleContentChange = useCallback(
    (e) => {
      handleInputChange(e);
    },
    [handleInputChange]
  );

  // Handle clear image
  const handleClearImage = useCallback(() => {
    clearImageUpload();

    setFormData((prev) => ({
      ...prev,
      imageUrl: '',
      image: '',
      publicId: '',
    }));
  }, [clearImageUpload, setFormData]);

  // Handle delete confirmation
  const handleConfirmDelete = useCallback(() => {
    if (!deleteConfirm) return;

    deleteMutation.mutate(deleteConfirm.id, {
      onSuccess: () => {
        setDeleteConfirm(null);
        showToast('Blog article deleted successfully!');
      },
      onError: (err) => {
        showToast(
          err.message || 'Failed to delete blog article',
          'error'
        );
      },
    });
  }, [deleteConfirm, deleteMutation, showToast]);

  // Modal title
  const modalTitle = editingItem
    ? 'Edit Blog Article'
    : 'Add New Blog Article';

  return (
    <div>
      {/* Header with Search and Filters */}
      <div className="manager-header">
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <SearchInput
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search blog articles..."
            minWidth="280px"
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
          onClick={() => handleOpenModal()}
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
          Add New Article
        </button>
      </div>

      {/* Data Table */}
      <DataTable
        data={blogs}
        columns={BLOG_COLUMNS}
        rowKey={(item) => item._id}
        isLoading={isLoading}
        emptyMessage="No blog articles found."
      />

      {/* Pagination */}
      <Pagination
        pagination={pagination}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        pageSize={pageSize}
      />

      {/* Add/Edit Modal */}
      <ModalForm
        isOpen={isModalOpen}
        onClose={closeModal}
        title={modalTitle}
        maxWidth="700px"
        onSubmit={handleFormSubmit}
        submitting={
          createMutation.isPending ||
          updateMutation.isPending ||
          imageUploading
        }
        submitText={editingItem ? 'Save Changes' : 'Add Article'}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {/* Title */}
          <FormField
            label="Article Title"
            name="title"
            value={formData.title ?? ''}
            onChange={handleInputChange}
            placeholder="E.g. Study Abroad Tips in Japan"
            required
          />

          {/* Type and Date Row */}
          <div
            className="form-row"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}
          >
            <FormField
              as="select"
              label="Article Layout Type"
              name="type"
              value={formData.type ?? 'card'}
              onChange={handleTypeChange}
              required
            >
              {BLOG_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </FormField>

            <FormField
              label="Publish Date"
              name="date"
              type="date"
              value={formData.date ?? ''}
              onChange={handleDateChange}
              required
            />
          </div>

          {/* Image Upload */}
          <ImageUpload
            value={formData.imageUrl || formData.image || ''}
            onChange={() => {}}
            onUpload={handleBlogImageUpload}
            uploading={imageUploading}
            label="Article Image"
            accept="image/*"
            previewSize={180}
            circular={false}
          />

          {/* Description */}
          <FormField
            as="textarea"
            label="Short Description"
            name="description"
            value={formData.description ?? ''}
            onChange={handleDescriptionChange}
            placeholder="Brief summary for card previews..."
            helperText="This appears in blog cards and previews"
          />

          {/* Content */}
          <FormField
            as="textarea"
            label="Full Article Content"
            name="content"
            value={formData.content ?? ''}
            onChange={handleContentChange}
            placeholder="Write your full article content here..."
            helperText="Full article content for the blog detail page"
            style={{ minHeight: '200px' }}
          />
        </div>
      </ModalForm>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={Boolean(deleteConfirm)}
        onClose={() =>
          !deleteMutation.isPending && setDeleteConfirm(null)
        }
        onConfirm={handleConfirmDelete}
        title="Delete Blog Article"
        message="Are you sure you want to delete the blog article"
        itemName={deleteConfirm?.item ? deleteConfirm.item.title : ''}
        warning="This action cannot be undone. The article will be permanently deleted."
        confirmText="Yes, Delete"
        cancelText="Cancel"
        confirming={deleteMutation.isPending}
        variant="danger"
      />
    </div>
  );
}
