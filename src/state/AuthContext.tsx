/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from 'react'
import { users } from '@data/users'

type AuthContextValue = {
  user: { name: string; role: string } | null
  login: (credentials: { username: string; password: string }) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const getStoredUser = () => {
  if (typeof window === 'undefined') return null
  const stored = window.localStorage.getItem('auth-user')
  if (!stored) return null
  try {
    return JSON.parse(stored) as { name: string }
  } catch {
    return null
  }
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<{ name: string; role: string } | null>(() => getStoredUser())

  const login = async ({ username, password }: { username: string; password: string }) => {
    const record = users.find((entry) => entry.username === username && entry.password === password)
    if (!record) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      return false
    }
    const payload = { name: record.name, role: record.role }
    setUser(payload)
    window.localStorage.setItem('auth-user', JSON.stringify(payload))
    await new Promise((resolve) => setTimeout(resolve, 150))
    return true
  }

  const logout = () => {
    setUser(null)
    window.localStorage.removeItem('auth-user')
  }

  const value = useMemo(() => ({ user, login, logout }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
