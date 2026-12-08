import React, { memo, useEffect, useCallback } from 'react';

/**
 * Premium Modal Form Component
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether modal is open
 * @param {Function} props.onClose - Close handler
 * @param {string} props.title - Modal title
 * @param {React.ReactNode} props.children - Form content
 * @param {string} props.maxWidth - Max width (default 640px)
 * @param {boolean} props.showFooter - Show footer with actions (default true)
 * @param {Function} props.onSubmit - Submit handler
 * @param {boolean} props.submitting - Submitting state
 * @param {string} props.submitText - Submit button text
 * @param {string} props.cancelText - Cancel button text
 * @param {string} props.variant - 'default' | 'confirm' (for confirmation modals)
 * @param {string} props.icon - 'warning' | 'danger' | 'info' (for confirm variant)
 * @param {React.ReactNode} props.iconContent - Custom icon content
 */
export const ModalForm = memo(function ModalForm({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = '640px',
  showFooter = true,
  onSubmit,
  submitting = false,
  submitText = 'Save',
  cancelText = 'Cancel',
  variant = 'default',
  icon = 'info',
  iconContent,
}) {
  // Handle escape key - always called to maintain hook order
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Handle submit - always called to maintain hook order
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    onSubmit?.(e);
  }, [onSubmit]);

  if (!isOpen) return null;

  const isConfirm = variant === 'confirm';
  const containerClass = `modal-container${isConfirm ? ' modal-confirm' : ''}`;

  // Default icons for confirmation modals
  const getDefaultIcon = () => {
    if (iconContent) return iconContent;
    switch (icon) {
      case 'warning':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        );
      case 'danger':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        );
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={containerClass}
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-header">
          {isConfirm && (
            <div className={`modal-confirm-icon ${icon}`}>
              {getDefaultIcon()}
            </div>
          )}
          <h2 id="modal-title" className="modal-title">{title}</h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">{children}</div>
          {showFooter && (
            <div className="modal-footer">
              <button
                type="button"
                className="btn-secondary"
                onClick={onClose}
                disabled={submitting}
              >
                {cancelText}
              </button>
              <button
                type="submit"
                className={isConfirm && icon === 'danger' ? 'btn-primary btn-danger' : 'btn-primary'}
                disabled={submitting}
              >
                {submitting ? 'Processing...' : submitText}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
});

ModalForm.displayName = 'ModalForm';


/**
 * Premium Confirmation Modal Component
 * Dedicated component for delete/confirmation actions
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether modal is open
 * @param {Function} props.onClose - Close handler
 * @param {Function} props.onConfirm - Confirm handler (called when user confirms)
 * @param {string} props.title - Modal title
 * @param {string} props.message - Confirmation message
 * @param {string} props.warning - Optional warning text
 * @param {string} props.confirmText - Confirm button text
 * @param {string} props.cancelText - Cancel button text
 * @param {boolean} props.confirming - Confirming state
 * @param {string} props.variant - 'danger' | 'warning' | 'info'
 * @param {string} props.itemName - Name of item being deleted (for message)
 */






export const ConfirmationModal = memo(function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  warning = 'This action cannot be undone.',
  confirmText = 'Yes, Delete',
  cancelText = 'Cancel',
  confirming = false,
  variant = 'danger',
  itemName,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !confirming) {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, confirming]);

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();

      if (!confirming) {
        onConfirm?.();
      }
    },
    [onConfirm, confirming]
  );

  if (!isOpen) return null;

  const iconClass =
    variant === 'danger'
      ? 'danger'
      : variant === 'warning'
        ? 'warning'
        : 'info';

  const confirmBtnClass =
    variant === 'danger'
      ? 'btn-primary btn-danger'
      : variant === 'warning'
        ? 'btn-primary btn-warning'
        : 'btn-primary btn-info';

  return (
    <div
      className="confirmation-backdrop"
      onClick={() => !confirming && onClose()}
    >
      <div
        className="confirmation-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-description"
      >
        {/* Header */}
        <div className="confirmation-header">
          <div className={`confirmation-icon ${iconClass}`}>
            {iconClass === 'danger' && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="9.5" />
                <path d="M15 9l-6 6M9 9l6 6" />
              </svg>
            )}

            {iconClass === 'warning' && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M10.3 3.9L2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                <path d="M12 9v4M12 17h.01" />
              </svg>
            )}

            {iconClass === 'info' && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="9.5" />
                <path d="M12 11v5M12 8h.01" />
              </svg>
            )}
          </div>

          <div className="confirmation-heading">
            <h2 id="confirm-title">{title}</h2>
            <p>Confirmation required</p>
          </div>

          <button
            type="button"
            className="confirmation-close"
            onClick={onClose}
            disabled={confirming}
            aria-label="Close modal"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit}>
          <div className="confirmation-body">
            <p
              id="confirm-description"
              className="confirmation-message"
            >
              {message}
              {itemName && (
                <strong className="confirmation-item-name">
                  {' '}{itemName}
                </strong>
              )}
            </p>

            {warning && (
              <div className="confirmation-warning">
                <span className="confirmation-warning-icon">
                  !
                </span>
                <p>{warning}</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="confirmation-footer">
            <button
              type="button"
              className="confirmation-cancel"
              onClick={onClose}
              disabled={confirming}
            >
              {cancelText}
            </button>

            <button
              type="submit"
              className={`confirmation-submit ${confirmBtnClass}`}
              disabled={confirming}
            >
              {confirming && (
                <span className="confirmation-spinner" />
              )}

              {confirming ? 'Processing...' : confirmText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});


ConfirmationModal.displayName = 'ConfirmationModal';