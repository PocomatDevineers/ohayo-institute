import React, { memo, useCallback } from 'react';

/**
 * Reusable search input component
 * @param {Object} props
 * @param {string} props.value - Current search value
 * @param {Function} props.onChange - Change handler
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.className - Additional CSS classes
 */
export const SearchInput = memo(function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
  minWidth = '250px'
}) {
  const handleChange = useCallback((e) => {
    onChange(e);
  }, [onChange]);

  return (
    <div className={`search-input-wrap ${className}`} style={{ flex: '1', minWidth }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        style={{
          width: '100%',
          padding: '10px 12px 10px 40px',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          fontSize: '14px',
          background: '#fff',
          outline: 'none',
        }}
      />
    </div>
  );
});

SearchInput.displayName = 'SearchInput';