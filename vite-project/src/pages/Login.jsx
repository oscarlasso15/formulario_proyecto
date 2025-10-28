import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

/**
 * Página de inicio de sesión
 * Muestra un formulario con email y contraseña
 * @param {Object} props - Propiedades del componente
 * @param {Function} props.onSwitch - Función para cambiar a la página de registro
 * @returns {JSX.Element} Formulario de login con manejo de errores
 */
export default function Login({ onSwitch }) {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')
    const res = await login(email.trim(), password)
    if (!res.ok) setError(res.error || 'Error')
  }

  return (
    <div style={{ maxWidth: 420, margin: '0 auto' }}>
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10 }}>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <div style={{ display: 'flex', gap: 10 }}>
          <button type="submit">Entrar</button>
          <button type="button" onClick={onSwitch}>Crear cuenta</button>
        </div>
        {error && <div style={{ color: 'salmon' }}>{error}</div>}
      </form>
    </div>
  )
}
