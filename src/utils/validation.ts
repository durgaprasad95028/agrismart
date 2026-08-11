export interface RegistrationFormValues {
  fullName: string
  mobile: string
  email: string
  password: string
  confirmPassword: string
}

export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

export function validateRegistration(values: RegistrationFormValues): ValidationResult {
  const errors: string[] = []

  if (!values.fullName.trim()) {
    errors.push('Full name is required.')
  }

  if (!/^\d{10}$/.test(values.mobile.trim())) {
    errors.push('Please enter a valid mobile number.')
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.push('Please enter a valid email address.')
  }

  if (!validatePassword(values.password)) {
    errors.push('Password must be at least 8 characters and include a number and symbol.')
  }

  if (values.password !== values.confirmPassword) {
    errors.push('Passwords do not match.')
  }

  return { isValid: errors.length === 0, errors }
}

export function validatePassword(password: string): boolean {
  return password.length >= 8 && /\d/.test(password) && /[^A-Za-z0-9]/.test(password)
}

export interface ImageValidationResult {
  isValid: boolean
  error: string
}

export function validateImageFile(file: File): ImageValidationResult {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
  const maxSizeBytes = 5 * 1024 * 1024

  if (!allowedTypes.includes(file.type)) {
    return { isValid: false, error: 'Unsupported file type.' }
  }

  if (file.size > maxSizeBytes) {
    return { isValid: false, error: 'File size must be 5MB or less.' }
  }

  return { isValid: true, error: '' }
}
