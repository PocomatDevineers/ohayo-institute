import React, { memo, useCallback, forwardRef } from 'react';

/**
 * Reusable form input component
 * @param {Object} props
 * @param {string} props.label - Label text
 * @param {string} props.name - Input name
 * @param {string} props.value - Input value
 * @param {Function} props.onChange - Change handler
 * @param {string} props.type - Input type
 * @param {string} props.placeholder - Placeholder text
 * @param {boolean} props.required - Whether required
 * @param {string} props.error - Error message
 * @param {string} props.helperText - Helper text
 * @param {boolean} props.disabled - Whether disabled
 * @param {React.ReactNode} props.children - For select/textarea content
 * @param {string} props.as - Render as element ('input', 'select', 'textarea')
 */
export const FormField = memo(forwardRef(function FormField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  required = false,
  error,
  helperText,
  disabled = false,
  children,
  as = 'input',
  className = '',
  ...rest
}, ref) {
  const handleChange = useCallback((e) => {
    onChange?.(e);
  }, [onChange]);

  const handleBlur = useCallback((e) => {
    // Could add blur validation here
  }, []);

  const inputId = `form-field-${name}`;

  if (as === 'textarea') {
    return (
      <div className={`form-group ${className}`}>
        <label className="form-label" htmlFor={inputId}>
          {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
        </label>
        <textarea
          ref={ref}
          id={inputId}
          name={name}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className="form-textarea"
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: '8px',
            border: error ? '1px solid #ef4444' : '1px solid #e2e8f0',
            fontSize: '14px',
            fontFamily: 'inherit',
            resize: 'vertical',
            minHeight: '100px',
            background: disabled ? '#f8fafc' : '#fff',
            outline: 'none',
            transition: 'border-color 0.2s ease',
          }}
          {...rest}
        />
        {error && <p style={{ color: '#ef4444', fontSize: '12px', margin: '6px 0 0' }}>{error}</p>}
        {helperText && !error && <p style={{ color: '#94a3b8', fontSize: '12px', margin: '6px 0 0' }}>{helperText}</p>}
      </div>
    );
  }

  if (as === 'select') {
    return (
      <div className={`form-group ${className}`}>
        <label className="form-label" htmlFor={inputId}>
          {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
        </label>
        <select
          ref={ref}
          id={inputId}
          name={name}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          required={required}
          disabled={disabled}
          className="form-select"
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: '8px',
            border: error ? '1px solid #ef4444' : '1px solid #e2e8f0',
            fontSize: '14px',
            background: disabled ? '#f8fafc' : '#fff',
            outline: 'none',
            cursor: disabled ? 'not-allowed' : 'pointer',
            transition: 'border-color 0.2s ease',
          }}
          {...rest}
        >
          {children}
        </select>
        {error && <p style={{ color: '#ef4444', fontSize: '12px', margin: '6px 0 0' }}>{error}</p>}
        {helperText && !error && <p style={{ color: '#94a3b8', fontSize: '12px', margin: '6px 0 0' }}>{helperText}</p>}
      </div>
    );
  }

  if (type === 'checkbox') {
    return (
      <div className={`form-group ${className}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <input
          ref={ref}
          id={inputId}
          name={name}
          type="checkbox"
          checked={value}
          onChange={handleChange}
          required={required}
          disabled={disabled}
          style={{ width: '18px', height: '18px', accentColor: '#2563eb', cursor: disabled ? 'not-allowed' : 'pointer' }}
        />
        <label htmlFor={inputId} style={{ fontSize: '13px', fontWeight: '600', cursor: disabled ? 'not-allowed' : 'pointer', color: disabled ? '#94a3b8' : '#334155' }}>
          {label}
        </label>
        {helperText && <span style={{ color: '#94a3b8', fontSize: '12px' }}>{helperText}</span>}
      </div>
    );
  }

  // Default input
  return (
    <div className={`form-group ${className}`}>
      <label className="form-label" htmlFor={inputId}>
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>
      <input
        ref={ref}
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className="form-input"
        style={{
          width: '100%',
          padding: '10px 12px',
          borderRadius: '8px',
          border: error ? '1px solid #ef4444' : '1px solid #e2e8f0',
          fontSize: '14px',
          background: disabled ? '#f8fafc' : '#fff',
          outline: 'none',
          transition: 'border-color 0.2s ease',
        }}
        {...rest}
      />
      {error && <p style={{ color: '#ef4444', fontSize: '12px', margin: '6px 0 0' }}>{error}</p>}
      {helperText && !error && <p style={{ color: '#94a3b8', fontSize: '12px', margin: '6px 0 0' }}>{helperText}</p>}
    </div>
  );
}));

FormField.displayName = 'FormField';