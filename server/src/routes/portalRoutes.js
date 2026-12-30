import { Router } from 'express'
import Announcement from '../models/Announcement.js'
import Event from '../models/Event.js'
import Material from '../models/Material.js'
import Complaint from '../models/Complaint.js'
import { protect } from '../middleware/auth.js'

const router = Router()
const dateOnly = value => value ? new Date(value).toISOString().slice(0, 10) : ''

router.get('/', protect, async (request, response, next) => {
  try {
    const complaintFilter = request.user.role === 'admin' ? {} : { userId: request.user._id }
    const [announcements, events, materials, complaints] = await Promise.all([
      Announcement.find().sort({ pinned: -1, date: -1 }).lean(),
      Event.find().sort({ date: 1 }).lean(),
      Material.find().sort({ date: -1 }).lean(),
      Complaint.find(complaintFilter).sort({ submittedAt: -1 }).lean(),
    ])
    response.json({
      announcements: announcements.map(item => ({ ...item, _id: String(item._id), date: dateOnly(item.date) })),
      events: events.map(({ registeredUsers, ...item }) => ({ ...item, _id: String(item._id), date: dateOnly(item.date) })),
      materials: materials.map(item => ({ ...item, _id: String(item._id), date: dateOnly(item.date) })),
      complaints: complaints.map(item => ({ ...item, _id: String(item._id), submittedAt: dateOnly(item.submittedAt), updatedAt: dateOnly(item.updatedAt) })),
    })
  } catch (error) { next(error) }
})

export default router