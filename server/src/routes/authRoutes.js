import { Router } from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { protect } from '../middleware/auth.js'

const router = Router()
const makeToken = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })
const publicUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role })

router.post('/register', async (request, response, next) => {
  try {
    const { name, email, password } = request.body
    if (!name?.trim() || !email?.trim() || !password) return next(Object.assign(new Error('Name, email and password are required.'), { status: 400 }))
    if (password.length < 6) return next(Object.assign(new Error('Password must be at least 6 characters.'), { status: 400 }))
    const user = await User.create({ name, email, password, role: 'student' })
    response.status(201).json({ user: publicUser(user), token: makeToken(user._id) })
  } catch (error) {
    if (error.code === 11000) error = Object.assign(new Error('An account with that email already exists.'), { status: 409 })
    next(error)
  }
})

router.post('/login', async (request, response, next) => {
  try {
    const email = request.body.email?.trim().toLowerCase()
    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await user.comparePassword(request.body.password || ''))) return next(Object.assign(new Error('Email or password is incorrect.'), { status: 401 }))
    response.json({ user: publicUser(user), token: makeToken(user._id) })
  } catch (error) { next(error) }
})

router.get('/me', protect, (request, response) => response.json({ user: publicUser(request.user) }))

export default router