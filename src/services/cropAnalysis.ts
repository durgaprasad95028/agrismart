export interface CropAnalysisResult {
  crop: string
  disease: string
  confidence: number
  riskLevel: 'Low' | 'Moderate' | 'High'
  weather: number
  soilMoisture: number
  recommendation: string
  isDemo: boolean
}

export async function getCropAnalysis(imageFile?: File): Promise<CropAnalysisResult> {
  if (import.meta.env.VITE_USE_DEMO_MODE === 'true') {
    return {
      crop: 'Tomato',
      disease: 'Possible Early Blight',
      confidence: 87,
      riskLevel: 'High',
      weather: 70,
      soilMoisture: 35,
      recommendation:
        'The uploaded image shows symptoms consistent with a possible fungal disease. Inspect affected leaves closely and follow validated local agricultural guidance.',
      isDemo: true,
    }
  }

  if (!imageFile) {
    throw new Error('No image supplied for analysis.')
  }

  // Placeholder for a real AI service integration.
  return {
    crop: 'Tomato',
    disease: 'Possible Early Blight',
    confidence: 84,
    riskLevel: 'Moderate',
    weather: 65,
    soilMoisture: 40,
    recommendation:
      'A preliminary AI-assisted assessment suggests a crop stress pattern. Confirm with an agronomist if symptoms spread quickly.',
    isDemo: false,
  }
}
