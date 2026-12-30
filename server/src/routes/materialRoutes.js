import { Router } from 'express'
import { randomUUID } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { dirname, extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import multer from 'multer'
import Material from '../models/Material.js'
import { protect, requireAdmin } from '../middleware/auth.js'

const router = Router()
const uploadsDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../../uploads')
const allowedExtensions = new Set(['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.txt'])
mkdirSync(uploadsDirectory, { recursive: true })
const upload = multer({
  storage: multer.diskStorage({
    destination: uploadsDirectory,
    filename: (_request, file, callback) => callback(null, `${randomUUID()}${extname(file.originalname).toLowerCase()}`),
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_request, file, callback) => {
    if (!allowedExtensions.has(extname(file.originalname).toLowerCase())) return callback(new Error('Upload a PDF, Word document, PowerPoint, or text file.'))
    callback(null, true)
  },
})

router.get('/', async (_request, response, next) => {
  try { response.json(await Material.find().sort({ date: -1 })) } catch (error) { next(error) }
})
router.post('/', protect, requireAdmin, upload.single('file'), async (request, response, next) => {
  try {
    const file = request.file
    if (!file && !request.body.url) return next(Object.assign(new Error('Add a file or provide a resource URL.'), { status: 400 }))
    const size = file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : request.body.size
    const item = await Material.create({
      ...request.body,
      type: file ? extname(file.originalname).slice(1).toUpperCase() : request.body.type,
      size,
      url: file ? `/uploads/${file.filename}` : request.body.url,
      uploadedBy: request.user.name,
      createdBy: request.user._id,
    })
    response.status(201).json(item)
  } catch (error) { next(error) }
})
router.delete('/:id', protect, requireAdmin, async (request, response, next) => {
  try {
    const item = await Material.findByIdAndDelete(request.params.id)
    if (!item) return next(Object.assign(new Error('Study material not found.'), { status: 404 }))
    response.json({ message: 'Study material deleted.' })
  } catch (error) { next(error) }
})
export default router