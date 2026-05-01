'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function DashboardPage() {
  const [stats, setStats] = useState({ rsvp: 0, sangeet: 0, messages: 0, events: 0 })
  const [wedding, setWedding] = useState<any>(null)

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/rsvp', { credentials: 'include' }).then(r => r.json()),
      fetch('/api/admin/sangeet', { credentials: 'include' }).then(r => r.json()),
      fetch('/api/admin/messages', { credentials: 'include' }).then(r => r.json()),
      fetch('/api/admin/events', { credentials: 'include' }).then(r => r.json()),
      fetch('/api/wedding').then(r => r.json()),
    ]).then(([rsvps, sangeet, msgs, events, wd]) => {
      setStats({
        rsvp: Array.isArray(rsvps) ? rsvps.length : 0,
        sangeet: Array.isArray(sangeet) ? sangeet.length : 0,
        messages: Array.isArray(msgs) ? msgs.length : 0,
        events: Array.isArray(events) ? events.length : 0,
      })
      setWedding(wd?.wedding)
    }).catch(() => {})
  }, [])

  const CARDS = [
    { label: 'RSVP Responses', value: stats.rsvp, icon: '✉️', href: '/admin/dashboard/rsvp', color: '#8B0000' },
    { label: 'Dance Performers', value: stats.sangeet, icon: '💃', href: '/admin/dashboard/sangeet', color: '#D4AF37' },
    { label: 'Guest Messages', value: stats.messages, icon: '💬', href: '/admin/dashboard/messages', color: '#1a237e' },
    { label: 'Events', value: stats.events, icon: '📅', href: '/admin/dashboard/events', color: '#004d40' },
  ]

  const QUICK = [
    { label: 'Edit Wedding Details', href: '/admin/dashboard/wedding', icon: '💒' },
    { label: 'Manage Events', href: '/admin/dashboard/events', icon: '📅' },
    { label: 'View RSVPs', href: '/admin/dashboard/rsvp', icon: '✉️' },
    { label: 'Sangeet Performers', href: '/admin/dashboard/sangeet', icon: '💃' },
    { label: 'Photo Gallery', href: '/admin/dashboard/gallery', icon: '🖼️' },
    { label: 'Settings', href: '/admin/dashboard/settings', icon: '⚙️' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-white/10 pb-6">
        <h1 className="font-display text-3xl font-bold text-gold-400 mb-1">Dashboard</h1>
        <p className="text-white/40 font-body text-sm">
          {wedding ? `${wedding.brideName} & ${wedding.groomName} — ${wedding.weddingDate}` : 'Royal Wedding Manager'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {CARDS.map(card => (
          <Link key={card.label} href={card.href}
            className="rounded-2xl p-5 border border-white/5 hover:border-gold-500/30 transition-all hover:-translate-y-1 group"
            style={{ background: 'rgba(45,21,21,0.5)' }}>
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl">{card.icon}</span>
              <span className="text-xs text-white/30 group-hover:text-gold-400/60 transition-colors">→</span>
            </div>
            <div className="font-display text-3xl font-bold mb-1" style={{ color: card.color === '#D4AF37' ? '#D4AF37' : 'white' }}>
              {card.value}
            </div>
            <div className="text-white/50 text-xs font-body">{card.label}</div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="font-display text-lg font-semibold text-gold-400 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {QUICK.map(q => (
            <Link key={q.label} href={q.href}
              className="flex items-center gap-3 p-4 rounded-xl border border-white/5 hover:border-gold-500/30 transition-all hover:bg-white/5 group">
              <span className="text-xl">{q.icon}</span>
              <span className="text-sm font-body text-white/60 group-hover:text-white transition-colors">{q.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Wedding details preview */}
      {wedding && (
        <div className="rounded-2xl p-6 border border-gold-500/20" style={{ background: 'rgba(212,175,55,0.05)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-gold-400">Wedding Details</h2>
            <Link href="/admin/dashboard/wedding" className="text-xs text-gold-400/60 hover:text-gold-400 transition-colors">
              Edit →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-white/40">Bride</span>
              <div className="text-white font-display font-semibold">{wedding.brideName}</div>
            </div>
            <div>
              <span className="text-white/40">Groom</span>
              <div className="text-white font-display font-semibold">{wedding.groomName}</div>
            </div>
            <div>
              <span className="text-white/40">Wedding Date</span>
              <div className="text-gold-400 font-display font-semibold">{wedding.weddingDate}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
