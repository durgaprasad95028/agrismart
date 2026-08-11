import { useEffect, useState } from 'react'
import { GlassCard } from '../components/GlassCard'
import { Navbar } from '../components/Navbar'
import type { LanguageCode } from '../translations'

interface AnalysisLoadingProps {
  language: LanguageCode
  onLanguageChange: (language: LanguageCode) => void
  imagePreview: string
  onComplete: () => void
}

export function AnalysisLoading({ language, onLanguageChange, imagePreview, onComplete }: AnalysisLoadingProps) {
  const [step, setStep] = useState(0)
  const steps = [
    'Processing crop image',
    'Identifying crop',
    'Checking disease symptoms',
    'Analyzing soil conditions',
    'Checking weather conditions',
    'Assessing climate risk',
    'Generating recommendation...',
  ]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((current) => {
        if (current >= steps.length - 1) {
          window.clearInterval(timer)
          onComplete()
          return current
        }
        return current + 1
      })
    }, 500)

    return () => window.clearInterval(timer)
  }, [onComplete, steps.length])

  return (
    <main className="page-shell">
      <Navbar language={language} onLanguageChange={onLanguageChange} onLogin={() => undefined} onRegister={() => undefined} loginLabel="Login" registerLabel="Register" />
      <section className="centered-section" aria-labelledby="loading-title">
        <GlassCard title="Analyzing Your Crop..." className="auth-card">
          {imagePreview ? <img src={imagePreview} alt="Crop under analysis" className="preview-image" /> : null}
          <ul className="step-list">
            {steps.map((item, index) => (
              <li key={item} className={index <= step ? 'completed' : ''}>
                {index <= step ? '✓' : '⏳'} {item}
              </li>
            ))}
          </ul>
        </GlassCard>
      </section>
    </main>
  )
}
