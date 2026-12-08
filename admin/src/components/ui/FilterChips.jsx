import React, { memo, useCallback } from 'react';

/**
 * Reusable filter chips component
 * @param {Object} props
 * @param {Array<string>} props.options - Filter options
 * @param {string} props.active - Currently active filter
 * @param {Function} props.onChange - Change handler
 * @param {string} props.className - Additional CSS classes
 */
export const FilterChips = memo(function FilterChips({
  options = [],
  active,
  onChange,
  className = '',
  variant = 'default' // 'default' | 'outline'
}) {
  const handleClick = useCallback((option) => {
    onChange(option);
  }, [onChange]);

  const baseStyles = {
    padding: '6px 14px',
    borderRadius: '999px',
    fontSize: '12.5px',
    fontWeight: '600',
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
  };

  const getChipStyles = (isActive) => {
    if (variant === 'outline') {
      return {
        ...baseStyles,
        background: isActive ? '#eef2ff' : '#f8fafc',
        color: isActive ? '#4f46e5' : '#64748b',
        border: isActive ? '1px solid #4f46e5' : '1px solid #e2e8f0',
      };
    }
    return {
      ...baseStyles,
      background: isActive ? '#2563eb' : '#f1f5f9',
      color: isActive ? '#fff' : '#475569',
    };
  };

  return (
    <div className={`filter-chips ${className}`} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => handleClick(option)}
          style={getChipStyles(active === option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
});

FilterChips.displayName = 'FilterChips';