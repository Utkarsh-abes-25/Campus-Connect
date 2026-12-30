import { Router } from 'express'
import Announcement from '../models/Announcement.js'
import { protect, requireAdmin } from '../middleware/auth.js'

const router = Router()
router.get('/', async (_request, response, next) => {
  try { response.json(await Announcement.find().sort({ pinned: -1, date: -1 })) } catch (error) { next(error) }
})
router.post('/', protect, requireAdmin, async (request, response, next) => {
  try {
    const item = await Announcement.create({ ...request.body, createdBy: request.user._id })
    response.status(201).json(item)
  } catch (error) { next(error) }
})
router.patch('/:id', protect, requireAdmin, async (request, response, next) => {
  try {
    const item = await Announcement.findByIdAndUpdate(request.params.id, request.body, { new: true, runValidators: true })
    if (!item) return next(Object.assign(new Error('Announcement not found.'), { status: 404 }))
    response.json(item)
  } catch (error) { next(error) }
})
router.delete('/:id', protect, requireAdmin, async (request, response, next) => {
  try {
    const item = await Announcement.findByIdAndDelete(request.params.id)
    if (!item) return next(Object.assign(new Error('Announcement not found.'), { status: 404 }))
    response.json({ message: 'Announcement deleted.' })
  } catch (error) { next(error) }
})
export default router