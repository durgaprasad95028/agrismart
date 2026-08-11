import type { LanguageCode } from '../translations'

interface NavbarProps {
  language: LanguageCode
  onLanguageChange: (language: LanguageCode) => void
  onLogin: () => void
  onRegister: () => void
  loginLabel: string
  registerLabel: string
}

export function Navbar({ language, onLanguageChange, onLogin, onRegister, loginLabel, registerLabel }: NavbarProps) {
  return (
    <nav className="topbar" aria-label="Primary navigation">
      <div className="brand">AgriSmart 🌱</div>
      <div className="topbar-actions">
        <label className="language-select" htmlFor="language-select">
          <span className="sr-only">Language</span>
          <select
            id="language-select"
            value={language}
            onChange={(event) => onLanguageChange(event.target.value as LanguageCode)}
          >
            <option value="en">English</option>
            <option value="te">తెలుగు</option>
            <option value="hi">हिंदी</option>
          </select>
        </label>
        <button type="button" className="ghost-button" onClick={onLogin}>
          {loginLabel}
        </button>
        <button type="button" className="primary-button" onClick={onRegister}>
          {registerLabel}
        </button>
      </div>
    </nav>
  )
}
