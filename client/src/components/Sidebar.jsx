import { Bell, BookOpen, CalendarDays, CircleHelp, LayoutDashboard, Megaphone, Settings2, ShieldCheck, Sparkles, X } from 'lucide-react'

const links = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'materials', label: 'Study materials', icon: BookOpen },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'complaints', label: 'My requests', icon: CircleHelp },
]

export default function Sidebar({ active, onNavigate, isAdmin, open, onClose }) {
  return <>
    <button className={`sidebar-scrim ${open ? 'is-visible' : ''}`} aria-label="Close navigation" onClick={onClose} />
    <aside className={`sidebar ${open ? 'is-open' : ''}`}>
      <div className="brand"><span className="brand-mark"><Sparkles size={19} strokeWidth={2.2} /></span><span>campus<span className="brand-light">connect</span></span><button className="icon-button mobile-close" onClick={onClose} aria-label="Close menu"><X size={19} /></button></div>
      <div className="campus-chip"><span className="campus-dot" /><span>Northfield University</span></div>
      <p className="nav-label">YOUR CAMPUS</p>
      <nav className="nav-list" aria-label="Main navigation">{links.map(({ id, label, icon: Icon }) => <button key={id} className={`nav-item ${active === id ? 'active' : ''}`} onClick={() => { onNavigate(id); onClose() }}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{id === 'announcements' && <span className="nav-count">3</span>}</button>)}</nav>
      {isAdmin && <><p className="nav-label admin-label">WORKSPACE</p><button className={`nav-item ${active === 'admin' ? 'active' : ''}`} onClick={() => { onNavigate('admin'); onClose() }}><ShieldCheck size={18} strokeWidth={1.8} /><span>Admin desk</span></button></>}
      <div className="sidebar-bottom"><div className="sidebar-note"><span className="note-icon"><Bell size={16} /></span><div><strong>You’re all caught up</strong><p>Check back for new campus updates.</p></div></div><button className="nav-item settings-link" onClick={() => { onNavigate('settings'); onClose() }}><Settings2 size={18} strokeWidth={1.8} /><span>Settings</span></button><div className="sidebar-footer"><span>Made for campus life</span><span>v1.0</span></div></div>
    </aside>
  </>
}