import { Router } from 'express'
import Complaint from '../models/Complaint.js'
import { protect, requireAdmin } from '../middleware/auth.js'

const router = Router()
router.get('/', protect, async (request, response, next) => {
  try {
    const filter = request.user.role === 'admin' ? {} : { userId: request.user._id }
    response.json(await Complaint.find(filter).sort({ submittedAt: -1 }))
  } catch (error) { next(error) }
})
router.post('/', protect, async (request, response, next) => {
  try {
    const item = await Complaint.create({ ...request.body, student: request.user.name, userId: request.user._id })
    response.status(201).json(item)
  } catch (error) { next(error) }
})
router.patch('/:id', protect, requireAdmin, async (request, response, next) => {
  try {
    const item = await Complaint.findByIdAndUpdate(request.params.id, { status: request.body.status, updatedAt: new Date() }, { new: true, runValidators: true })
    if (!item) return next(Object.assign(new Error('Request not found.'), { status: 404 }))
    response.json(item)
  } catch (error) { next(error) }
})
export default router