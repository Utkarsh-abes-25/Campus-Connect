import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export async function protect(request, _response, next) {
  try {
    const token = request.headers.authorization?.startsWith('Bearer ')
      ? request.headers.authorization.slice(7)
      : ''
    if (!token) return next(Object.assign(new Error('Please sign in to continue.'), { status: 401 }))
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    request.user = await User.findById(payload.id).select('-password')
    if (!request.user) return next(Object.assign(new Error('Account not found.'), { status: 401 }))
    next()
  } catch {
    next(Object.assign(new Error('Your session is invalid or expired. Please sign in again.'), { status: 401 }))
  }
}

export function requireAdmin(request, _response, next) {
  if (request.user?.role !== 'admin') return next(Object.assign(new Error('Administrator access is required.'), { status: 403 }))
  next()
}