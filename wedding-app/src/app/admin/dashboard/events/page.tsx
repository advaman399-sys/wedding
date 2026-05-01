'use client'
import { useEffect, useState } from 'react'

const BLANK = {
  title: '', date: '', time: '', venueName: '', address: '',
  description: '', dressCode: '', mapLink: '', image: '',
  displayOrder: 0, isVisible: true, visibleFor: 'Both',
}

const INPUT = "w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-gold-500/50 text-sm font-body"

export default function EventsAdminPage() {
  const [events, setEvents] = useState<any[]>([])
  const [editing, setEditing] = useState<any>(null)
  const [adding, setAdding] = useState(false)
  const [newEvent, setNewEvent] = useState(BLANK)
  const [saving, setSaving] = useState(false)

  const load = () => fetch('/api/admin/events', { credentials: 'include' }).then(r => r.json()).then(setEvents)
  useEffect(() => { load() }, [])

  const save = async () => {
    setSaving(true)
    if (adding) {
      await fetch('/api/admin/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newEvent), credentials: 'include' })
      setAdding(false); setNewEvent(BLANK)
    } else if (editing) {
      await fetch('/api/admin/events', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing), credentials: 'include' })
      setEditing(null)
    }
    setSaving(false); load()
  }

  const del = async (id: number) => {
    if (!confirm('Delete this event?')) return
    await fetch('/api/admin/events', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }), credentials: 'include' })
    load()
  }

  const toggle = async (event: any) => {
    await fetch('/api/admin/events', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...event, isVisible: !event.isVisible }), credentials: 'include' })
    load()
  }

  const EventForm = ({ data, onChange }: { data: any; onChange: (d: any) => void }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {[
        ['title', 'Event Title *'], ['date', 'Date (e.g. Dec 20, 2024)'],
        ['time', 'Time (e.g. 7:00 PM)'], ['venueName', 'Venue Name'],
        ['address', 'Full Address'], ['dressCode', 'Dress Code'],
        ['mapLink', 'Google Maps Link'], ['displayOrder', 'Display Order (number)'],
      ].map(([key, label]) => (
        <div key={key}>
          <label className="block text-white/40 text-xs mb-1">{label}</label>
          <input className={INPUT} value={data[key] || ''} onChange={e => onChange({ ...data, [key]: key === 'displayOrder' ? parseInt(e.target.value) || 0 : e.target.value })} />
        </div>
      ))}
      <div className="md:col-span-2">
        <label className="block text-white/40 text-xs mb-1">Description</label>
        <textarea className={INPUT + ' resize-none'} rows={3} value={data.description || ''} onChange={e => onChange({ ...data, description: e.target.value })} />
      </div>
      <div>
        <label className="block text-white/40 text-xs mb-1">Visible For</label>
        <select className={INPUT} value={data.visibleFor} onChange={e => onChange({ ...data, visibleFor: e.target.value })}>
          <option value="Both">Both Sides</option>
          <option value="Bride">Bride Side Only</option>
          <option value="Groom">Groom Side Only</option>
        </select>
      </div>
      <div>
        <label className="block text-white/40 text-xs mb-1">Visibility</label>
        <select className={INPUT} value={data.isVisible ? 'true' : 'false'} onChange={e => onChange({ ...data, isVisible: e.target.value === 'true' })}>
          <option value="true">Visible</option>
          <option value="false">Hidden</option>
        </select>
      </div>
    </div>
  )

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-gold-400">Events</h1>
          <p className="text-white/40 text-sm">Manage all wedding events</p>
        </div>
        <button onClick={() => { setAdding(true); setEditing(null) }}
          className="px-4 py-2 rounded-xl text-sm font-display font-semibold transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #D4AF37, #9a7a1f)', color: '#1a0a0a' }}>
          + Add Event
        </button>
      </div>

      {/* Add form */}
      {adding && (
        <div className="rounded-2xl p-6 border border-gold-500/30 space-y-4" style={{ background: 'rgba(212,175,55,0.05)' }}>
          <h3 className="font-display text-gold-400 font-semibold">New Event</h3>
          <EventForm data={newEvent} onChange={setNewEvent} />
          <div className="flex gap-3">
            <button onClick={save} disabled={saving}
              className="px-5 py-2 rounded-xl text-sm font-display font-semibold"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #9a7a1f)', color: '#1a0a0a' }}>
              {saving ? '⏳ Saving...' : '💾 Save Event'}
            </button>
            <button onClick={() => { setAdding(false); setNewEvent(BLANK) }}
              className="px-5 py-2 rounded-xl text-sm border border-white/10 text-white/50 hover:text-white">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Events list */}
      <div className="space-y-3">
        {events.map(event => (
          <div key={event.id} className={`rounded-2xl border transition-all ${editing?.id === event.id ? 'border-gold-500/40' : 'border-white/5 hover:border-white/10'}`}
            style={{ background: 'rgba(45,21,21,0.5)' }}>
            {editing?.id === event.id ? (
              <div className="p-6 space-y-4">
                <EventForm data={editing} onChange={setEditing} />
                <div className="flex gap-3">
                  <button onClick={save} disabled={saving}
                    className="px-5 py-2 rounded-xl text-sm font-display font-semibold"
                    style={{ background: 'linear-gradient(135deg, #D4AF37, #9a7a1f)', color: '#1a0a0a' }}>
                    {saving ? '⏳ Saving...' : '💾 Save'}
                  </button>
                  <button onClick={() => setEditing(null)} className="px-5 py-2 rounded-xl text-sm border border-white/10 text-white/50 hover:text-white">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display font-semibold text-white">{event.title}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${event.isVisible ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                      {event.isVisible ? 'Visible' : 'Hidden'}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gold-500/10 text-gold-400">
                      {event.visibleFor}
                    </span>
                  </div>
                  <div className="flex gap-3 text-white/40 text-xs mt-1 flex-wrap">
                    <span>📅 {event.date}</span>
                    <span>🕐 {event.time}</span>
                    <span>📍 {event.venueName}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={() => toggle(event)} title="Toggle visibility"
                    className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors text-sm">
                    {event.isVisible ? '👁️' : '🙈'}
                  </button>
                  <button onClick={() => { setEditing(event); setAdding(false) }}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors text-sm">
                    ✏️
                  </button>
                  <button onClick={() => del(event.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400/50 hover:text-red-400 transition-colors text-sm">
                    🗑️
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
