import React, { memo, useCallback, useMemo } from 'react';

/**
 * Reusable pagination component
 * @param {Object} props
 * @param {Object} props.pagination - Pagination object with currentPage, totalPages, hasNextPage, hasPrevPage, totalItems, itemsPerPage
 * @param {Function} props.onPageChange - Page change handler
 * @param {Function} props.onPageSizeChange - Page size change handler
 * @param {number} props.pageSize - Current page size
 * @param {Array<number>} props.pageSizeOptions - Available page size options
 */
export const Pagination = memo(function Pagination({
  pagination,
  onPageChange,
  onPageSizeChange,
  pageSize,
  pageSizeOptions = [10, 25, 50, 100],
  showPageSize = true,
  showInfo = true,
}) {
  const pageNumbers = useMemo(() => {
    const { totalPages, currentPage } = pagination;
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 3) {
      return [1, 2, 3, 4, 5];
    }
    if (currentPage >= totalPages - 2) {
      return Array.from({ length: 5 }, (_, i) => totalPages - 4 + i);
    }
    return Array.from({ length: 5 }, (_, i) => currentPage - 2 + i);
  }, [pagination.totalPages, pagination.currentPage]);

  const handlePrev = useCallback(() => {
    if (pagination.hasPrevPage) {
      onPageChange(pagination.currentPage - 1);
    }
  }, [pagination.hasPrevPage, pagination.currentPage, onPageChange]);

  const handleNext = useCallback(() => {
    if (pagination.hasNextPage) {
      onPageChange(pagination.currentPage + 1);
    }
  }, [pagination.hasNextPage, pagination.currentPage, onPageChange]);

  const handlePageClick = useCallback((page) => {
    onPageChange(page);
  }, [onPageChange]);

  const handleSizeChange = useCallback((e) => {
    onPageSizeChange(Number(e.target.value));
  }, [onPageSizeChange]);

  if (pagination.totalPages <= 1) return null;

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '24px',
      padding: '16px',
      background: 'white',
      borderRadius: '12px',
      border: '1px solid #e2e8f0',
      flexWrap: 'wrap',
      gap: '12px'
    }}>
      {showInfo && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '14px', color: '#64748b' }}>
            Showing {((pagination.currentPage - 1) * pagination.itemsPerPage) + 1} to {Math.min(pagination.currentPage * pagination.itemsPerPage, pagination.totalItems)} of {pagination.totalItems} items
          </span>
          {showPageSize && (
            <select
              value={pageSize}
              onChange={handleSizeChange}
              style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '14px' }}
            >
              {pageSizeOptions.map(opt => (
                <option key={opt} value={opt}>{opt} per page</option>
              ))}
            </select>
          )}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn-secondary"
          onClick={handlePrev}
          disabled={!pagination.hasPrevPage}
          style={{
            opacity: pagination.hasPrevPage ? 1 : 0.5,
            cursor: pagination.hasPrevPage ? 'pointer' : 'not-allowed',
            padding: '8px 16px',
            fontSize: '13px'
          }}
        >
          Previous
        </button>

        <div style={{ display: 'flex', gap: '4px', margin: '0 8px' }}>
          {pageNumbers.map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              className={`filter-chip ${pagination.currentPage === pageNum ? 'active' : ''}`}
              onClick={() => handlePageClick(pageNum)}
              style={{ minWidth: '36px', height: '36px', padding: '0', fontSize: '13px' }}
            >
              {pageNum}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn-secondary"
          onClick={handleNext}
          disabled={!pagination.hasNextPage}
          style={{
            opacity: pagination.hasNextPage ? 1 : 0.5,
            cursor: pagination.hasNextPage ? 'pointer' : 'not-allowed',
            padding: '8px 16px',
            fontSize: '13px'
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
});

Pagination.displayName = 'Pagination';