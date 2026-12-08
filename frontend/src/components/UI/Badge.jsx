import { memo, forwardRef } from 'react';

const Badge = memo(forwardRef(function Badge({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  ...props
}, ref) {
  const variants = {
    default: 'badge badge--outline',
    teal: 'badge badge--teal',
    amber: 'badge badge--amber',
    navy: 'badge badge--navy',
    outline: 'badge badge--outline',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    error: 'bg-rose-50 text-rose-700 border border-rose-200',
    warning: 'bg-amber-50 text-amber-700 border border-amber-200',
    info: 'bg-blue-50 text-blue-700 border border-blue-200',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const classNames = [
    variants[variant] || variants.default,
    sizes[size] || sizes.md,
    className
  ].filter(Boolean).join(' ');

  return (
    <span ref={ref} className={classNames} {...props}>
      {children}
    </span>
  );
}));

Badge.displayName = 'Badge';

export { Badge, Badge as default };