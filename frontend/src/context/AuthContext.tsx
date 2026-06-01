import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { loginUser, registerUser } from '../services/api'
import type { LoginPayload, RegisterPayload, User } from '../types'

interface AuthContextValue {
  user: User | null
  token: string | null
  loading: boolean
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const STORAGE_KEY = 'custom_ai_chat_token'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedToken = localStorage.getItem(STORAGE_KEY)
    if (savedToken) {
      setToken(savedToken)
    }
    setLoading(false)
  }, [])

  const login = async (payload: LoginPayload) => {
    const result = await loginUser(payload)
    localStorage.setItem(STORAGE_KEY, result.access_token)
    setToken(result.access_token)
    setUser({ id: 0, email: payload.email })
  }

  const register = async (payload: RegisterPayload) => {
    await registerUser(payload)
    await login({ email: payload.email, password: payload.password })
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setToken(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, token, loading, login, register, logout }),
    [user, token, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
