const storageKey = 'campus-demo-users'

function readUsers() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || [] } catch { return [] }
}

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 120000, hash: 'SHA-256' }, key, 256)
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, '0')).join('')
}

export async function createDemoAccount({ name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase()
  const users = readUsers()
  if (users.some(user => user.email === normalizedEmail)) throw new Error('An account with that email already exists in this browser.')
  const salt = crypto.randomUUID()
  const passwordHash = await hashPassword(password, salt)
  const user = { name: name.trim(), email: normalizedEmail, role: 'student' }
  users.push({ ...user, salt, passwordHash })
  localStorage.setItem(storageKey, JSON.stringify(users))
  return user
}

export async function signInDemoAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase()
  const record = readUsers().find(user => user.email === normalizedEmail)
  if (!record || await hashPassword(password, record.salt) !== record.passwordHash) return null
  return { name: record.name, email: record.email, role: 'student' }
}