import { memo, forwardRef, useId } from 'react';

/**
 * Input - Text input component
 */
const Input = memo(forwardRef(function Input({
  label,
  error,
  help,
  id: providedId,
  className = '',
  required = false,
  disabled = false,
  readOnly = false,
  type = 'text',
  placeholder,
  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}, ref) {
  const generatedId = useId();
  const id = providedId || generatedId;
  const errorId = `${id}-error`;
  const helpId = `${id}-help`;
  const describedBy = [error && errorId, help && helpId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="form-group">
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
          {required && <span aria-hidden="true" className="text-rose-500"> *</span>}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        type={type}
        className={`input ${error ? 'input--error' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        aria-invalid={error ? 'true' : ariaInvalid}
        aria-describedby={describedBy}
        aria-required={required}
        {...props}
      />
      {error && (
        <p id={errorId} className="form-error" role="alert">
          {error}
        </p>
      )}
      {help && !error && (
        <p id={helpId} className="form-help">
          {help}
        </p>
      )}
    </div>
  );
}));
Input.displayName = 'Input';

/**
 * Textarea - Multi-line text input component
 */
const Textarea = memo(forwardRef(function Textarea({
  label,
  error,
  help,
  id: providedId,
  className = '',
  required = false,
  disabled = false,
  readOnly = false,
  placeholder,
  value,
  defaultValue,
  rows = 4,
  onChange,
  onBlur,
  onFocus,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}, ref) {
  const generatedId = useId();
  const id = providedId || generatedId;
  const errorId = `${id}-error`;
  const helpId = `${id}-help`;
  const describedBy = [error && errorId, help && helpId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="form-group">
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
          {required && <span aria-hidden="true" className="text-rose-500"> *</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        className={`input ${error ? 'input--error' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        rows={rows}
        aria-invalid={error ? 'true' : ariaInvalid}
        aria-describedby={describedBy}
        aria-required={required}
        {...props}
      />
      {error && (
        <p id={errorId} className="form-error" role="alert">
          {error}
        </p>
      )}
      {help && !error && (
        <p id={helpId} className="form-help">
          {help}
        </p>
      )}
    </div>
  );
}));
Textarea.displayName = 'Textarea';

/**
 * Select - Dropdown select component
 */
const Select = memo(forwardRef(function Select({
  label,
  error,
  help,
  id: providedId,
  className = '',
  required = false,
  disabled = false,
  placeholder,
  value,
  defaultValue,
  options = [],
  onChange,
  onBlur,
  onFocus,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}, ref) {
  const generatedId = useId();
  const id = providedId || generatedId;
  const errorId = `${id}-error`;
  const helpId = `${id}-help`;
  const describedBy = [error && errorId, help && helpId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="form-group">
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
          {required && <span aria-hidden="true" className="text-rose-500"> *</span>}
        </label>
      )}
      <select
        ref={ref}
        id={id}
        className={`input ${error ? 'input--error' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
        disabled={disabled}
        required={required}
        aria-invalid={error ? 'true' : ariaInvalid}
        aria-describedby={describedBy}
        aria-required={required}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} className="form-error" role="alert">
          {error}
        </p>
      )}
      {help && !error && (
        <p id={helpId} className="form-help">
          {help}
        </p>
      )}
    </div>
  );
}));
Select.displayName = 'Select';

/**
 * Checkbox - Checkbox input component
 */
const Checkbox = memo(forwardRef(function Checkbox({
  label,
  id: providedId,
  className = '',
  required = false,
  disabled = false,
  checked,
  defaultChecked,
  onChange,
  'aria-describedby': ariaDescribedBy,
  ...props
}, ref) {
  const generatedId = useId();
  const id = providedId || generatedId;

  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <input
        ref={ref}
        type="checkbox"
        id={id}
        className="mt-1 w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-2 focus:ring-teal-500/20 focus:ring-offset-2"
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={onChange}
        disabled={disabled}
        required={required}
        aria-describedby={ariaDescribedBy}
        aria-required={required}
        {...props}
      />
      {label && (
        <label htmlFor={id} className="text-navy cursor-pointer select-none">
          {label}
        </label>
      )}
    </div>
  );
}));
Checkbox.displayName = 'Checkbox';

/**
 * Radio - Radio input component
 */
const Radio = memo(forwardRef(function Radio({
  label,
  id: providedId,
  name,
  className = '',
  required = false,
  disabled = false,
  value,
  checked,
  onChange,
  'aria-describedby': ariaDescribedBy,
  ...props
}, ref) {
  const generatedId = useId();
  const id = providedId || generatedId;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <input
        ref={ref}
        type="radio"
        id={id}
        name={name}
        className="w-4 h-4 border-slate-300 text-teal-600 focus:ring-2 focus:ring-teal-500/20 focus:ring-offset-2"
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        required={required}
        aria-describedby={ariaDescribedBy}
        aria-required={required}
        {...props}
      />
      {label && (
        <label htmlFor={id} className="text-navy cursor-pointer select-none">
          {label}
        </label>
      )}
    </div>
  );
}));
Radio.displayName = 'Radio';

/**
 * RadioGroup - Group of radio inputs
 */
const RadioGroup = memo(function RadioGroup({
  label,
  name,
  options = [],
  value,
  onChange,
  required = false,
  disabled = false,
  className = '',
  'aria-describedby': ariaDescribedBy,
  ...props
}) {
  return (
    <fieldset className={`form-group ${className}`} {...props}>
      {label && (
        <legend className="form-label">
          {label}
          {required && <span aria-hidden="true" className="text-rose-500"> *</span>}
        </legend>
      )}
      <div role="radiogroup" aria-describedby={ariaDescribedBy} aria-required={required} className="space-y-3">
        {options.map((option) => (
          <Radio
            key={option.value}
            name={name}
            value={option.value}
            label={option.label}
            checked={value === option.value}
            onChange={onChange}
            disabled={disabled || option.disabled}
            required={required}
          />
        ))}
      </div>
    </fieldset>
  );
});
RadioGroup.displayName = 'RadioGroup';

/**
 * Label - Form label component
 */
export const Label = memo(function Label({
  children,
  htmlFor,
  required = false,
  className = '',
  ...props
}) {
  return (
    <label htmlFor={htmlFor} className={`form-label ${className}`} {...props}>
      {children}
      {required && <span aria-hidden="true" className="text-rose-500"> *</span>}
    </label>
  );
});
Label.displayName = 'Label';

/**
 * Fieldset - Form fieldset wrapper
 */
export const Fieldset = memo(function Fieldset({
  children,
  legend,
  className = '',
  ...props
}) {
  return (
    <fieldset className={`form-group ${className}`} {...props}>
      {legend && <legend className="form-label">{legend}</legend>}
      {children}
    </fieldset>
  );
});
Fieldset.displayName = 'Fieldset';

export { Input, Textarea, Select, Checkbox, Radio, RadioGroup };