import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export interface SurveyPayload {
  user_id: string
  phq9: number[]
  gad7: number[]
  sleep_hours: number
  free_text: string
}

export interface SurveyResponse {
  id: string
  user_id: string
  phq9: number[]
  gad7: number[]
  sleep_hours: number
  free_text: string
  risk_score: number | null
  risk_category: 'low' | 'moderate' | 'high' | null
  risk_reasons: string[] | null
  created_at: string
  risk: {
    score: number
    category: 'low' | 'moderate' | 'high'
    reasons: string[]
  }
}

export interface RegisterPayload {
  email: string
  password: string
}

export interface RegisterResponse {
  access_token: string
  token_type: string
  user_id?: string
}

