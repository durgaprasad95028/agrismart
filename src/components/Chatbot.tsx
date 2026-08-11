import { useMemo, useState } from 'react'
import type { CropAnalysisResult } from '../services/cropAnalysis'
import type { WeatherData } from '../services/weather'

interface ChatbotProps {
  analysis: CropAnalysisResult | null
  weather: WeatherData | null
  location: string
  crop: string
  soilType: string
}

export function Chatbot({ analysis, weather, location, crop, soilType }: ChatbotProps) {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: 'How can I support your crop today?',
    },
  ])
  const [draft, setDraft] = useState('')

  const context = useMemo(() => {
    return `Crop: ${crop}; Location: ${location}; Soil: ${soilType}; Weather: ${weather?.condition ?? 'N/A'}; Analysis: ${analysis?.disease ?? 'N/A'}`
  }, [analysis, crop, location, soilType, weather])

  const askAssistant = (text: string) => {
    if (!text.trim()) return
    const userMessage = { role: 'user' as const, content: text }
    const assistantReply = {
      role: 'assistant' as const,
      content: `Based on ${context}, I recommend inspecting affected leaves, monitoring moisture closely, and following validated crop-management guidance.`,
    }
    setMessages((current) => [...current, userMessage, assistantReply])
    setDraft('')
  }

  return (
    <section className="chat-panel" aria-label="AgriSmart assistant">
      <div className="chat-thread" role="log">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`chat-bubble ${message.role}`}>
            {message.content}
          </div>
        ))}
      </div>
      <form
        className="chat-input-row"
        onSubmit={(event) => {
          event.preventDefault()
          askAssistant(draft)
        }}
      >
        <label className="sr-only" htmlFor="chat-input">
          Ask the assistant
        </label>
        <input id="chat-input" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about crop health or irrigation" />
        <button type="submit" className="primary-button">Send</button>
      </form>
    </section>
  )
}
