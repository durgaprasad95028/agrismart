interface ButtonProps {
  children: React.ReactNode
  type?: 'button' | 'submit'
  variant?: 'primary' | 'secondary'
  onClick?: () => void
  disabled?: boolean
}

export function Button({ children, type = 'button', variant = 'primary', onClick, disabled = false }: ButtonProps) {
  return (
    <button type={type} className={`action-button ${variant}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
