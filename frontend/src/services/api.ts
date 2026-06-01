import type { AIProfile, AIProfileCreatePayload, ChatResponse, LoginPayload, RegisterPayload, TokenResponse } from '../types'

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

function getAuthHeaders(token?: string | null) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  return headers
}

async function fetchJson<T>(path: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE}${path}`, options)
  if (!response.ok) {
    const error = await response.text()
    throw new Error(error || 'Error en la solicitud')
  }
  return response.json() as Promise<T>
}

export async function loginUser(payload: LoginPayload): Promise<TokenResponse> {
  return fetchJson<TokenResponse>('/api/v1/auth/login', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  })
}

export async function registerUser(payload: RegisterPayload): Promise<void> {
  await fetchJson<void>('/api/v1/auth/register', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  })
}

export async function fetchAIProfiles(token?: string | null): Promise<AIProfile[]> {
  return fetchJson<AIProfile[]>('/api/v1/ais', {
    method: 'GET',
    headers: getAuthHeaders(token),
  })
}

export async function fetchAIProfile(aiId: number, token?: string | null): Promise<AIProfile> {
  return fetchJson<AIProfile>(`/api/v1/ais/${aiId}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  })
}

export async function createAIProfile(payload: AIProfileCreatePayload, token?: string | null): Promise<AIProfile> {
  return fetchJson<AIProfile>('/api/v1/ais', {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(payload),
  })
}

export async function sendChatMessage(aiId: number, message: string, token?: string | null): Promise<ChatResponse> {
  return fetchJson<ChatResponse>(`/api/v1/chat/${aiId}`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify({ message }),
  })
}
