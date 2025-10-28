import React, { createContext, useContext, useEffect, useState } from 'react'
import * as authService from '../services/authService'

/**
 * Contexto para compartir el estado de autenticación
 * @type {React.Context}
 */
const AuthContext = createContext(null)

/**
 * Proveedor de autenticación que gestiona el estado del usuario
 * y proporciona métodos para login/register/logout
 * @param {Object} props - Propiedades del componente
 * @param {React.ReactNode} props.children - Componentes hijos
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(authService.getCurrentUser())

  useEffect(() => {
    // keep user in sync with authService (localStorage)
    const onStorage = () => setUser(authService.getCurrentUser())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const login = async (email, password) => {
    const result = await authService.login(email, password)
    setUser(result.user)
    return result
  }

  const register = async (name, email, password) => {
    const result = await authService.register(name, email, password)
    setUser(result.user)
    return result
  }

  const logout = () => {
    authService.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * Hook personalizado para acceder al contexto de autenticación
 * @returns {Object} Objeto con user, login, register y logout
 * @throws {Error} Si se usa fuera de AuthProvider
 */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
