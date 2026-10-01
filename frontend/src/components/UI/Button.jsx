import { memo } from 'react'

const Button = memo(
  ({
    type = 'button',
    label,
    className = '',
    onClick,
    loading = false,
    disabled = false,
    children,
    ...props
  }) => {
    const isDisabled = disabled || loading

    return (
      <button
        type={type}
        className={className}
        onClick={onClick}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        {...props}
      >
        {loading ? 'Loading...' : children || label}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button