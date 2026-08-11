import { Chatbot } from '../components/Chatbot'
import { GlassCard } from '../components/GlassCard'
import { Navbar } from '../components/Navbar'
import type { CropAnalysisResult } from '../services/cropAnalysis'
import type { WeatherData } from '../services/weather'
import type { LanguageCode } from '../translations'
import type { TranslationDictionary } from '../translations'

interface ResultsProps {
  language: LanguageCode
  onLanguageChange: (language: LanguageCode) => void
  analysis: CropAnalysisResult | null
  weather: WeatherData | null
  location: string
  crop: string
  soilType: string
  translations: TranslationDictionary
}

export function Results({ language, onLanguageChange, analysis, weather, location, crop, soilType, translations }: ResultsProps) {
  return (
    <main className="page-shell">
      <Navbar language={language} onLanguageChange={onLanguageChange} onLogin={() => undefined} onRegister={() => undefined} loginLabel={translations.login} registerLabel={translations.register} />
      <section className="results-layout" aria-labelledby="results-title">
        <GlassCard title={translations.analysisResults} className="results-card">
          <div className="results-grid">
            <div className="metric-card">
              <h3>Crop</h3>
              <p>🌱 {analysis?.crop ?? crop}</p>
            </div>
            <div className="metric-card">
              <h3>Disease Analysis</h3>
              <p>🦠 {analysis?.disease ?? 'Possible stress pattern'}</p>
            </div>
            <div className="metric-card">
              <h3>Confidence</h3>
              <p>{analysis?.confidence ?? 87}%</p>
            </div>
            <div className="metric-card">
              <h3>Risk Level</h3>
              <p>🔴 {analysis?.riskLevel ?? 'High'} Risk</p>
            </div>
            <div className="metric-card">
              <h3>Weather</h3>
              <p>🌦 Rain probability: {analysis?.weather ?? weather?.rainProbability ?? 70}%</p>
            </div>
            <div className="metric-card">
              <h3>Soil</h3>
              <p>💧 Soil moisture: {analysis?.soilMoisture ?? 35}%</p>
            </div>
          </div>
          <GlassCard title="🤖 AgriSmart Recommendation" className="recommendation-card">
            <p>
              {analysis?.recommendation ?? 'Inspect the crop closely and follow validated local agricultural guidance.'}
            </p>
            <p className="assistant-note">AI-assisted assessment. Confirm findings with a local agronomist when symptoms are severe.</p>
          </GlassCard>
        </GlassCard>
        <GlassCard title={translations.aiAssistant} className="chat-card">
          <Chatbot analysis={analysis} weather={weather} location={location} crop={crop} soilType={soilType} />
        </GlassCard>
      </section>
    </main>
  )
}
