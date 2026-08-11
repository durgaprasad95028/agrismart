import { useState } from 'react'
import { Button } from '../components/Button'
import { GlassCard } from '../components/GlassCard'
import { InputField } from '../components/InputField'
import { Navbar } from '../components/Navbar'
import type { LanguageCode } from '../translations'
import type { TranslationDictionary } from '../translations'

interface LoginProps {
  language: LanguageCode
  onLanguageChange: (language: LanguageCode) => void
  onRegister: () => void
  onLogin: (email: string, password: string) => void
  translations: TranslationDictionary
}

export function Login({ language, onLanguageChange, onRegister, onLogin, translations }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please enter your credentials.')
      return
    }
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 400))
    onLogin(email, password)
    setIsLoading(false)
  }

  return (
    <main className="page-shell">
      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        onLogin={() => undefined}
        onRegister={onRegister}
        loginLabel={translations.login}
        registerLabel={translations.register}
      />
      <section className="centered-section" aria-labelledby="login-title">
        <GlassCard title={translations.welcomeBack} className="auth-card">
          <form onSubmit={handleSubmit} className="stacked-form">
            <InputField id="login-email" label="Email / Mobile Number" value={email} onChange={setEmail} autoComplete="email" />
            <div className="field-group">
              <label htmlFor="login-password">Password</label>
              <div className="password-row">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  aria-describedby={error ? 'login-error' : undefined}
                />
                <button type="button" className="secondary-link" onClick={() => setShowPassword((current) => !current)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {error ? (
                <p id="login-error" className="field-error" role="alert">
                  {error}
                </p>
              ) : null}
            </div>
            <div className="button-row">
              <Button type="submit" disabled={isLoading}>{isLoading ? 'Signing in...' : translations.login}</Button>
              <button type="button" className="ghost-button" onClick={() => onLogin('demo@agrismart.com', 'demo123!')}>
                Login with Demo Account
              </button>
            </div>
            <p className="helper-text">
              Don’t have an account?{' '}
              <button type="button" className="secondary-link" onClick={onRegister}>
                Register
              </button>
            </p>
          </form>
        </GlassCard>
      </section>
    </main>
  )
}
