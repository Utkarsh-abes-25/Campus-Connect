import { useEffect, useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { apiRequest, loadPortal } from './api.js'
import { readDemoData, writeDemoData } from './data.js'
import { createDemoAccount, signInDemoAccount } from './demoAuth.js'
import CreateDialog from './components/CreateDialog.jsx'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import LoginPage from './pages/LoginPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import AnnouncementsPage from './pages/AnnouncementsPage.jsx'
import EventsPage from './pages/EventsPage.jsx'
import MaterialsPage from './pages/MaterialsPage.jsx'
import ComplaintsPage from './pages/ComplaintsPage.jsx'
import AdminPage from './pages/AdminPage.jsx'

const registrationKey = 'campus-registrations'
const readRegistrations = () => { try { return JSON.parse(localStorage.getItem(registrationKey)) || [] } catch { return [] } }
const isDatabaseUnavailable = error => /buffering timed out|ECONNREFUSED|database.*(?:disconnected|unavailable)|failed to fetch/i.test(error.message)

export default function App() {
  const [data, setData] = useState(readDemoData)
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('campus-user')) } catch { return null } })
  const [token, setToken] = useState(() => localStorage.getItem('campus-token') || '')
  const [connected, setConnected] = useState(false)
  const [active, setActive] = useState('dashboard')
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [registrations, setRegistrations] = useState(readRegistrations)
  const [dialog, setDialog] = useState(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!user || !token) return
    loadPortal(token).then(remote => { setData(remote); writeDemoData(remote); setConnected(true) }).catch(() => setConnected(false))
  }, [])

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timeout)
  }, [toast])

  useEffect(() => {
    function keyboard(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); document.querySelector('[aria-label="Search campus content"]')?.focus() }
      if (event.key === 'Escape') { setDialog(null); setMenuOpen(false) }
    }
    window.addEventListener('keydown', keyboard)
    return () => window.removeEventListener('keydown', keyboard)
  }, [])

  async function signIn(email, password, mode, createAccount = false, name = '') {
    let nextUser
    let nextToken = ''
    const health = email && password ? await apiRequest('/health').catch(() => null) : null
    const databaseReady = health?.database === 'connected'
    if (createAccount) {
      if (databaseReady) {
        try {
          const result = await apiRequest('/auth/register', { method: 'POST', body: { name, email, password } })
          nextUser = result.user; nextToken = result.token
        } catch (error) {
          if (!isDatabaseUnavailable(error)) throw error
          nextUser = await createDemoAccount({ name, email, password })
        }
      } else {
        nextUser = await createDemoAccount({ name, email, password })
      }
      setConnected(Boolean(nextToken))
    } else if (email && password) {
      let result
      let loginError
      if (databaseReady) {
        try { result = await apiRequest('/auth/login', { method: 'POST', body: { email, password } }) }
        catch (error) { if (!isDatabaseUnavailable(error)) loginError = error }
      }
      if (result) {
        nextUser = result.user; nextToken = result.token
        try {
          const remote = await loadPortal(nextToken)
          setData(remote); writeDemoData(remote); setConnected(true)
        } catch { setConnected(false) }
      } else {
        nextUser = await signInDemoAccount(email, password)
        const demoStudent = email.toLowerCase() === 'student@campusconnect.edu' && password === 'student123'
        const demoAdmin = email.toLowerCase() === 'admin@campusconnect.edu' && password === 'admin123'
        if (!nextUser && (demoStudent || demoAdmin)) nextUser = { name: demoAdmin ? 'Casey Morgan' : 'Jordan Lee', email, role: demoAdmin ? 'admin' : 'student' }
        if (!nextUser) throw loginError || new Error('No demo account found in this browser. Create a student account or use demo access.')
        setConnected(false)
      }
    } else {
      nextUser = mode === 'admin' ? { name: 'Casey Morgan', email: 'admin@campusconnect.edu', role: 'admin' } : { name: 'Jordan Lee', email: 'student@campusconnect.edu', role: 'student' }
      setConnected(false)
    }
    setUser(nextUser); setToken(nextToken)
    localStorage.setItem('campus-user', JSON.stringify(nextUser))
    if (nextToken) localStorage.setItem('campus-token', nextToken); else localStorage.removeItem('campus-token')
    setActive(nextUser.role === 'admin' ? 'admin' : 'dashboard')
  }

  function signOut() {
    setUser(null); setToken(''); setConnected(false); setActive('dashboard')
    localStorage.removeItem('campus-user'); localStorage.removeItem('campus-token')
  }

  function updateData(updater) {
    setData(current => { const next = updater(current); writeDemoData(next); return next })
  }

  async function perform(path, method, body, offlineUpdate, message) {
    if (connected) {
      try {
        await apiRequest(path, { method, body, token })
        const remote = await loadPortal(token)
        setData(remote); writeDemoData(remote)
      } catch (error) { setToast(error.message); return }
    } else updateData(offlineUpdate)
    setToast(message)
  }

  function toggleRegistration(id) {
    const wasRegistered = registrations.includes(id)
    const next = wasRegistered ? registrations.filter(item => item !== id) : [...registrations, id]
    setRegistrations(next); localStorage.setItem(registrationKey, JSON.stringify(next))
    if (connected) apiRequest(`/events/${id}/register`, { method: 'POST', token }).catch(error => setToast(error.message))
    setToast(wasRegistered ? 'You’re no longer registered.' : 'You’re on the list. See you there!')
  }

  async function submitComplaint(form) {
    const complaint = { ...form, _id: `c${Date.now()}`, status: 'Pending', submittedAt: new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString().slice(0, 10), student: user.name }
    await perform('/complaints', 'POST', form, current => ({ ...current, complaints: [complaint, ...current.complaints] }), 'Your request has been sent.')
  }

  async function updateComplaint(id, status) {
    await perform(`/complaints/${id}`, 'PATCH', { status }, current => ({ ...current, complaints: current.complaints.map(item => item._id === id ? { ...item, status, updatedAt: new Date().toISOString().slice(0, 10) } : item) }), `Request moved to ${status.toLowerCase()}.`)
  }

  async function createItem(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const values = Object.fromEntries(form.entries())
    const type = dialog.type
    const id = `${type[0]}${Date.now()}`
    const selectedFile = form.get('file')
    const hasFile = selectedFile instanceof File && selectedFile.size > 0
    if (type === 'material' && !hasFile && !values.url) { setToast('Choose a file or add a resource link.'); return }
    if (type === 'material' && hasFile && !connected && selectedFile.size > 1500000) { setToast('Demo uploads are limited to 1.5 MB.'); return }
    const localFileUrl = hasFile && !connected ? await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = () => reject(new Error('Could not read that file.'))
      reader.readAsDataURL(selectedFile)
    }) : ''
    const record = type === 'announcement'
      ? { _id: id, ...values, date: new Date().toISOString().slice(0, 10), pinned: false }
      : type === 'event'
        ? { _id: id, ...values, attendees: 0, image: values.image || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85' }
        : { _id: id, title: values.title, subject: values.subject, type: hasFile ? selectedFile.name.split('.').pop().toUpperCase() : 'LINK', size: hasFile ? `${(selectedFile.size / 1024 / 1024).toFixed(1)} MB` : values.size || 'Link', url: localFileUrl || values.url, uploadedBy: user.name, date: new Date().toISOString().slice(0, 10), color: 'mint' }
    const paths = { announcement: '/announcements', event: '/events', material: '/materials' }
    const body = type === 'material' && connected && hasFile ? form : values
    await perform(paths[type], 'POST', body, current => ({ ...current, [type === 'announcement' ? 'announcements' : type === 'event' ? 'events' : 'materials']: [record, ...current[type === 'announcement' ? 'announcements' : type === 'event' ? 'events' : 'materials']] }), `${type[0].toUpperCase()}${type.slice(1)} published.`)
    setDialog(null)
  }

  if (!user) return <LoginPage onLogin={signIn} />
  const admin = user.role === 'admin'
  const navigate = section => { setActive(section); setSearch('') }
  let page
  if (active === 'announcements') page = <AnnouncementsPage items={data.announcements} search={search} isAdmin={admin} onAdd={type => setDialog({ type })} />
  else if (active === 'events') page = <EventsPage items={data.events} registrations={registrations} onRegister={toggleRegistration} isAdmin={admin} onAdd={type => setDialog({ type })} search={search} />
  else if (active === 'materials') page = <MaterialsPage items={data.materials} search={search} isAdmin={admin} onAdd={type => setDialog({ type })} />
  else if (active === 'complaints') page = <ComplaintsPage items={data.complaints} isAdmin={admin} onSubmit={submitComplaint} onUpdateStatus={updateComplaint} />
  else if (active === 'admin' && admin) page = <AdminPage data={data} navigate={navigate} />
  else if (active === 'settings') page = <section className="settings-panel"><p className="eyebrow">YOUR ACCOUNT</p><h1>Settings</h1><p>You’re signed in as {user.email || user.name}. Account preferences will live here.</p><button className="button button-soft" onClick={signOut}>Sign out <ArrowRight size={15} /></button></section>
  else page = <DashboardPage data={data} user={user} navigate={navigate} />

  return <div className="app-layout"><Sidebar active={active} onNavigate={navigate} isAdmin={admin} open={menuOpen} onClose={() => setMenuOpen(false)} /><div className="main-column"><Topbar user={user} onMenu={() => setMenuOpen(true)} onSignOut={signOut} search={search} setSearch={setSearch} /><main className="page-content" key={active}>{page}<footer className="page-footer"><span>CampusConnect <i>·</i> Northfield University</span><span>{connected ? <><Check size={13} /> Connected to campus services</> : 'Demo workspace'} <i>·</i> 2026</span></footer></main></div>
    {dialog && <CreateDialog type={dialog.type} onClose={() => setDialog(null)} onSubmit={createItem} />}
    {toast && <div className="toast-message"><span><Check size={15} /></span>{toast}<button onClick={() => setToast('')} aria-label="Dismiss message"><X size={15} /></button></div>}
  </div>
}