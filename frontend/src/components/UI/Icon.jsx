import { memo, isValidElement, cloneElement } from 'react';

const icons = {
  chevronDown: <path d="M6 9l6 6 6-6" />,
  chevronRight: <path d="M9 18l6-6-6-6" />,
  chevronLeft: <path d="M15 18l-6-6 6-6" />,
  menu: <><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>,
  close: <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>,
  arrowRight: <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>,
  arrowLeft: <><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></>,
  // ... other icons would follow the same pattern
};

const Icon = memo(function Icon({
  name,
  size = 'md',
  color = 'inherit',
  className = '',
  ariaLabel,
  ...props
}) {
  const path = icons[name];

  if (!path) return null;

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-10 h-10',
  };

  const colorClasses = {
    primary: 'text-navy',
    teal: 'text-teal',
    amber: 'text-amber',
    white: 'text-white',
    muted: 'text-muted',
    inherit: 'text-inherit',
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${sizeClasses[size]} ${colorClasses[color]} ${className}`}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
      {...props}
    >
      {path}
    </svg>
  );
});

Icon.displayName = 'Icon';

export { Icon, Icon as default };