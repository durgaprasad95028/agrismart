import { useMemo, useState } from 'react'
import './App.css'
import { Landing } from './pages/Landing'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { FarmSetup, type FarmData } from './pages/FarmSetup'
import { CropUpload } from './pages/CropUpload'
import { AnalysisLoading } from './pages/AnalysisLoading'
import { Results } from './pages/Results'
import { getTranslation, type LanguageCode } from './translations'
import { getCropAnalysis, type CropAnalysisResult } from './services/cropAnalysis'
import { getWeatherData, type WeatherData } from './services/weather'

type Screen = 'landing' | 'login' | 'register' | 'farm' | 'upload' | 'loading' | 'results'

function App() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [language, setLanguage] = useState<LanguageCode>('en')
  const [farmData, setFarmData] = useState<FarmData | null>(null)
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [analysis, setAnalysis] = useState<CropAnalysisResult | null>(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const translations = useMemo(() => getTranslation(language), [language])

  const handleLogin = async (_email: string, _password: string) => {
    setIsAuthenticated(true)
    setScreen('farm')
  }

  const handleRegister = async (_values: { fullName: string; mobile: string; email: string; password: string }) => {
    setIsAuthenticated(true)
    setScreen('farm')
  }

  const handleFarmContinue = async (data: FarmData) => {
    setFarmData(data)
    const nextWeather = await getWeatherData(data.farmLocation)
    setWeather(nextWeather)
    setScreen('upload')
  }

  const handleAnalyze = async (file: File) => {
    const objectUrl = URL.createObjectURL(file)
    setPreviewUrl(objectUrl)
    setScreen('loading')
    const result = await getCropAnalysis(file)
    setAnalysis(result)
  }

  const handleLoadingComplete = async () => {
    setScreen('results')
  }

  const renderScreen = () => {
    if (screen === 'landing') {
      return (
        <Landing
          language={language}
          onLanguageChange={setLanguage}
          onLogin={() => setScreen('login')}
          onRegister={() => setScreen('register')}
          onStart={() => setScreen(isAuthenticated ? 'farm' : 'login')}
          translations={translations}
        />
      )
    }

    if (screen === 'login') {
      return (
        <Login
          language={language}
          onLanguageChange={setLanguage}
          onRegister={() => setScreen('register')}
          onLogin={handleLogin}
          translations={translations}
        />
      )
    }

    if (screen === 'register') {
      return (
        <Register
          language={language}
          onLanguageChange={setLanguage}
          onLogin={() => setScreen('login')}
          onRegister={handleRegister}
          translations={translations}
        />
      )
    }

    if (screen === 'farm') {
      return (
        <FarmSetup
          language={language}
          onLanguageChange={setLanguage}
          onContinue={handleFarmContinue}
          translations={translations}
        />
      )
    }

    if (screen === 'upload') {
      return (
        <CropUpload
          language={language}
          onLanguageChange={setLanguage}
          onAnalyze={handleAnalyze}
          translations={translations}
        />
      )
    }

    if (screen === 'loading') {
      return (
        <AnalysisLoading
          language={language}
          onLanguageChange={setLanguage}
          imagePreview={previewUrl}
          onComplete={handleLoadingComplete}
        />
      )
    }

    return (
      <Results
        language={language}
        onLanguageChange={setLanguage}
        analysis={analysis}
        weather={weather}
        location={farmData?.farmLocation ?? 'Guntur'}
        crop={farmData?.currentCrop ?? 'Tomato'}
        soilType={farmData?.soilType ?? 'Loamy'}
        translations={translations}
      />
    )
  }

  return <div className="app-shell">{renderScreen()}</div>
}

export default App
