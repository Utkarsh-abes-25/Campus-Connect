const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
export const assetUrl = path => path?.startsWith('/') ? `${API.replace(/\/api$/, '')}${path}` : path

export async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const response = await fetch(`${API}${path}`, {
    method,
    headers: { ...(body instanceof FormData ? {} : { 'Content-Type': 'application/json' }), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...(body ? { body: body instanceof FormData ? body : JSON.stringify(body) } : {}),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'The request could not be completed.')
  return data
}

export async function loadPortal(token) {
  return apiRequest('/portal', { token })
}