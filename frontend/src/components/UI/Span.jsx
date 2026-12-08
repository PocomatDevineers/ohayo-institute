import { memo, forwardRef } from 'react';

/**
 * Reusable Span Component
 * Supports various styles and variants
 */
const Span = memo(forwardRef(function Span({
  children,
  variant = 'default',
  size,
  className = '',
  ...props
}, ref) {
  const variants = {
    default: 'text-muted',
    primary: 'text-navy',
    white: 'text-white',
    white-muted: 'text-white/80',
    accent: 'text-teal',
    amber: 'text-amber',
    error: 'text-rose-500',
    success: 'text-emerald-600',
    muted: 'text-muted/70',
    highlight: 'bg-amber/20 text-navy px-1.5 py-0.5 rounded',
  };

  const sizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  const classNames = [
    variants[variant] || variants.default,
    sizes[size] || '',
    className
  ].filter(Boolean).join(' ');

  return (
    <span ref={ref} className={classNames} {...props}>
      {children}
    </span>
  );
}));

Span.displayName = 'Span';

export default Span;