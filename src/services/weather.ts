export interface WeatherData {
  temperature: number
  humidity: number
  rainProbability: number
  windSpeed: number
  condition: string
  insight: string
}

export async function getWeatherData(location: string): Promise<WeatherData> {
  const sampleWeather: WeatherData = {
    temperature: 32,
    humidity: 78,
    rainProbability: 70,
    windSpeed: 14,
    condition: 'Warm and humid',
    insight: 'Warm and humid conditions detected. Monitor soil moisture and crop disease risk.',
  }

  if (import.meta.env.VITE_USE_DEMO_MODE === 'true') {
    return sampleWeather
  }

  try {
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY
    if (!apiKey) {
      return sampleWeather
    }

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${apiKey}&units=metric`,
    )

    if (!response.ok) {
      throw new Error('Weather unavailable')
    }

    const payload = await response.json()
    return {
      temperature: Math.round(payload.main.temp),
      humidity: payload.main.humidity,
      rainProbability: Math.min(100, Math.max(0, Math.round(payload.clouds?.all ?? 0))),
      windSpeed: Math.round(payload.wind?.speed ?? 0),
      condition: payload.weather?.[0]?.main ?? 'Clear',
      insight: `Conditions for ${location} suggest ${payload.weather?.[0]?.description ?? 'mild weather'}.`,
    }
  } catch {
    return sampleWeather
  }
}
