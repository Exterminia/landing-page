'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface User {
  id: string
  email: string
  name: string
  isFirstTime: boolean
  subscriptions: Subscription[]
  sessions: Session[]
}

export interface Subscription {
  id: string
  packageType: 'basic' | 'standard' | 'premium' | 'free-vod'
  packageName: string
  price: number
  sessions: number
  sessionsUsed: number
  duration: number // in minutes
  purchasedAt: string
  expiresAt?: string
}

export interface Session {
  id: string
  subscriptionId: string
  type: 'basic' | 'standard' | 'premium' | 'free-vod'
  scheduledAt?: string
  completed: boolean
  notes?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
  subscribe: (packageType: 'basic' | 'standard' | 'premium' | 'free-vod') => void
  bookSession: (subscriptionId: string, scheduledAt: string) => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem('coaching_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const saveUser = (userData: User) => {
    setUser(userData)
    localStorage.setItem('coaching_user', JSON.stringify(userData))
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo: Check if user exists in localStorage
    const storedUsers = JSON.parse(localStorage.getItem('coaching_users') || '[]')
    const foundUser = storedUsers.find((u: any) => u.email === email && u.password === password)
    
    if (foundUser) {
      const userData: User = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        isFirstTime: foundUser.isFirstTime || false,
        subscriptions: foundUser.subscriptions || [],
        sessions: foundUser.sessions || []
      }
      saveUser(userData)
      return true
    }
    return false
  }

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    // Demo: Store user in localStorage
    const storedUsers = JSON.parse(localStorage.getItem('coaching_users') || '[]')
    
    // Check if email already exists
    if (storedUsers.some((u: any) => u.email === email)) {
      return false
    }

    const newUser = {
      id: Date.now().toString(),
      email,
      password, // In production, hash this!
      name,
      isFirstTime: true,
      subscriptions: [],
      sessions: []
    }

    storedUsers.push(newUser)
    localStorage.setItem('coaching_users', JSON.stringify(storedUsers))

    // Auto-login
    const userData: User = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      isFirstTime: true,
      subscriptions: [],
      sessions: []
    }
    saveUser(userData)
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('coaching_user')
  }

  const subscribe = (packageType: 'basic' | 'standard' | 'premium' | 'free-vod') => {
    if (!user) return

    const packages = {
      'basic': { name: 'Basic Package', price: 45, sessions: 1, duration: 30 },
      'standard': { name: 'Standard Package', price: 60, sessions: 1, duration: 60 },
      'premium': { name: 'Premium Package', price: 250, sessions: 5, duration: 60 },
      'free-vod': { name: 'Free VOD Review', price: 0, sessions: 1, duration: 30 }
    }

    const pkg = packages[packageType]
    const subscription: Subscription = {
      id: Date.now().toString(),
      packageType,
      packageName: pkg.name,
      price: pkg.price,
      sessions: pkg.sessions,
      sessionsUsed: 0,
      duration: pkg.duration,
      purchasedAt: new Date().toISOString(),
      expiresAt: packageType === 'premium' ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() : undefined
    }

    const updatedUser: User = {
      ...user,
      subscriptions: [...user.subscriptions, subscription],
      isFirstTime: packageType === 'free-vod' ? false : user.isFirstTime
    }

    // Update stored users
    const storedUsers = JSON.parse(localStorage.getItem('coaching_users') || '[]')
    const userIndex = storedUsers.findIndex((u: any) => u.id === user.id)
    if (userIndex !== -1) {
      storedUsers[userIndex] = { ...storedUsers[userIndex], ...updatedUser, password: storedUsers[userIndex].password }
      localStorage.setItem('coaching_users', JSON.stringify(storedUsers))
    }

    saveUser(updatedUser)
  }

  const bookSession = (subscriptionId: string, scheduledAt: string) => {
    if (!user) return

    const subscription = user.subscriptions.find(s => s.id === subscriptionId)
    if (!subscription || subscription.sessionsUsed >= subscription.sessions) return

    const session: Session = {
      id: Date.now().toString(),
      subscriptionId,
      type: subscription.packageType,
      scheduledAt,
      completed: false
    }

    const updatedSubscriptions = user.subscriptions.map(s => 
      s.id === subscriptionId 
        ? { ...s, sessionsUsed: s.sessionsUsed + 1 }
        : s
    )

    const updatedUser: User = {
      ...user,
      subscriptions: updatedSubscriptions,
      sessions: [...user.sessions, session]
    }

    // Update stored users
    const storedUsers = JSON.parse(localStorage.getItem('coaching_users') || '[]')
    const userIndex = storedUsers.findIndex((u: any) => u.id === user.id)
    if (userIndex !== -1) {
      storedUsers[userIndex] = { ...storedUsers[userIndex], ...updatedUser, password: storedUsers[userIndex].password }
      localStorage.setItem('coaching_users', JSON.stringify(storedUsers))
    }

    saveUser(updatedUser)
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      subscribe,
      bookSession,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
