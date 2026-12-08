
import React, {
  useMemo,
  useState,
  useCallback,
  useEffect,
} from 'react';
import { createPortal } from 'react-dom';

import { contactApi } from '../api/apiClient';
import { formatDate } from '../utils/helpers';
import { useManager } from '../hooks/useManager';
import { useToast } from '../context/ToastContext';
import { SearchInput } from '../components/ui/SearchInput';
import { FilterChips } from '../components/ui/FilterChips';
import { Pagination } from '../components/ui/Pagination';
import { DataTable } from '../components/tables/DataTable';
import { ConfirmationModal } from '../components/modals/ModalForm';



const INITIAL_FORM_DATA = {};

export default function InquiryManager() {
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [messagePosition, setMessagePosition] = useState(null);
  const { showToast } = useToast();

  const {
    items: inquiries,
    pagination,
    isLoading,
    searchQuery,
    activeFilter,
    pageSize,
    deleteMutation,
    handleSearch,
    handleFilterChange,
    handlePageChange,
    handlePageSizeChange,
    handleDelete,
  } = useManager({
    api: contactApi,
    queryKey: 'inquiries',
    initialFormData: INITIAL_FORM_DATA,
    filterFields: [{ key: 'topic', value: 'All' }],
    onDelete: (id, mutate, items) => {
      const item = items.find((i) => i._id === id);

      if (item) {
        setDeleteConfirm({ id, mutate, item });
      }
    },
  });

  // Open message popup at the clicked message position.
  const handleOpenMessage = useCallback((event, item) => {
    const rect = event.currentTarget.getBoundingClientRect();

    setMessagePosition({
      top: rect.top,
      right: window.innerWidth - rect.right,
      maxHeight: Math.max(140, window.innerHeight - rect.top - 16),
    });

    setSelectedMessage(item);
  }, []);

  const handleCloseMessage = useCallback(() => {
    setSelectedMessage(null);
    setMessagePosition(null);
  }, []);

  // Escape key and background scroll handling.
  useEffect(() => {
    if (!selectedMessage) return;

    const previousOverflow = document.body.style.overflow;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        handleCloseMessage();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [selectedMessage, handleCloseMessage]);

  const filterOptions = useMemo(() => {
    const topics = new Set(
      inquiries.map((item) => item.topic).filter(Boolean)
    );

    return ['All', ...Array.from(topics)];
  }, [inquiries]);

  const formatName = useCallback((item) => {
    return `${item.firstName || ''} ${item.lastName || ''}`.trim() || 'Customer';
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (!deleteConfirm || deleteMutation.isPending) return;

    deleteConfirm.mutate(deleteConfirm.id, {
      onSuccess: () => {
        setDeleteConfirm(null);
      },
      onError: (err) => {
        showToast(err.message || 'Failed to delete inquiry', 'error');
      },
    });
  }, [deleteConfirm, deleteMutation]);

  const columns = useMemo(
    () => [
      {
        header: 'Name',
        accessor: 'name',
        cell: (item) => formatName(item),
      },
      {
        header: 'Email',
        accessor: 'email',
        cell: (item) => item.email || '—',
      },
      {
        header: 'Phone',
        accessor: 'phone',
        cell: (item) => item.phone || '—',
      },
      {
        header: 'Topic',
        accessor: 'topic',
        cell: (item) => item.topic || '—',
      },
      {
        header: 'Message',
        accessor: 'message',
        maxWidth: '220px',
        cell: (item) => (
          item.message ? (
            <button
              type="button"
              className="inquiry-message-preview"
              onClick={(event) => handleOpenMessage(event, item)}
              title="Read full message"
            >
              <span className="inquiry-message-preview-text">
                {item.message}
              </span>

              <span className="inquiry-read-more">
                Read message
              </span>
            </button>
          ) : (
            <span>—</span>
          )
        ),
      },
      {
        header: 'Date',
        accessor: 'createdAt',
        cell: (item) =>
          item.createdAt ? formatDate(item.createdAt) : '—',
      },
      {
        header: 'Actions',
        accessor: 'actions',
        cell: (item) => (
          <button
            type="button"
            className="btn-card-action danger"
            onClick={() => handleDelete(item._id)}
            disabled={deleteMutation.isPending}
          >
            Delete
          </button>
        ),
      },
    ],
    [
      formatName,
      handleDelete,
      handleOpenMessage,
      deleteMutation.isPending,
    ]
  );

  return (
    <div className="inquiry-manager">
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
            placeholder="Search inquiries..."
            minWidth="250px"
          />

          <FilterChips
            options={filterOptions}
            active={activeFilter}
            onChange={handleFilterChange}
            variant="outline"
          />
        </div>
      </div>

      {isLoading ? (
        <div
          style={{
            textAlign: 'center',
            padding: '60px',
            color: '#64748b',
          }}
        >
          Loading inquiries...
        </div>
      ) : inquiries.length === 0 ? (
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
            No inquiries found.
          </p>
        </div>
      ) : (
        <>
          <DataTable
            columns={columns}
            data={inquiries}
          />

          <Pagination
            pagination={pagination}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            pageSize={pageSize}
          />
        </>
      )}

      {/* Message popup positioned at clicked message */}
      {selectedMessage &&
        createPortal(
          <div
            className="inquiry-message-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                handleCloseMessage();
              }
            }}
          >
            <div
              className="inquiry-message-popup"
              style={{
                top: `${messagePosition?.top ?? 20}px`,
                right: `${messagePosition?.right ?? 20}px`,
                maxHeight: `${messagePosition?.maxHeight ?? 400}px`,
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Customer message"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="inquiry-message-popup-close"
                onClick={handleCloseMessage}
                aria-label="Close message"
              >
                ×
              </button>

              <div className="inquiry-message-popup-content">
                {selectedMessage.message || 'No message provided.'}
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Existing delete confirmation */}
      <ConfirmationModal
        isOpen={Boolean(deleteConfirm)}
        onClose={() => {
          if (!deleteMutation.isPending) {
            setDeleteConfirm(null);
          }
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Inquiry"
        message="Are you sure you want to delete the inquiry from"
        itemName={formatName(deleteConfirm?.item || {})}
        warning="This action cannot be undone. The inquiry will be permanently deleted."
        confirmText="Yes, Delete"
        cancelText="Cancel"
        confirming={deleteMutation.isPending}
        variant="danger"
      />
    </div>
  );
}
