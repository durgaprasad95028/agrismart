import { Button } from '../components/Button'
import { GlassCard } from '../components/GlassCard'
import { Navbar } from '../components/Navbar'
import type { LanguageCode } from '../translations'
import type { TranslationDictionary } from '../translations'

interface LandingProps {
  language: LanguageCode
  onLanguageChange: (language: LanguageCode) => void
  onLogin: () => void
  onRegister: () => void
  onStart: () => void
  translations: TranslationDictionary
}

export function Landing({ language, onLanguageChange, onLogin, onRegister, onStart, translations }: LandingProps) {
  return (
    <main className="page-shell">
      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        onLogin={onLogin}
        onRegister={onRegister}
        loginLabel={translations.login}
        registerLabel={translations.register}
      />
      <section className="hero-section" aria-labelledby="landing-heading">
        <GlassCard className="hero-card">
          <p className="eyebrow">AI-powered smart farming</p>
          <h1 id="landing-heading">{translations.landingTitle}</h1>
          <p className="hero-description">{translations.landingSubtitle}</p>
          <div className="hero-actions">
            <Button onClick={onStart}>{translations.getStarted}</Button>
            <button type="button" className="ghost-button secondary" onClick={onRegister}>
              {translations.explore}
            </button>
          </div>
          <div className="feature-grid" aria-label="Core features">
            <div className="feature-pill">🌱 Crop Health</div>
            <div className="feature-pill">🌦 Weather Intelligence</div>
            <div className="feature-pill">💧 Soil Monitoring</div>
            <div className="feature-pill">🤖 AI Farming Assistant</div>
          </div>
        </GlassCard>
      </section>
    </main>
  )
}
