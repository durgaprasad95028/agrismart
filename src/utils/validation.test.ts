import { describe, expect, it } from 'vitest'
import { validateRegistration, validatePassword, validateImageFile } from './validation'

describe('validateRegistration', () => {
  it('accepts a valid farmer registration payload', () => {
    const result = validateRegistration({
      fullName: 'Ravi Kumar',
      mobile: '9876543210',
      email: 'ravi@example.com',
      password: 'StrongPass123!',
      confirmPassword: 'StrongPass123!',
    })

    expect(result.isValid).toBe(true)
    expect(result.errors).toEqual([])
  })

  it('rejects mismatched passwords and invalid email', () => {
    const result = validateRegistration({
      fullName: 'Ravi',
      mobile: '123',
      email: 'not-an-email',
      password: 'weak',
      confirmPassword: 'different',
    })

    expect(result.isValid).toBe(false)
    expect(result.errors).toEqual(
      expect.arrayContaining([
        'Please enter a valid email address.',
        'Please enter a valid mobile number.',
        'Password must be at least 8 characters and include a number and symbol.',
        'Passwords do not match.',
      ]),
    )
  })
})

describe('validatePassword', () => {
  it('requires complexity', () => {
    expect(validatePassword('abc123')).toBe(false)
    expect(validatePassword('StrongPass123!')).toBe(true)
  })
})

describe('validateImageFile', () => {
  it('accepts a supported image', () => {
    const file = new File(['image'], 'leaf.png', { type: 'image/png' })
    expect(validateImageFile(file)).toEqual({ isValid: true, error: '' })
  })

  it('rejects an unsupported file type', () => {
    const file = new File(['bad'], 'document.pdf', { type: 'application/pdf' })
    expect(validateImageFile(file)).toEqual({ isValid: false, error: 'Unsupported file type.' })
  })
})
