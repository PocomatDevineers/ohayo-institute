import { memo, forwardRef } from 'react';

/**
 * Reusable Card Component System
 * Composable: Card, CardImage, CardContent, CardTitle, CardDescription, CardFooter
 */

const Card = memo(forwardRef(function Card({
  children,
  variant = 'default',
  hoverable = false,
  className = '',
  as: Component = 'article',
  ...props
}, ref) {
  const variants = {
    default: 'card',
    bordered: 'card border-slate-200',
    flat: 'card bg-slate-50',
  };

  const hoverClasses = hoverable ? 'card--hoverable' : '';

  const classNames = [
    variants[variant] || variants.default,
    hoverClasses,
    className
  ].filter(Boolean).join(' ');

  return (
    <Component ref={ref} className={classNames} {...props}>
      {children}
    </Component>
  );
}));

Card.displayName = 'Card';

const CardImage = memo(forwardRef(function CardImage({
  src,
  alt = '',
  className = '',
  ...props
}, ref) {
  return (
    <div className={`w-full h-48 overflow-hidden bg-slate-100 ${className}`} {...props}>
      <img
        ref={ref}
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        loading="lazy"
      />
    </div>
  );
}));

CardImage.displayName = 'CardImage';

const CardContent = memo(forwardRef(function CardContent({
  children,
  className = '',
  ...props
}, ref) {
  return (
    <div ref={ref} className={`card__body ${className}`} {...props}>
      {children}
    </div>
  );
}));

CardContent.displayName = 'CardContent';

const CardTitle = memo(forwardRef(function CardTitle({
  children,
  as: Component = 'h1',
  className = '',
  ...props
}, ref) {
  return (
    <Component ref={ref} className={`card__title ${className}`} {...props}>
      {children}
    </Component>
  );
}));

CardTitle.displayName = 'CardTitle';

const CardDescription = memo(forwardRef(function CardDescription({
  children,
  as: Component = 'p',
  className = '',
  ...props
}, ref) {
  return (
    <Component ref={ref} className={`card__description ${className}`} {...props}>
      {children}
    </Component>
  );
}));

CardDescription.displayName = 'CardDescription';

const CardFooter = memo(forwardRef(function CardFooter({
  children,
  className = '',
  ...props
}, ref) {
  return (
    <div ref={ref} className={`card__footer ${className}`} {...props}>
      {children}
    </div>
  );
}));

CardFooter.displayName = 'CardFooter';

export { Card, CardImage, CardContent, CardTitle, CardDescription, CardFooter, Card as default };