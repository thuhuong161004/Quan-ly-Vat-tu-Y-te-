'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, mockUsers } from './mock-data'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string, role: string, department: string) => Promise<void>
  logout: () => void
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check for stored session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Failed to parse stored user:', error)
        localStorage.removeItem('user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Find user with matching credentials
      const foundUser = mockUsers.find((u) => u.email === email && u.password === password)

      if (!foundUser) {
        throw new Error('Email hoặc mật khẩu không chính xác')
      }

      // Don't store password in localStorage
      const userToStore = { ...foundUser }
      delete (userToStore as any).password

      setUser(userToStore)
      localStorage.setItem('user', JSON.stringify(userToStore))
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (name: string, email: string, password: string, role: string, department: string) => {
    setIsLoading(true)
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Check if user already exists
      if (mockUsers.some((u) => u.email === email)) {
        throw new Error('Email này đã được đăng ký')
      }

      // Create new user
      const newUser: User = {
        id: String(mockUsers.length + 1),
        name,
        email,
        password,
        role: role as any,
        department,
        phone: '',
      }

      // In a real app, this would be saved to database
      mockUsers.push(newUser)

      // Auto-login after registration
      const userToStore = { ...newUser }
      delete (userToStore as any).password

      setUser(userToStore)
      localStorage.setItem('user', JSON.stringify(userToStore))
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const changePassword = async (currentPassword: string, newPassword: string) => {
    setIsLoading(true)
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      if (!user) {
        throw new Error('Vui lòng đăng nhập để thay đổi mật khẩu')
      }

      // Find current user in mock data
      const currentUser = mockUsers.find((u) => u.id === user.id)

      if (!currentUser) {
        throw new Error('Không tìm thấy thông tin người dùng')
      }

      // Verify current password
      if (currentUser.password !== currentPassword) {
        throw new Error('Mật khẩu hiện tại không chính xác')
      }

      // Validate new password
      if (newPassword.length < 6) {
        throw new Error('Mật khẩu mới phải có ít nhất 6 ký tự')
      }

      if (newPassword === currentPassword) {
        throw new Error('Mật khẩu mới phải khác mật khẩu hiện tại')
      }

      // Update password in mock data
      const userIndex = mockUsers.findIndex((u) => u.id === user.id)
      if (userIndex !== -1) {
        mockUsers[userIndex].password = newPassword
      }

    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        changePassword,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
