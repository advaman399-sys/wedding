'use client'
import { useState } from 'react'

interface Props {
  guestSide: 'Bride' | 'Groom'
  initialMessages: any[]
}

export default function MessagesSection({ guestSide, initialMessages }: Props) {
  const [messages, setMessages] = useState(initialMessages || [])
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !msg) return
    setLoading(true)
    await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ guestSide, guestName: name, message: msg }),
    })
    setSent(true)
    setLoading(false)
  }

  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #1a0a0a, #2d1515)' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-gold-400 font-hindi text-lg mb-2">आशीर्वाद</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
            Blessings & <span className="gold-text">Messages</span>
          </h2>
          <p className="font-body text-white/50 italic">Leave your heartfelt blessings for the couple</p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500" />
            <span className="text-gold-500">🌸</span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500" />
          </div>
        </div>

        {/* Leave a message form */}
        <div className="rounded-3xl p-6 mb-10 border border-gold-500/20" style={{ background: 'rgba(212,175,55,0.05)' }}>
          {sent ? (
            <div className="text-center py-6">
              <div className="text-5xl mb-3">🙏</div>
              <p className="font-display text-gold-400 text-xl">Thank you for your blessings!</p>
              <p className="text-white/40 text-sm mt-1 font-body">Your message is awaiting approval.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-display text-gold-400 font-semibold text-lg mb-2">Leave Your Blessings 💌</h3>
              <input className="rsvp-input" style={{ background: 'rgba(255,255,255,0.05)', color: 'white', borderColor: 'rgba(212,175,55,0.3)' }}
                placeholder="Your name" value={name} onChange={e => setName(e.target.value)} required />
              <textarea className="rsvp-input resize-none" rows={3} style={{ background: 'rgba(255,255,255,0.05)', color: 'white', borderColor: 'rgba(212,175,55,0.3)' }}
                placeholder="Write your blessings for the couple..." value={msg} onChange={e => setMsg(e.target.value)} required />
              <button type="submit" disabled={loading}
                className="w-full py-3 rounded-xl font-display font-bold text-sm tracking-wider transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #D4AF37, #9a7a1f)', color: '#1a0a0a' }}>
                {loading ? 'Sending...' : '✨ Send Blessings'}
              </button>
            </form>
          )}
        </div>

        {/* Messages grid */}
        {messages.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {messages.map(m => (
              <div key={m.id} className="rounded-2xl p-5 border border-gold-500/10 relative"
                style={{ background: 'linear-gradient(145deg, rgba(45,21,21,0.8), rgba(26,10,10,0.6))' }}>
                <div className="text-gold-500 text-2xl mb-2">"</div>
                <p className="font-body text-white/70 text-sm leading-relaxed italic mb-4">{m.message}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{m.guestSide === 'Bride' ? '💗' : '💙'}</span>
                    <span className="font-display text-gold-400 text-sm font-semibold">{m.guestName}</span>
                  </div>
                  <span className="text-white/20 text-xs">{m.guestSide === 'Bride' ? 'Team Bride' : 'Team Groom'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
