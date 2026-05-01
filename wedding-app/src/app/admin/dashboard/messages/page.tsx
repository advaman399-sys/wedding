'use client'
import { useEffect, useState } from 'react'

export default function MessagesAdminPage() {
  const [messages, setMessages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    fetch('/api/admin/messages', { credentials: 'include' })
      .then(r => r.json()).then(d => { setMessages(Array.isArray(d) ? d : []); setLoading(false) })
  }

  useEffect(() => { load() }, [])

  const toggle = async (id: number, isApproved: boolean) => {
    await fetch('/api/admin/messages', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, isApproved }),
      credentials: 'include',
    })
    load()
  }

  const del = async (id: number) => {
    if (!confirm('Delete this message?')) return
    await fetch('/api/admin/messages', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
      credentials: 'include',
    })
    load()
  }

  const approved = messages.filter(m => m.isApproved).length
  const pending = messages.filter(m => !m.isApproved).length

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="font-display text-2xl font-bold text-gold-400">💬 Guest Messages & Blessings</h1>
        <p className="text-white/40 text-sm">Approve messages to show them publicly on the wedding site</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Messages', value: messages.length, color: 'text-white' },
          { label: 'Approved (Public)', value: approved, color: 'text-green-400' },
          { label: 'Pending Approval', value: pending, color: 'text-orange-400' },
        ].map(s => (
          <div key={s.label} className="rounded-xl p-4 border border-white/5 text-center" style={{ background: 'rgba(45,21,21,0.5)' }}>
            <div className={`font-display text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-white/40 text-xs mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Messages */}
      {loading ? (
        <div className="text-center py-12 text-white/30">Loading messages...</div>
      ) : messages.length === 0 ? (
        <div className="text-center py-12 text-white/30">
          <div className="text-4xl mb-3">💬</div>
          <p>No messages yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {messages.map(m => (
            <div key={m.id}
              className={`rounded-2xl p-5 border transition-all ${m.isApproved ? 'border-green-500/20' : 'border-orange-500/20'}`}
              style={{ background: 'rgba(45,21,21,0.6)' }}>

              {/* Header */}
              <div className="flex items-start justify-between mb-3 gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{m.guestSide === 'Bride' ? '💗' : '💙'}</span>
                  <div>
                    <div className="font-display font-semibold text-white text-sm">{m.guestName}</div>
                    <div className="text-white/30 text-xs">{m.guestSide === 'Bride' ? 'Team Bride' : 'Team Groom'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${m.isApproved ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}`}>
                    {m.isApproved ? '✅ Public' : '⏳ Pending'}
                  </span>
                </div>
              </div>

              {/* Message */}
              <p className="font-body text-white/70 text-sm leading-relaxed italic mb-4">"{m.message}"</p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-white/20 text-xs">
                  {new Date(m.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggle(m.id, !m.isApproved)}
                    className={`text-xs px-3 py-1 rounded-lg border transition-all ${m.isApproved ? 'border-orange-500/30 text-orange-400 hover:bg-orange-500/10' : 'border-green-500/30 text-green-400 hover:bg-green-500/10'}`}>
                    {m.isApproved ? '🙈 Hide' : '✅ Approve'}
                  </button>
                  <button onClick={() => del(m.id)}
                    className="text-xs px-3 py-1 rounded-lg border border-red-500/20 text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-all">
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
