'use client'
import { useState } from 'react'

interface Props {
  events: any[]
  guestSide: 'Bride' | 'Groom'
}

const INITIAL = {
  guestName: '', phone: '', email: '', numberOfGuests: 1,
  attendingEvents: [] as number[], foodPreference: 'Vegetarian',
  accommodationRequired: false, transportRequired: false, message: '',
  danceInterest: 'No',
  performerName: '', numberOfPerformers: 1, songPreference: '',
  danceStyle: '', contactNumber: '', preferredDuration: '', groupName: '', notes: '',
}

export default function RSVPSection({ events, guestSide }: Props) {
  const [form, setForm] = useState(INITIAL)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }))

  const toggleEvent = (id: number) => {
    set('attendingEvents', form.attendingEvents.includes(id)
      ? form.attendingEvents.filter(e => e !== id)
      : [...form.attendingEvents, id])
  }

  const visibleEvents = (events || []).filter(e =>
    e.visibleFor === 'Both' ||
    (guestSide === 'Bride' && e.visibleFor === 'Bride') ||
    (guestSide === 'Groom' && e.visibleFor === 'Groom')
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.guestName || !form.phone) { setError('Name and phone are required'); return }
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, guestSide }),
      })
      if (!res.ok) throw new Error('Failed')
      setSubmitted(true)
    } catch {
      setError('Failed to submit. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <section id="rsvp" className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #FFF8F0, #FDF5E6)' }}>
        <div className="max-w-xl mx-auto text-center">
          <div className="text-7xl mb-6">🎉</div>
          <h2 className="font-display text-3xl font-bold text-maroon-500 mb-4">RSVP Confirmed!</h2>
          <p className="font-body text-gray-600 text-lg mb-6 italic">
            Thank you for your response, {form.guestName}! We can't wait to celebrate with you.
          </p>
          <div className="text-4xl">💕🌸💕</div>
        </div>
      </section>
    )
  }

  return (
    <section id="rsvp" className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #FFF8F0, #FDF5E6)' }}>
      <div className="max-w-2xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <div className="text-gold-600 font-hindi text-lg mb-2">आमंत्रण पत्र</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-maroon-500 mb-3">RSVP</h2>
          <p className="font-body text-gray-600 italic">Please confirm your attendance</p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-16 h-px" style={{ background: 'linear-gradient(to right, transparent, #D4AF37)' }} />
            <span style={{ color: '#D4AF37' }}>✦</span>
            <div className="w-16 h-px" style={{ background: 'linear-gradient(to left, transparent, #D4AF37)' }} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Side badge */}
          <div className="flex items-center gap-2 p-3 rounded-xl border border-gold-400/30"
            style={{ background: 'rgba(212,175,55,0.05)' }}>
            <span>{guestSide === 'Bride' ? '💗' : '💙'}</span>
            <span className="font-display font-semibold text-maroon-600">
              {guestSide === 'Bride' ? 'Team Bride' : 'Team Groom'}
            </span>
            <span className="text-gray-400 text-xs ml-auto italic">(auto-filled from your selection)</span>
          </div>

          {/* Name */}
          <div>
            <label className="block font-display font-semibold text-maroon-600 mb-1.5 text-sm">Your Name *</label>
            <input className="rsvp-input" placeholder="Enter your full name" value={form.guestName}
              onChange={e => set('guestName', e.target.value)} required />
          </div>

          {/* Phone */}
          <div>
            <label className="block font-display font-semibold text-maroon-600 mb-1.5 text-sm">Phone Number *</label>
            <input className="rsvp-input" type="tel" placeholder="+91 XXXXXXXXXX" value={form.phone}
              onChange={e => set('phone', e.target.value)} required />
          </div>

          {/* Email */}
          <div>
            <label className="block font-display font-semibold text-maroon-600 mb-1.5 text-sm">Email (Optional)</label>
            <input className="rsvp-input" type="email" placeholder="your@email.com" value={form.email}
              onChange={e => set('email', e.target.value)} />
          </div>

          {/* Number of guests */}
          <div>
            <label className="block font-display font-semibold text-maroon-600 mb-1.5 text-sm">Number of Guests</label>
            <input className="rsvp-input" type="number" min={1} max={20} value={form.numberOfGuests}
              onChange={e => set('numberOfGuests', parseInt(e.target.value))} />
          </div>

          {/* Events attending */}
          {visibleEvents.length > 0 && (
            <div>
              <label className="block font-display font-semibold text-maroon-600 mb-2 text-sm">Events You'll Attend</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {visibleEvents.map(event => (
                  <label key={event.id} className="flex items-center gap-2 p-2.5 rounded-xl cursor-pointer border transition-all"
                    style={{
                      background: form.attendingEvents.includes(event.id) ? 'rgba(139,0,0,0.05)' : 'rgba(255,255,255,0.7)',
                      borderColor: form.attendingEvents.includes(event.id) ? 'rgba(139,0,0,0.3)' : 'rgba(212,175,55,0.2)',
                    }}>
                    <input type="checkbox" checked={form.attendingEvents.includes(event.id)}
                      onChange={() => toggleEvent(event.id)} className="accent-maroon-500" />
                    <span className="font-body text-sm text-gray-700">{event.title}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Food preference */}
          <div>
            <label className="block font-display font-semibold text-maroon-600 mb-1.5 text-sm">Food Preference</label>
            <select className="rsvp-input" value={form.foodPreference} onChange={e => set('foodPreference', e.target.value)}>
              <option>Vegetarian</option>
              <option>Jain</option>
              <option>Other</option>
            </select>
          </div>

          {/* Accommodation & Transport */}
          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center gap-2 p-3 rounded-xl border border-gold-400/20 cursor-pointer hover:bg-gold-50/30">
              <input type="checkbox" checked={form.accommodationRequired}
                onChange={e => set('accommodationRequired', e.target.checked)} className="accent-maroon-500" />
              <span className="text-sm font-body text-gray-700">Need Accommodation?</span>
            </label>
            <label className="flex items-center gap-2 p-3 rounded-xl border border-gold-400/20 cursor-pointer hover:bg-gold-50/30">
              <input type="checkbox" checked={form.transportRequired}
                onChange={e => set('transportRequired', e.target.checked)} className="accent-maroon-500" />
              <span className="text-sm font-body text-gray-700">Need Transport?</span>
            </label>
          </div>

          {/* Sangeet dance interest */}
          <div className="rounded-2xl p-5 border-2 border-gold-400/30" style={{ background: 'rgba(212,175,55,0.05)' }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">💃</span>
              <h3 className="font-display font-bold text-maroon-600">Sangeet Performance</h3>
            </div>
            <p className="font-body text-gray-600 text-sm mb-3">Would you like to perform a dance in the Sangeet Night?</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {['Yes', 'Maybe', 'No'].map(opt => (
                <label key={opt}
                  className="flex items-center gap-2 p-2.5 rounded-xl cursor-pointer border transition-all font-body text-sm"
                  style={{
                    borderColor: form.danceInterest === opt ? '#D4AF37' : 'rgba(212,175,55,0.2)',
                    background: form.danceInterest === opt ? 'rgba(212,175,55,0.15)' : 'transparent',
                    color: form.danceInterest === opt ? '#8B0000' : '#6b7280',
                    fontWeight: form.danceInterest === opt ? 600 : 400,
                  }}>
                  <input type="radio" name="danceInterest" value={opt} checked={form.danceInterest === opt}
                    onChange={() => set('danceInterest', opt)} className="accent-maroon-500" />
                  {opt === 'Yes' ? '🎤 Yes, I\'d love to!' : opt === 'Maybe' ? '🤔 Maybe' : '🎶 Just enjoy'}
                </label>
              ))}
            </div>

            {/* Dance details */}
            {(form.danceInterest === 'Yes' || form.danceInterest === 'Maybe') && (
              <div className="mt-4 space-y-3 border-t border-gold-400/20 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-maroon-600 mb-1">Performer Name</label>
                    <input className="rsvp-input text-sm" placeholder="Your/Group name" value={form.performerName}
                      onChange={e => set('performerName', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-maroon-600 mb-1">Number of Performers</label>
                    <input className="rsvp-input text-sm" type="number" min={1} value={form.numberOfPerformers}
                      onChange={e => set('numberOfPerformers', parseInt(e.target.value))} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-maroon-600 mb-1">Song Preference</label>
                    <input className="rsvp-input text-sm" placeholder="Song name / artist" value={form.songPreference}
                      onChange={e => set('songPreference', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-maroon-600 mb-1">Dance Style</label>
                    <input className="rsvp-input text-sm" placeholder="Bollywood, Classical, etc." value={form.danceStyle}
                      onChange={e => set('danceStyle', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-maroon-600 mb-1">Group Name (Optional)</label>
                    <input className="rsvp-input text-sm" placeholder="Your group name" value={form.groupName}
                      onChange={e => set('groupName', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-maroon-600 mb-1">Duration (Optional)</label>
                    <input className="rsvp-input text-sm" placeholder="e.g. 5-7 minutes" value={form.preferredDuration}
                      onChange={e => set('preferredDuration', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-maroon-600 mb-1">Notes / Message</label>
                  <textarea className="rsvp-input text-sm resize-none" rows={2}
                    placeholder="Any special requirements or messages"
                    value={form.notes} onChange={e => set('notes', e.target.value)} />
                </div>
              </div>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block font-display font-semibold text-maroon-600 mb-1.5 text-sm">Blessings / Message for the Couple</label>
            <textarea className="rsvp-input resize-none" rows={3}
              placeholder="Write your heartfelt blessings..."
              value={form.message} onChange={e => set('message', e.target.value)} />
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          {/* Submit */}
          <button type="submit" disabled={submitting}
            className="w-full py-4 rounded-2xl font-display font-bold text-lg tracking-wider transition-all hover:scale-105 disabled:opacity-60"
            style={{
              background: 'linear-gradient(135deg, #8B0000, #D4AF37)',
              color: '#fff',
              boxShadow: '0 6px 30px rgba(139,0,0,0.4)',
            }}>
            {submitting ? '⏳ Submitting...' : '💌 Confirm My RSVP'}
          </button>
        </form>
      </div>
    </section>
  )
}
