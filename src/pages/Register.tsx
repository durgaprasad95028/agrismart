import { useState } from 'react'
import { Button } from '../components/Button'
import { GlassCard } from '../components/GlassCard'
import { InputField } from '../components/InputField'
import { Navbar } from '../components/Navbar'
import { validateRegistration } from '../utils/validation'
import type { LanguageCode } from '../translations'
import type { TranslationDictionary } from '../translations'

interface RegisterProps {
  language: LanguageCode
  onLanguageChange: (language: LanguageCode) => void
  onLogin: () => void
  onRegister: (values: { fullName: string; mobile: string; email: string; password: string }) => void
  translations: TranslationDictionary
}

export function Register({ language, onLanguageChange, onLogin, onRegister, translations }: RegisterProps) {
  const [fullName, setFullName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<string[]>([])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = validateRegistration({ fullName, mobile, email, password, confirmPassword })
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }
    setErrors([])
    onRegister({ fullName, mobile, email, password })
  }

  return (
    <main className="page-shell">
      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        onLogin={onLogin}
        onRegister={() => undefined}
        loginLabel={translations.login}
        registerLabel={translations.register}
      />
      <section className="centered-section" aria-labelledby="register-title">
        <GlassCard title={translations.createAccount} className="auth-card">
          <form onSubmit={handleSubmit} className="stacked-form">
            <InputField id="register-full-name" label="Full Name" value={fullName} onChange={setFullName} />
            <InputField id="register-mobile" label="Mobile Number" value={mobile} onChange={setMobile} />
            <InputField id="register-email" label="Email" type="email" value={email} onChange={setEmail} />
            <InputField id="register-password" label="Password" type="password" value={password} onChange={setPassword} />
            <InputField id="register-confirm-password" label="Confirm Password" type="password" value={confirmPassword} onChange={setConfirmPassword} />
            {errors.length > 0 ? (
              <ul className="error-list" role="alert">
                {errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            ) : null}
            <Button type="submit">Create Account</Button>
          </form>
        </GlassCard>
      </section>
    </main>
  )
}
