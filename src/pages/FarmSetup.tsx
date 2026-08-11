import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { GlassCard } from '../components/GlassCard'
import { InputField } from '../components/InputField'
import { Navbar } from '../components/Navbar'
import { getWeatherData } from '../services/weather'
import type { LanguageCode } from '../translations'
import type { TranslationDictionary } from '../translations'

interface FarmSetupProps {
  language: LanguageCode
  onLanguageChange: (language: LanguageCode) => void
  onContinue: (farmData: FarmData) => void
  translations: TranslationDictionary
}

export interface FarmData {
  farmerName: string
  farmLocation: string
  farmArea: string
  soilType: string
  soilPh: string
  currentCrop: string
  cropVariety: string
  sowingDate: string
  growthStage: string
}

export function FarmSetup({ language, onLanguageChange, onContinue, translations }: FarmSetupProps) {
  const [form, setForm] = useState<FarmData>({
    farmerName: 'Ravi Kumar',
    farmLocation: 'Guntur',
    farmArea: '2 acres',
    soilType: 'Loamy',
    soilPh: '6.5',
    currentCrop: 'Tomato',
    cropVariety: 'Hybrid',
    sowingDate: '2026-07-01',
    growthStage: 'Flowering',
  })
  const [weather, setWeather] = useState<Awaited<ReturnType<typeof getWeatherData>> | null>(null)
  const [weatherError, setWeatherError] = useState('')

  useEffect(() => {
    const loadWeather = async () => {
      try {
        const data = await getWeatherData(form.farmLocation)
        setWeather(data)
      } catch {
        setWeatherError(translations.weatherUnavailable)
      }
    }

    void loadWeather()
  }, [form.farmLocation, translations.weatherUnavailable])

  const handleChange = (field: keyof FarmData, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleLocation = () => {
    if (!navigator.geolocation) {
      setWeatherError(translations.weatherUnavailable)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async () => {
        setForm((current) => ({ ...current, farmLocation: 'Guntur' }))
        const data = await getWeatherData('Guntur')
        setWeather(data)
      },
      () => {
        setWeatherError(translations.locationDenied)
      },
    )
  }

  return (
    <main className="page-shell">
      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        onLogin={() => undefined}
        onRegister={() => undefined}
        loginLabel={translations.login}
        registerLabel={translations.register}
      />
      <section className="centered-section" aria-labelledby="farm-title">
        <GlassCard title={translations.setUpFarm} className="auth-card">
          <form className="stacked-form">
            <InputField id="farmer-name" label="Farmer Name" value={form.farmerName} onChange={(value) => handleChange('farmerName', value)} />
            <InputField id="farm-location" label="Farm Location" value={form.farmLocation} onChange={(value) => handleChange('farmLocation', value)} />
            <InputField id="farm-area" label="Farm Area" value={form.farmArea} onChange={(value) => handleChange('farmArea', value)} />
            <InputField id="soil-type" label="Soil Type" value={form.soilType} onChange={(value) => handleChange('soilType', value)} />
            <InputField id="soil-ph" label="Soil pH" value={form.soilPh} onChange={(value) => handleChange('soilPh', value)} />
            <InputField id="current-crop" label="Current Crop" value={form.currentCrop} onChange={(value) => handleChange('currentCrop', value)} />
            <InputField id="crop-variety" label="Crop Variety" value={form.cropVariety} onChange={(value) => handleChange('cropVariety', value)} />
            <InputField id="sowing-date" label="Sowing Date" type="date" value={form.sowingDate} onChange={(value) => handleChange('sowingDate', value)} />
            <InputField id="growth-stage" label="Crop Growth Stage" value={form.growthStage} onChange={(value) => handleChange('growthStage', value)} />
            <div className="button-row">
              <Button onClick={() => onContinue(form)}>{translations.useMyLocation}</Button>
              <button type="button" className="ghost-button" onClick={handleLocation}>
                {translations.useMyLocation}
              </button>
            </div>
            {weather ? (
              <GlassCard title="Current Conditions" className="weather-card">
                <p>🌡 Temperature: {weather.temperature}°C</p>
                <p>💧 Humidity: {weather.humidity}%</p>
                <p>🌧 Rain Probability: {weather.rainProbability}%</p>
                <p>💨 Wind Speed: {weather.windSpeed} km/h</p>
                <p>☀️ Weather Condition: {weather.condition}</p>
                <p className="climate-insight">Climate Insight: {weather.insight}</p>
              </GlassCard>
            ) : null}
            {weatherError ? <p className="field-error" role="alert">{weatherError}</p> : null}
          </form>
        </GlassCard>
      </section>
    </main>
  )
}
