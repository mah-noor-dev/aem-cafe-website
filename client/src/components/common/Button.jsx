const Button = ({ children, variant = 'primary', size = 'md', onClick, type = 'button', disabled = false, fullWidth = false, style = {} }) => {
  const baseStyle = {
    padding: size === 'sm' ? '8px 20px' : size === 'lg' ? '14px 32px' : '10px 28px',
    borderRadius: 25,
    fontWeight: 500,
    fontSize: size === 'sm' ? '0.85rem' : size === 'lg' ? '1.05rem' : '0.95rem',
    transition: 'all 0.3s ease',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    width: fullWidth ? '100%' : 'auto',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    border: 'none',
    ...style,
  }

  const variants = {
    primary: {
      background: 'var(--primary-accent)',
      color: '#fff',
      boxShadow: '0 4px 15px rgba(91, 117, 83, 0.3)',
    },
    secondary: {
      background: 'var(--secondary-accent)',
      color: '#fff',
      boxShadow: '0 4px 15px rgba(74, 55, 40, 0.3)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--primary-accent)',
      border: '2px solid var(--primary-accent)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-dark)',
    },
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...baseStyle, ...variants[variant] }}
      onMouseEnter={(e) => {
        if (!disabled) {
          if (variant === 'outline') {
            e.target.style.background = 'var(--primary-accent)'
            e.target.style.color = '#fff'
          } else if (variant !== 'ghost') {
            e.target.style.transform = 'translateY(-2px)'
            e.target.style.boxShadow = '0 6px 20px rgba(91, 117, 83, 0.4)'
          }
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          if (variant === 'outline') {
            e.target.style.background = 'transparent'
            e.target.style.color = 'var(--primary-accent)'
          } else if (variant !== 'ghost') {
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = '0 4px 15px rgba(91, 117, 83, 0.3)'
          }
        }
      }}
    >
      {children}
    </button>
  )
}

export default Button