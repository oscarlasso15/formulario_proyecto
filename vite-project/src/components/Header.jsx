import React, { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth'

/**
 * Componente Header que muestra:
 * - Título de la aplicación
 * - Fecha y hora actual (actualizada cada segundo)
 * - Email del usuario actual
 * - Botón para cerrar sesión
 */
export default function Header() {
  const { user, logout } = useAuth()
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <strong>Gestor de archivos</strong>
        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{now.toLocaleDateString()} • {now.toLocaleTimeString()}</div>
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ opacity: 0.9 }}>{user?.email}</div>
        <button onClick={logout}>Cerrar sesión</button>
      </div>
    </header>
  )
}
