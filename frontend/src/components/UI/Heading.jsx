
import { memo, forwardRef } from 'react';

/**
 * Reusable Heading Component
 * Supports h1-h6, various sizes, and semantic variants.
 */
const Heading = memo(
  forwardRef(function Heading(
    {
      children,
      as: Component = 'h2',
      variant = 'default',
      size,
      className = '',
      ...props
    },
    ref
  ) {
    const variants = {
      default: 'text-navy',
      muted: 'text-muted',
      white: 'text-white',
      accent: 'text-teal',
      amber: 'text-amber',
    };

    const sizes = {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
      '2xl': 'text-2xl',
      '3xl': 'text-3xl',
      '4xl': 'text-4xl',
      '5xl': 'text-5xl',
      '6xl': 'text-6xl',
    };

    const componentClasses = {
      h1: 'font-display font-bold text-4xl sm:text-5xl lg:text-6xl',
      h2: 'font-display font-bold text-3xl sm:text-4xl lg:text-5xl',
      h3: 'font-display font-bold text-2xl sm:text-3xl',
      h4: 'font-display font-semibold text-xl sm:text-2xl',
      h5: 'font-display font-semibold text-lg sm:text-xl',
      h6: 'font-display font-medium text-base sm:text-lg',
    };

    const validHeading = Object.prototype.hasOwnProperty.call(
      componentClasses,
      Component
    );

    const HeadingElement = validHeading ? Component : 'h2';

    const baseClasses =
      componentClasses[HeadingElement] || 'font-bold';

    const classNames = [
      baseClasses,
      variants[variant] || variants.default,
      sizes[size] || '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <HeadingElement
        ref={ref}
        className={classNames}
        {...props}
      >
        {children}
      </HeadingElement>
    );
  })
);

Heading.displayName = 'Heading';

export default Heading;
