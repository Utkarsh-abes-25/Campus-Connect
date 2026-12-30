import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import authRoutes from './routes/authRoutes.js'
import portalRoutes from './routes/portalRoutes.js'
import announcementRoutes from './routes/announcementRoutes.js'
import eventRoutes from './routes/eventRoutes.js'
import materialRoutes from './routes/materialRoutes.js'
import complaintRoutes from './routes/complaintRoutes.js'

const app = express()
const uploadsDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../uploads')
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json({ limit: '1mb' }))
app.use('/uploads', express.static(uploadsDirectory, { dotfiles: 'deny', index: false }))
app.get('/api/health', (_request, response) => response.json({
  status: 'ok',
  service: 'CampusConnect API',
  database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
}))
app.use('/api/auth', authRoutes)
app.use('/api/portal', portalRoutes)
app.use('/api/announcements', announcementRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/materials', materialRoutes)
app.use('/api/complaints', complaintRoutes)
app.use((error, _request, response, _next) => {
  const status = error.status || (error.name === 'ValidationError' ? 400 : 500)
  response.status(status).json({ message: error.name === 'ValidationError' ? error.message : error.message || 'Something went wrong.' })
})

export default app