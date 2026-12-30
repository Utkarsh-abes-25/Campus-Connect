import { Router } from 'express'
import Event from '../models/Event.js'
import { protect, requireAdmin } from '../middleware/auth.js'

const router = Router()
router.get('/', async (_request, response, next) => {
  try { response.json(await Event.find().sort({ date: 1 }).select('-registeredUsers')) } catch (error) { next(error) }
})
router.post('/', protect, requireAdmin, async (request, response, next) => {
  try {
    const item = await Event.create({ ...request.body, createdBy: request.user._id })
    response.status(201).json(item)
  } catch (error) { next(error) }
})
router.post('/:id/register', protect, async (request, response, next) => {
  try {
    const item = await Event.findById(request.params.id)
    if (!item) return next(Object.assign(new Error('Event not found.'), { status: 404 }))
    const userId = request.user._id
    const alreadyRegistered = item.registeredUsers.some(id => id.equals(userId))
    if (alreadyRegistered) {
      item.registeredUsers.pull(userId)
      item.attendees = Math.max(0, item.attendees - 1)
    } else {
      item.registeredUsers.push(userId)
      item.attendees += 1
    }
    await item.save()
    response.json({ registered: !alreadyRegistered, attendees: item.attendees })
  } catch (error) { next(error) }
})
export default router