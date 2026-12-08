import { memo, forwardRef } from 'react';

/**
 * Alert - Status message component
 */
const Alert = memo(function Alert({
  variant = 'info',
  children,
  title,
  action,
  dismissible = false,
  onDismiss,
  className = '',
  role = 'alert',
  ...props
}) {
  const baseClasses = 'flex items-start gap-3 p-4 rounded-lg border shadow-sm';

  const variants = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const icons = {
    success: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 flex-shrink-0" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    error: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 flex-shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
    ),
    warning: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 flex-shrink-0" aria-hidden="true">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    info: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 flex-shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  };

  return (
    <div
      className={`${baseClasses} ${variants[variant] || variants.info} ${className}`}
      role={role}
      {...props}
    >
      <div className="flex-shrink-0" aria-hidden="true">
        {icons[variant]}
      </div>
      <div className="flex-1">
        {title && (
          <div className="font-semibold mb-1">
            {title}
          </div>
        )}
        <div className="leading-relaxed">
          {children}
        </div>
        {action && (
          <div className="mt-3">
            {action}
          </div>
        )}
      </div>
      {dismissible && (
        <button
          type="button"
          className="p-1 hover:bg-black/5 rounded-full transition-colors flex-shrink-0"
          onClick={onDismiss}
          aria-label="Dismiss alert"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
});

Alert.displayName = 'Alert';

/**
 * Spinner - Loading spinner component
 */
const Spinner = memo(function Spinner({
  size = 'md',
  className = '',
  'aria-label': ariaLabel = 'Loading',
  ...props
}) {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-3',
  };

  return (
    <span
      className={`inline-block animate-spin ${sizeClasses[size] || sizeClasses.md} border-t-transparent border-current rounded-full ${className}`}
      role="status"
      aria-label={ariaLabel}
      aria-live="polite"
      {...props}
    >
      <span className="sr-only">{ariaLabel}</span>
    </span>
  );
});

Spinner.displayName = 'Spinner';

/**
 * Skeleton - Loading placeholder component
 */
const Skeleton = memo(function Skeleton({
  variant = 'rectangular',
  width = '100%',
  height = 16,
  lines = 1,
  className = '',
  style = {},
  ...props
}) {
  const baseClasses = 'animate-pulse bg-[#EAE7DF]'

  if (variant === 'text') {
    return (
      <div
        className={`space-y-2 ${className}`}
        aria-hidden="true"
        {...props}
      >
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={`${baseClasses} rounded-md`}
            style={{
              width: index === lines - 1 ? '60%' : '100%',
              height,
            }}
          />
        ))}
      </div>
    )
  }

  if (variant === 'circular') {
    return (
      <div
        className={`${baseClasses} rounded-full ${className}`}
        style={{
          width: height,
          height,
          ...style,
        }}
        aria-hidden="true"
        {...props}
      />
    )
  }

  return (
    <div
      className={`${baseClasses} rounded-xl ${className}`}
      style={{
        width,
        height,
        ...style,
      }}
      aria-hidden="true"
      {...props}
    />
  )
})

Skeleton.displayName = 'Skeleton';

/**
 * EmptyState - Empty state component
 */
const EmptyState = memo(function EmptyState({
  icon,
  title,
  description,
  action,
  className = '',
  ...props
}) {
  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className}`} {...props}>
      {icon && <div className="mb-4 text-gray-400">{icon}</div>}
      {title && (
        <h3 className="text-lg font-semibold text-navy mb-2">
          {title}
        </h3>
      )}
      {description && (
        <p className="text-muted text-base">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
});

EmptyState.displayName = 'EmptyState';

/**
 * ErrorState - Error state component
 */
const ErrorState = memo(function ErrorState({
  error,
  onRetry,
  className = '',
  ...props
}) {
  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className}`} {...props}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-16 h-16 text-red-400 mb-4"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
      <h3 className="text-lg font-semibold text-navy mb-2">
        Something went wrong
      </h3>
      {error && (
        <p className="text-muted text-base mb-4 max-w-md">
          {error}
        </p>
      )}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="text-amber font-medium hover:underline"
        >
          Try again
        </button>
      )}
    </div>
  );
});

ErrorState.displayName = 'ErrorState';

export { Alert, Spinner, Skeleton, EmptyState, ErrorState };