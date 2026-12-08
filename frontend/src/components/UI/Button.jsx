import { memo, forwardRef } from 'react';

/**
 * Reusable Button Component
 * Supports multiple variants, sizes, and icon positions
 */
const Button = memo(forwardRef(function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconStart,
  iconEnd,
  className = '',
  disabled = false,
  loading = false,
  type = 'button',
  onClick,
  ...props
}, ref) {
  const variants = {
    primary: 'btn btn--primary',
    secondary: 'btn btn--primary',
    outline: 'btn btn--outline',
    ghost: 'btn btn--ghost',
    amber: 'btn btn--amber',
    danger: 'bg-rose-500 text-white hover:bg-rose-600 focus-visible:ring-rose-500',
  };

  const sizes = {
    sm: 'btn--sm',
    md: '',
    lg: 'btn--lg',
    icon: 'btn--icon',
  };

  const classNames = [
    variants[variant] || variants.primary,
    sizes[size] || '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      ref={ref}
      type={type}
      className={classNames}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && <span className="animate-spin mr-2 h-4 w-4 border-2 border-t-transparent border-current rounded-full" />}
      {iconStart && <span className="mr-2">{iconStart}</span>}
      <span>{children}</span>
      {iconEnd && <span className="ml-2">{iconEnd}</span>}
    </button>
  );
}));

Button.displayName = 'Button';

export { Button, Button as default };