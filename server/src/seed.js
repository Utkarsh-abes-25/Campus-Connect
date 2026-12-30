import 'dotenv/config'
import mongoose from 'mongoose'
import User from './models/User.js'
import Announcement from './models/Announcement.js'
import Event from './models/Event.js'
import Material from './models/Material.js'
import Complaint from './models/Complaint.js'

if (!process.env.MONGO_URI || !process.env.JWT_SECRET) throw new Error('Set MONGO_URI and JWT_SECRET in server/.env first.')
await mongoose.connect(process.env.MONGO_URI)

async function ensureUser(email, values) {
  let user = await User.findOne({ email })
  if (!user) user = await User.create({ ...values, email })
  return user
}

const student = await ensureUser('student@campusconnect.edu', { name: 'Jordan Lee', password: 'student123', role: 'student' })
const admin = await ensureUser('admin@campusconnect.edu', { name: 'Casey Morgan', password: 'admin123', role: 'admin' })

if (!(await Announcement.exists())) await Announcement.insertMany([
  { title: 'Mid-semester exam schedule is live', category: 'Academics', body: 'The updated schedule is available now. Check your department notice for room assignments and timings.', date: '2026-10-05', pinned: true, createdBy: admin._id },
  { title: 'Internship registration is open', category: 'Career', body: 'The placement cell is accepting applications for the winter internship cohort until October 18.', date: '2026-10-04', createdBy: admin._id },
  { title: 'Meet your new student council', category: 'Campus', body: 'Join us in the central courtyard on Friday to meet this year’s student representatives.', date: '2026-10-02', createdBy: admin._id },
])
if (!(await Event.exists())) await Event.insertMany([
  { title: 'Campus Hackathon 2026', category: 'Technology', date: '2026-10-15', time: '09:30 AM', location: 'Innovation Lab', description: 'A day of building, learning and meeting your next project teammate.', attendees: 86, image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85', createdBy: admin._id },
  { title: 'Tech talk: AI & data science', category: 'Talk', date: '2026-10-20', time: '02:00 PM', location: 'Auditorium A', description: 'An afternoon with researchers working at the edge of applied AI.', attendees: 42, image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85', createdBy: admin._id },
])
if (!(await Material.exists())) await Material.insertMany([
  { title: 'Data Structures: Midterm review', subject: 'Computer Science', type: 'PDF', size: '2.4 MB', uploadedBy: 'Prof. Kim', date: '2026-10-03', createdBy: admin._id },
  { title: 'Calculus II — practice set 04', subject: 'Mathematics', type: 'PDF', size: '860 KB', uploadedBy: 'Dr. Patel', date: '2026-10-02', createdBy: admin._id },
])
if (!(await Complaint.exists())) await Complaint.create([
  { title: 'Projector not working in Room 204', category: 'Classroom', description: 'The projector has been flickering since Monday’s lecture.', status: 'In Progress', student: student.name, userId: student._id, submittedAt: '2026-10-04', updatedAt: '2026-10-05' },
  { title: 'Water pressure in dorm block C', category: 'Hostel', description: 'Low water pressure on the third floor, especially in the mornings.', status: 'Pending', student: student.name, userId: student._id, submittedAt: '2026-10-02', updatedAt: '2026-10-02' },
])

console.log('CampusConnect demo accounts and starter content are ready.')
await mongoose.disconnect()