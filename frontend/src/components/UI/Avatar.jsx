import { memo, forwardRef } from 'react';

/**
 * Reusable Avatar Component
 * Supports custom size, initials fallback, and custom className
 */
const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-12 h-12 text-sm',
  lg: 'w-16 h-16 text-base',
  xl: 'w-20 h-20 text-lg',
};

const Avatar = memo(forwardRef(function Avatar({
  avatar,
  name,
  size = 'md',
  className = '',
  
  alt,
  ...props
}, ref) {

  console.log(avatar)
  const initials = name
    ? name.split(' ').map((word) => word[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <div
      ref={ref}
      className={`inline-flex items-center justify-center rounded-full bg-teal/10 text-teal font-semibold overflow-hidden ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {avatar? (
        <img
          src={avatar}
          alt={alt || name || 'Avatar'}
          className="w-full h-full object-cover"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}));

Avatar.displayName = 'Avatar';

export default Avatar;