import React, { useState } from 'react'
import './App.css'
import './index.css'
import { AuthProvider, useAuth } from './hooks/useAuth'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'

/**
 * Componente interno que maneja la lógica de navegación
 * - Si hay usuario autenticado, muestra el Dashboard
 * - Si no hay usuario, permite alternar entre Login y Register
 * @returns {JSX.Element} Interfaz principal de la aplicación
 */
function AppContent() {
  const { user } = useAuth()
  const [route, setRoute] = useState('login') // 'login' | 'register' | 'dashboard'

  // if logged in, force dashboard
  if (user) return <Dashboard />

  return (
    <div style={{ padding: 20 }}>
      <header style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 20 }}>
        <button onClick={() => setRoute('login')}>Iniciar sesión</button>
        <button onClick={() => setRoute('register')}>Registrarse</button>
      </header>

      {route === 'login' ? (
        <Login onSwitch={() => setRoute('register')} />
      ) : (
        <Register onSwitch={() => setRoute('login')} />
      )}
    </div>
  )
}

/**
 * Componente raíz de la aplicación
 * Provee el contexto de autenticación a toda la app
 * @returns {JSX.Element} Aplicación envuelta en AuthProvider
 */
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
