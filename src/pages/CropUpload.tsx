import { useMemo, useState } from 'react'
import { Button } from '../components/Button'
import { GlassCard } from '../components/GlassCard'
import { Navbar } from '../components/Navbar'
import { validateImageFile } from '../utils/validation'
import type { LanguageCode } from '../translations'
import type { TranslationDictionary } from '../translations'

interface CropUploadProps {
  language: LanguageCode
  onLanguageChange: (language: LanguageCode) => void
  onAnalyze: (file: File) => void
  translations: TranslationDictionary
}

export function CropUpload({ language, onLanguageChange, onAnalyze, translations }: CropUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>('')
  const [error, setError] = useState('')

  const imagePreview = useMemo(() => previewUrl, [previewUrl])

  const handleFileSelection = (file: File | null) => {
    if (!file) return
    const validation = validateImageFile(file)
    if (!validation.isValid) {
      setError(validation.error)
      return
    }
    setError('')
    setSelectedFile(file)
    const objectUrl = URL.createObjectURL(file)
    setPreviewUrl(objectUrl)
  }

  const handleSubmit = () => {
    if (!selectedFile) {
      setError('Please choose an image before analyzing.')
      return
    }
    onAnalyze(selectedFile)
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
      <section className="centered-section" aria-labelledby="upload-title">
        <GlassCard title={translations.analyzeCrop} className="auth-card">
          <p className="hero-description">{translations.uploadSubtitle}</p>
          <label className="upload-box" htmlFor="crop-upload">
            <input
              id="crop-upload"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => handleFileSelection(event.target.files?.[0] ?? null)}
            />
            <span>Upload Image</span>
          </label>
          {imagePreview ? <img src={imagePreview} alt="Uploaded crop preview" className="preview-image" /> : null}
          {error ? <p className="field-error" role="alert">{error}</p> : null}
          <Button onClick={handleSubmit}>Analyze Crop</Button>
        </GlassCard>
      </section>
    </main>
  )
}
