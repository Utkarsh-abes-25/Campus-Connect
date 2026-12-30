export const initialData = {
  announcements: [
    { _id: 'a1', title: 'Mid-semester exam schedule is live', category: 'Academics', body: 'The updated schedule is available now. Check your department notice for room assignments and timings.', date: '2026-10-05', pinned: true },
    { _id: 'a2', title: 'Internship registration is open', category: 'Career', body: 'The placement cell is accepting applications for the winter internship cohort until October 18.', date: '2026-10-04', pinned: false },
    { _id: 'a3', title: 'Meet your new student council', category: 'Campus', body: 'Join us in the central courtyard on Friday to meet this year’s student representatives.', date: '2026-10-02', pinned: false },
    { _id: 'a4', title: 'Git & GitHub workshop', category: 'Workshop', body: 'Bring a laptop. Our developer club will walk through version control basics in Lab 3.', date: '2026-09-30', pinned: false },
  ],
  events: [
    { _id: 'e1', title: 'Campus Hackathon 2026', category: 'Technology', date: '2026-10-15', time: '09:30 AM', location: 'Innovation Lab', description: 'A day of building, learning and meeting your next project teammate.', attendees: 86, image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85' },
    { _id: 'e2', title: 'Tech talk: AI & data science', category: 'Talk', date: '2026-10-20', time: '02:00 PM', location: 'Auditorium A', description: 'An afternoon with researchers working at the edge of applied AI.', attendees: 42, image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85' },
    { _id: 'e3', title: 'Open mic on the green', category: 'Social', date: '2026-10-24', time: '05:00 PM', location: 'North Lawn', description: 'Music, poetry and good company. Everyone is welcome on stage.', attendees: 31, image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85' },
  ],
  materials: [
    { _id: 'm1', title: 'Data Structures: Midterm review', subject: 'Computer Science', type: 'PDF', size: '2.4 MB', uploadedBy: 'Prof. Kim', date: '2026-10-03', color: 'mint' },
    { _id: 'm2', title: 'Calculus II — practice set 04', subject: 'Mathematics', type: 'PDF', size: '860 KB', uploadedBy: 'Dr. Patel', date: '2026-10-02', color: 'peach' },
    { _id: 'm3', title: 'Intro to circuits: lecture notes', subject: 'Engineering', type: 'PDF', size: '1.8 MB', uploadedBy: 'Prof. Okafor', date: '2026-09-29', color: 'blue' },
    { _id: 'm4', title: 'Research writing essentials', subject: 'Humanities', type: 'DOCX', size: '420 KB', uploadedBy: 'Dr. Flores', date: '2026-09-26', color: 'yellow' },
  ],
  complaints: [
    { _id: 'c1', title: 'Projector not working in Room 204', category: 'Classroom', description: 'The projector has been flickering since Monday’s lecture.', status: 'In Progress', submittedAt: '2026-10-04', updatedAt: '2026-10-05', student: 'Jordan Lee' },
    { _id: 'c2', title: 'Water pressure in dorm block C', category: 'Hostel', description: 'Low water pressure on the third floor, especially in the mornings.', status: 'Pending', submittedAt: '2026-10-02', updatedAt: '2026-10-02', student: 'Jordan Lee' },
    { _id: 'c3', title: 'Shuttle running late on route 2', category: 'Transport', description: 'The 8:15 shuttle has been arriving 20 minutes late this week.', status: 'Resolved', submittedAt: '2026-09-25', updatedAt: '2026-09-30', student: 'Avery Morgan' },
  ],
}

export function readDemoData() {
  try {
    const saved = JSON.parse(localStorage.getItem('campus-data'))
    return saved ? { ...initialData, ...saved } : initialData
  } catch {
    return initialData
  }
}

export function writeDemoData(data) {
  localStorage.setItem('campus-data', JSON.stringify(data))
}