/**
 * Servicio de autenticación simulado usando localStorage
 * NOTA: Este es un servicio de demostración, NO usar en producción
 */

// Claves para almacenar datos en localStorage
const USERS_KEY = 'app_users_v1' // Lista de usuarios registrados
const AUTH_KEY = 'app_auth_v1'   // Datos de la sesión actual

/**
 * Lee la lista de usuarios desde localStorage
 * @returns {Array} Lista de usuarios o array vacío si hay error
 */
function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch (e) {
    return []
  }
}

/**
 * Guarda la lista de usuarios en localStorage
 * @param {Array} users - Lista actualizada de usuarios
 */
function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

/**
 * Registra un nuevo usuario en el sistema
 * @param {string} name - Nombre del usuario
 * @param {string} email - Email (identificador único)
 * @param {string} password - Contraseña
 * @returns {Object} Resultado con ok=true/false y datos del usuario/error
 */
export async function register(name, email, password) {
  const users = readUsers()
  if (users.find(u => u.email === email)) {
    return { ok: false, error: 'El email ya está registrado' }
  }
  const user = { id: Date.now(), name, email }
  users.push({ ...user, password })
  writeUsers(users)
  const token = 'tok_' + btoa(email + ':' + Date.now())
  localStorage.setItem(AUTH_KEY, JSON.stringify({ token, user }))
  return { ok: true, user, token }
}

/**
 * Inicia sesión con email y contraseña
 * @param {string} email - Email del usuario
 * @param {string} password - Contraseña
 * @returns {Object} Resultado con ok=true/false y datos del usuario/error
 */
export async function login(email, password) {
  const users = readUsers()
  const found = users.find(u => u.email === email && u.password === password)
  if (!found) return { ok: false, error: 'Credenciales inválidas' }
  const { password: _p, ...user } = found
  const token = 'tok_' + btoa(email + ':' + Date.now())
  localStorage.setItem(AUTH_KEY, JSON.stringify({ token, user }))
  return { ok: true, user, token }
}

/**
 * Cierra la sesión actual eliminando los datos de AUTH_KEY
 */
export function logout() {
  localStorage.removeItem(AUTH_KEY)
}

/**
 * Obtiene los datos del usuario actualmente autenticado
 * @returns {Object|null} Datos del usuario o null si no hay sesión
 */
export function getCurrentUser() {
  try {
    const auth = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null')
    return auth ? auth.user : null
  } catch (e) {
    return null
  }
}
