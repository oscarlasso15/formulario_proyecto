import React, { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../hooks/useAuth'

/**
 * Genera una clave única para almacenar los archivos de un usuario en localStorage
 * @param {string} userEmail - Email del usuario
 * @returns {string} Clave para localStorage
 */
function storageKeyFor(userEmail) {
  return `files_${userEmail}`
}

// Categorías disponibles para clasificar archivos
const CATEGORIES = [
  { key: 'all', label: 'Archivos' },
  { key: 'documentos', label: 'Documentos' },
  { key: 'gestion', label: 'Gestión' },
  { key: 'contabilidad', label: 'Contabilidad' },
  { key: 'inventario', label: 'Inventario' },
]

/**
 * Extrae la extensión de un nombre de archivo
 * @param {string} name - Nombre del archivo
 * @returns {string} Extensión en minúsculas
 */
function ext(name) {
  const m = (name || '').split('.').pop() || ''
  return m.toLowerCase()
}

/**
 * Determina si un archivo pertenece a una categoría específica
 * basándose en su extensión y nombre
 * @param {Object} file - Objeto que representa el archivo
 * @param {string} categoryKey - Categoría a verificar
 * @returns {boolean} true si el archivo pertenece a la categoría
 */
function matchesCategory(file, categoryKey) {
  if (!categoryKey || categoryKey === 'all') return true
  const e = ext(file.name)
  if (categoryKey === 'documentos') return ['pdf', 'doc', 'docx', 'txt', 'odt', 'rtf'].includes(e)
  if (categoryKey === 'contabilidad') return ['xls', 'xlsx', 'csv'].includes(e)
  if (categoryKey === 'gestion') return ['json', 'md', 'yml', 'yaml', 'cfg'].includes(e) || (file.name || '').toLowerCase().includes('gestion')
  if (categoryKey === 'inventario') return ['csv', 'xlsx'].includes(e) || /(invent|stock|inventa)/i.test(file.name)
  return true
}

export default function FileManager() {
  const { user } = useAuth()
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const [category, setCategory] = useState('all')

  useEffect(() => {
    if (!user) return
    const key = storageKeyFor(user.email)
    try {
      const data = JSON.parse(localStorage.getItem(key) || '[]')
      setFiles(data)
    } catch (e) {
      setFiles([])
    }
  }, [user])

  const saveFiles = next => {
    if (!user) return
    const key = storageKeyFor(user.email)
    localStorage.setItem(key, JSON.stringify(next))
    setFiles(next)
  }

  const handleUpload = async e => {
    const f = e.target.files?.[0]
    if (!f) return
    setLoading(true)
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result
      const item = {
        id: Date.now() + '_' + f.name,
        name: f.name,
        size: f.size,
        type: f.type,
        dataUrl,
        uploadedAt: new Date().toISOString(),
      }
      const next = [item, ...files]
      saveFiles(next)
      setLoading(false)
    }
    reader.onerror = () => setLoading(false)
    reader.readAsDataURL(f)
    // reset input value so same file can be uploaded again if desired
    e.target.value = ''
  }

  const handleDelete = id => {
    const next = files.filter(f => f.id !== id)
    saveFiles(next)
  }

  const handleDownload = file => {
    const a = document.createElement('a')
    a.href = file.dataUrl
    a.download = file.name
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const filtered = useMemo(() => files.filter(f => matchesCategory(f, category)), [files, category])

  return (
    <section style={{ marginTop: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {CATEGORIES.map(c => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={category === c.key ? 'btn-primary' : ''}
              style={{ minWidth: 100 }}
            >
              {c.label}
            </button>
          ))}
        </div>

        <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
          <input type="file" onChange={handleUpload} />
        </label>
      </div>

      {loading && <div style={{ marginTop: 8 }}>Subiendo...</div>}

      <div style={{ marginTop: 12 }}>
        {filtered.length === 0 ? (
          <div style={{ color: 'var(--muted)' }}>No hay archivos en esta categoría</div>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {filtered.map(f => (
              <li key={f.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{f.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{new Date(f.uploadedAt).toLocaleString()} • {Math.round(f.size / 1024)} KB</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => handleDownload(f)}>Descargar</button>
                  <button onClick={() => handleDelete(f.id)}>Eliminar</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
