
import { memo, forwardRef } from 'react';

/**
 * Reusable Paragraph Component
 * Supports various sizes and variants.
 */
const Paragraph = memo(
  forwardRef(function Paragraph(
    {
      children,
      variant = 'default',
      size = 'md',
      className = '',
      as: Component = 'p',
      ...props
    },
    ref
  ) {
    const variants = {
      default: 'text-muted',
      primary: 'text-navy',
      white: 'text-white',
      'white-muted': 'text-white/80',
      accent: 'text-teal',
      amber: 'text-amber',
      error: 'text-rose-500',
      success: 'text-emerald-600',
      muted: 'text-muted/70',
    };

    const sizes = {
      xs: 'text-xs leading-relaxed',
      sm: 'text-sm leading-relaxed',
      md: 'text-base leading-relaxed',
      lg: 'text-lg leading-relaxed',
      xl: 'text-xl leading-relaxed',
    };

    const classNames = [
      variants[variant] || variants.default,
      sizes[size] || sizes.md,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <Component
        ref={ref}
        className={classNames}
        {...props}
      >
        {children}
      </Component>
    );
  })
);

Paragraph.displayName = 'Paragraph';

export default Paragraph;
