import { ArrowRight, X } from 'lucide-react'

export default function CreateDialog({ type, onClose, onSubmit }) {
  return <div className="dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <form className="create-dialog" onSubmit={onSubmit}>
      <div className="dialog-heading"><div><p className="eyebrow">ADMIN WORKSPACE</p><h2>New {type}</h2></div><button type="button" className="icon-button" aria-label="Close" onClick={onClose}><X size={19} /></button></div>
      {type === 'announcement' && <><label>Title<input name="title" required maxLength={120} /></label><label>Category<input name="category" required placeholder="Academics, Campus, Career..." /></label><label>Details<textarea name="body" rows={4} required maxLength={1000} /></label></>}
      {type === 'event' && <><label>Event name<input name="title" required /></label><label>Category<input name="category" required placeholder="Talk, Workshop, Social..." /></label><div className="dialog-fields"><label>Date<input name="date" type="date" required /></label><label>Time<input name="time" placeholder="02:00 PM" required /></label></div><label>Location<input name="location" required /></label><label>Description<textarea name="description" rows={3} required /></label></>}
      {type === 'material' && <><label>Resource title<input name="title" required /></label><label>Subject<input name="subject" required /></label><label>Upload file<input name="file" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" /></label><label>Or add a resource link<input name="url" type="url" placeholder="https://..." /></label></>}
      <div className="dialog-actions"><button type="button" className="button button-soft" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit">Publish <ArrowRight size={15} /></button></div>
    </form>
  </div>
}