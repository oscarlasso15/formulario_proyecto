import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

/**
 * Página de registro de nuevos usuarios
 * Muestra un formulario con nombre, email y contraseña
 * @param {Object} props - Propiedades del componente
 * @param {Function} props.onSwitch - Función para cambiar a la página de login
 * @returns {JSX.Element} Formulario de registro con manejo de errores
 */
export default function Register({ onSwitch }) {
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')
    const res = await register(name.trim(), email.trim(), password)
    if (!res.ok) setError(res.error || 'Error')
  }

  return (
    <div style={{ maxWidth: 420, margin: '0 auto' }}>
      <h2>Crear cuenta</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10 }}>
        <input placeholder="Nombre" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <div style={{ display: 'flex', gap: 10 }}>
          <button type="submit">Registrarse</button>
          <button type="button" onClick={onSwitch}>Ir a iniciar sesión</button>
        </div>
        {error && <div style={{ color: 'salmon' }}>{error}</div>}
      </form>
    </div>
  )
}
