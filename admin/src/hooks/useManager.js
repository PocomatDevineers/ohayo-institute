import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

/**
 * Generic manager hook for CRUD operations with pagination, search, and filtering
 * @param {Object} config - Configuration object
 * @param {Object} config.api - API object with getAll, create, update, delete methods
 * @param {string} config.queryKey - Base query key for React Query
 * @param {Object} config.initialFormData - Initial form state
 * @param {Array} config.filterFields - Fields to filter by (optional)
 * @param {Function} config.transformItem - Transform function for display items (optional)
 * @param {Function} config.onDelete - Custom delete handler (optional, overrides default confirm)
 * @returns {Object} Manager state and methods
 */
export function useManager({
  api,
  queryKey,
  initialFormData = {},
  filterFields = [],
  transformItem = (item) => item,
  onDelete,
}) {
  const queryClient = useQueryClient();

  // Pagination state - use useRef for stable state between refetches (don't trigger re-renders)
  const currentPageRef = useRef(1);
  const pageSizeRef = useRef(10);

  // Search and filter state - stable references (don't trigger re-renders)
  const searchQueryRef = useRef('');
  const activeFilterRef = useRef(filterFields[0]?.value || 'All');

  // Modal and form state - use useState to trigger re-renders when modal opens/closes
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormDataState] = useState(initialFormData);
  const [uploading, setUploadingState] = useState(false);

  // Keep refs updated (only on initial mount or explicit changes)
  useEffect(() => {
    currentPageRef.current = 1;
    pageSizeRef.current = 10;
    searchQueryRef.current = '';
    activeFilterRef.current = filterFields[0]?.value || 'All';
  }, [filterFields]);

  // Build query params - memoized with refs
  const queryParams = useMemo(() => ({
    page: currentPageRef.current,
    limit: pageSizeRef.current,
    search: searchQueryRef.current || undefined,
    ...(activeFilterRef.current !== 'All' && { [filterFields[0]?.key || 'category']: activeFilterRef.current }),
  }), [filterFields]);

  // Fetch data with React Query
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: [queryKey, queryParams],
    queryFn: () => api.getAll(queryParams),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const items = data?.data?.data || [];
  const pagination = data?.data?.pagination || {
    currentPage: 1, totalPages: 1, totalItems: 0, itemsPerPage: 10, hasNextPage: false, hasPrevPage: false
  };

  // Derive filter options from items - only when items change
  const filterOptions = useMemo(() => {
    if (!filterFields[0]?.key) return ['All'];
    const values = Array.from(new Set(items.map(item => item[filterFields[0]?.key]).filter(Boolean)));
    return ['All', ...values];
  }, [items, filterFields]);

  // Mutations
  const createMutation = useMutation({
    mutationFn: (itemData) => api.create(itemData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, itemData }) => api.update(id, itemData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
  });

  // Handle delete - use custom handler or default confirm
  const handleDelete = useCallback((id) => {
    if (onDelete) {
      // Pass items so the handler can find the item by ID
      onDelete(id, deleteMutation.mutate, items);
    } else if (window.confirm('Are you sure you want to delete this item?')) {
      deleteMutation.mutate(id);
    }
  }, [deleteMutation, onDelete, items]);

  // Handlers that use refs to avoid re-creation
  const handleSearch = useCallback((e) => {
    searchQueryRef.current = e.target.value;
    currentPageRef.current = 1;
    queryClient.invalidateQueries({ queryKey: [queryKey] });
  }, [queryClient, queryKey]);

  const handleFilterChange = useCallback((value) => {
    activeFilterRef.current = value;
    currentPageRef.current = 1;
    queryClient.invalidateQueries({ queryKey: [queryKey] });
  }, [queryClient, queryKey]);

  const handlePageChange = useCallback((page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      currentPageRef.current = page;
      queryClient.invalidateQueries({ queryKey: [queryKey] });
    }
  }, [queryClient, queryKey, pagination.totalPages]);

  const handlePageSizeChange = useCallback((e) => {
    pageSizeRef.current = Number(e.target.value);
    currentPageRef.current = 1;
    queryClient.invalidateQueries({ queryKey: [queryKey] });
  }, [queryClient, queryKey]);

  const openModal = useCallback((item = null) => {
    if (item) {
      setEditingItem(item);
      setFormDataState(transformItem(item));
    } else {
      setEditingItem(null);
      setFormDataState(initialFormData);
    }
    setIsModalOpen(true);
  }, [initialFormData, transformItem]);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormDataState(initialFormData);
  }, [initialFormData]);

  const handleInputChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setFormDataState(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }, []);

  const setUploading = useCallback((value) => {
    setUploadingState(value);
  }, []);

  const setFormData = useCallback((updater) => {
    setFormDataState(prev => typeof updater === 'function' ? updater(prev) : updater);
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const submitData = { ...formData };
    // Remove empty publicId
    if (!submitData.publicId) {
      delete submitData.publicId;
    }
    if (editingItem) {
      updateMutation.mutate({ id: editingItem._id, itemData: submitData });
    } else {
      createMutation.mutate(submitData);
    }
  }, [editingItem, formData, createMutation, updateMutation]);

  return {
    // Data
    items: items.map(transformItem),
    pagination,
    isLoading,
    isError,
    error,
    filterOptions,

    // State (from useState - triggers re-renders)
    searchQuery: searchQueryRef.current,
    activeFilter: activeFilterRef.current,
    currentPage: currentPageRef.current,
    pageSize: pageSizeRef.current,
    isModalOpen,
    editingItem,
    formData,
    uploading,

    // Mutations
    createMutation,
    updateMutation,
    deleteMutation,

    // Handlers
    handleSearch,
    handleFilterChange,
    handlePageChange,
    handlePageSizeChange,
    openModal,
    closeModal,
    handleInputChange,
    handleSubmit,
    handleDelete,
    setUploading,
    setFormData,
    refetch,
  };
}