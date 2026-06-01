export interface AIProfile {
  id: number
  owner_id: number
  name: string
  description?: string
  role?: string
  personality_type?: string
  customization?: Record<string, string>
}

export interface AICustomization {
  settings: Record<string, string>
}

export interface AIProfileCreatePayload {
  name: string
  description?: string
  role?: string
  personality_type?: string
  customization: AICustomization
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  email: string
  password: string
  full_name: string
}

export interface TokenResponse {
  access_token: string
  token_type: string
}

export interface ChatResponse {
  answer: string
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}
