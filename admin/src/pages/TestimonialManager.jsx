
import React, { useCallback, useState } from 'react';
import { testimonialsApi } from '../api/apiClient';
import {
  generateInitials,
  formatRatingDisplay,
} from '../utils/helpers';
import { useToast } from '../context/ToastContext';
import { useManager } from '../hooks/useManager';
import { useImageUpload } from '../hooks/useImageUpload';
import { SearchInput } from '../components/ui/SearchInput';
import { Pagination } from '../components/ui/Pagination';
import {
  ModalForm,
  ConfirmationModal,
} from '../components/modals/ModalForm';
import { FormField } from '../components/forms/FormField';
import { ImageUpload } from '../components/forms/ImageUpload';

const TESTIMONIAL_ROLES = [
  { value: 'Student', label: 'Student' },
  { value: 'Parent', label: 'Parent' },
  { value: 'Alumni', label: 'Alumni' },
  { value: 'Partner', label: 'Partner' },
];

const INITIAL_FORM_DATA = {
  name: '',
  role: 'Student',
  quote: '',
  rating: 5,
  avatar: '',
  order: 1,
};

export default function TestimonialManager() {
  const { showToast } = useToast();
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const {
    uploading: imageUploading,
    handleFileUpload,
    clearImage: clearImageUpload,
  } = useImageUpload('testimonials');

  const {
    items: testimonials,
    pagination,
    isLoading,
    searchQuery,
    pageSize,
    isModalOpen,
    editingItem,
    formData,
    createMutation,
    updateMutation,
    deleteMutation,
    handleSearch,
    handlePageChange,
    handlePageSizeChange,
    openModal,
    closeModal,
    handleInputChange,
    handleDelete,
    setUploading,
    setFormData,
  } = useManager({
    api: testimonialsApi,
    queryKey: 'testimonials',
    initialFormData: INITIAL_FORM_DATA,
    filterFields: [],
    onDelete: (id, mutate, items) => {
      const item = items.find((i) => i._id === id);

      if (item) {
        setDeleteConfirm({ id, mutate, item });
      }
    },
  });

  const handleAvatarUpload = useCallback(
    async (file, currentUrl) => {
      setUploading(true);

      try {
        const result = await handleFileUpload(file, currentUrl);

        if (result) {
          setFormData((prev) => ({
            ...prev,
            avatar: result.url,
            publicId: result.publicId,
          }));

          showToast('Avatar uploaded successfully!');
        }

        return result;
      } catch (err) {
        showToast(err.message || 'Avatar upload failed', 'error');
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
          ? 'Student feedback updated successfully!'
          : 'Student feedback added successfully!'
      );
    };

    const handleError = (err) => {
      showToast(
        err.message || 'Failed to save student feedback',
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







  const handleClearAvatar = useCallback(() => {
    clearImageUpload();

    setFormData((prev) => ({
      ...prev,
      avatar: '',
      publicId: '',
    }));
  }, [clearImageUpload, setFormData]);

  const handleConfirmDelete = useCallback(() => {
    if (!deleteConfirm || deleteMutation.isPending) return;

    deleteConfirm.mutate(deleteConfirm.id, {
      onSuccess: () => {
        setDeleteConfirm(null);
      },
      onError: (err) => {
        showToast(err.message || 'Failed to delete student feedback', 'error');
      },
    });
  }, [deleteConfirm, deleteMutation, showToast]);

  const modalTitle = editingItem
    ? 'Edit Student Feedback'
    : 'Add New Student Feedback';

  return (
    <div>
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
            placeholder="Search student feedback..."
            minWidth="250px"
          />
        </div>

        <button
          type="button"
          className="btn-add"
          onClick={() => openModal()}
          style={{ background: '#8b5cf6' }}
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
          Add Feedback
        </button>
      </div>

      {isLoading ? (
        <div
          style={{
            textAlign: 'center',
            padding: '60px',
            color: '#64748b',
          }}
        >
          Loading student feedback...
        </div>
      ) : testimonials.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '80px',
            background: 'white',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
          }}
        >
          <p style={{ color: '#64748b', fontSize: '15px' }}>
            No student feedback found.
          </p>
        </div>
      ) : (
        <>
          <div className="testimonials-admin-grid">
            {testimonials.map((item) => {
              const { filled } = formatRatingDisplay(item.rating);
              const initials = generateInitials(item.name);

              return (
                <div
                  key={item._id}
                  className="testimonial-admin-card"
                >
                  <div className="testimonial-admin-top">
                    <div className="testimonial-admin-student">
                      {item.avatar ? (
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="testimonial-avatar"
                        />
                      ) : (
                        <div className="testimonial-avatar-initials">
                          {initials || 'ST'}
                        </div>
                      )}

                      <div>
                        <h4 className="testimonial-admin-name">
                          {item.name}
                        </h4>

                        <p
                          style={{
                            fontSize: '12px',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {item.role || 'Student'}
                        </p>
                      </div>
                    </div>

                    <span className="testimonial-order-pill">
                      #{item.order || 1}
                    </span>
                  </div>

                  <div className="rating-stars">
                    {'★'.repeat(filled)}
                    {'☆'.repeat(5 - filled)}
                  </div>

                  <p className="testimonial-admin-quote">
                    "{item.quote}"
                  </p>

                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-card-action"
                      onClick={() => openModal(item)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="btn-card-action danger"
                      onClick={() => handleDelete(item._id)}
                      disabled={deleteMutation.isPending}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <Pagination
            pagination={pagination}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            pageSize={pageSize}
          />
        </>
      )}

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
        submitText={editingItem ? 'Save Changes' : 'Add Feedback'}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <FormField
            label="Student Name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="E.g. Yuki Tanaka"
            required
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}
          >
            <FormField
              as="select"
              label="Role / Program"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              required
            >
              {TESTIMONIAL_ROLES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </FormField>

            <FormField
              as="select"
              label="Rating (1-5)"
              name="rating"
              value={formData.rating}
              onChange={handleInputChange}
              required
            >
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </FormField>
          </div>

          <ImageUpload
            value={formData.avatar}
            onChange={() => {}}
            onUpload={handleAvatarUpload}
            uploading={imageUploading}
            label="Student Avatar Photo"
            accept="image/*"
            previewSize={100}
            circular={true}
          />

          {formData.avatar && (
            <button
              type="button"
              className="btn-secondary"
              onClick={handleClearAvatar}
            >
              Remove Avatar
            </button>
          )}

          <FormField
            as="textarea"
            label="Feedback Quote"
            name="quote"
            value={formData.quote}
            onChange={handleInputChange}
            placeholder="What the student says about Ohayo Institute..."
            required
          />

          <FormField
            label="Display Order"
            name="order"
            type="number"
            value={formData.order}
            onChange={handleInputChange}
          />
        </div>
      </ModalForm>

      <ConfirmationModal
        isOpen={Boolean(deleteConfirm)}
        onClose={() => {
          if (!deleteMutation.isPending) {
            setDeleteConfirm(null);
          }
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Student Feedback"
        message="Are you sure you want to delete the feedback from"
        itemName={deleteConfirm?.item?.name || ''}
        warning="This action cannot be undone. The feedback will be permanently deleted."
        confirmText="Yes, Delete"
        cancelText="Cancel"
        confirming={deleteMutation.isPending}
        variant="danger"
      />
    </div>
  );
}
