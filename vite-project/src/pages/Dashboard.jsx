import React from 'react'
import { useAuth } from '../hooks/useAuth'
import Header from '../components/Header'
import FileManager from '../components/FileManager'

/**
 * Página principal del dashboard
 * Muestra:
 * - Header con información del usuario y logout
 * - Mensaje de bienvenida personalizado
 * - Gestor de archivos con categorías
 * @returns {JSX.Element} Dashboard completo de la aplicación
 */
export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div style={{ padding: 20 }}>
      <Header />
      <main style={{ marginTop: 20 }}>
        <h2>Bienvenido{user?.name ? `, ${user.name}` : ''}</h2>
        <FileManager />
      </main>
    </div>
  )
}
