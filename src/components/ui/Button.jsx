const Button = ({ children, onClick, variant = 'primary', disabled, style = {}, fullWidth }) => {
  const base = {
    border: 'none',
    borderRadius: 14,
    padding: '14px 24px',
    fontSize: 15,
    fontWeight: 700,
    letterSpacing: 0.1,
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.5 : 1,
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 55%, #4f46e5 100%)',
      color: '#fff',
      boxShadow: '0 8px 24px -8px rgba(124,58,237,0.6), inset 0 1px 0 rgba(255,255,255,0.18)',
    },
    secondary: {
      background: 'var(--bg-elevated)',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-light)',
    },
    danger: {
      background: 'rgba(239,68,68,0.12)',
      color: '#ef4444',
      border: '1px solid rgba(239,68,68,0.3)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--purple-light)',
    },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`ep-btn ep-btn--${variant}`}
      style={{ ...base, ...variants[variant], ...style }}
    >
      {children}
    </button>
  );
};

export default Button;
