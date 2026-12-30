import { ArrowRight, Bell, BookOpen, CalendarDays, CircleHelp, Megaphone, ShieldCheck } from 'lucide-react'
import PageHeading from '../components/PageHeading.jsx'

export default function AdminPage({ data, navigate }) {
  const openCount = data.complaints.filter(item => item.status !== 'Resolved').length
  const modules = [
    { id: 'announcements', label: 'Announcements', count: data.announcements.length, icon: Megaphone, detail: 'Notices and campus updates' },
    { id: 'events', label: 'Campus events', count: data.events.length, icon: CalendarDays, detail: 'Upcoming activities and sign-ups' },
    { id: 'materials', label: 'Study materials', count: data.materials.length, icon: BookOpen, detail: 'Shared course resources' },
    { id: 'complaints', label: 'Open requests', count: openCount, icon: CircleHelp, detail: 'Student requests needing attention' },
  ]
  return <><PageHeading eyebrow="ADMIN WORKSPACE" title="The campus, in good hands." description="Keep the important things moving from one place." /><div className="admin-welcome"><span className="admin-welcome-icon"><ShieldCheck size={21} /></span><div><strong>Northfield operations</strong><p>Your updates are shared with the whole student community.</p></div><span className="admin-live"><i /> LIVE</span></div><div className="admin-module-grid">{modules.map(({ id, label, count, icon: Icon, detail }) => <button className="admin-module" key={id} onClick={() => navigate(id)}><span className="admin-module-icon"><Icon size={19} /></span><span className="admin-module-count">{count.toString().padStart(2, '0')}</span><strong>{label}</strong><small>{detail}</small><span className="admin-module-link">Manage <ArrowRight size={14} /></span></button>)}</div><section className="admin-tip"><Bell size={17} /><p><strong>A good rhythm:</strong> Keep announcements current and move request statuses as teams pick them up. Students can follow every change from their dashboard.</p></section></>
}