'use client'
import { useEffect, useState } from 'react'

export default function RSVPAdminPage() {
  const [rsvps, setRsvps] = useState<any[]>([])
  const [side, setSide] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (side !== 'all') params.set('side', side)
    if (search) params.set('search', search)
    fetch(`/api/admin/rsvp?${params}`, { credentials: 'include' })
      .then(r => r.json()).then(d => { setRsvps(Array.isArray(d) ? d : []); setLoading(false) })
  }

  useEffect(() => { load() }, [side, search])

  const del = async (id: number) => {
    if (!confirm('Delete this RSVP?')) return
    await fetch('/api/admin/rsvp', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }), credentials: 'include' })
    load()
  }

  const exportCSV = (filterSide: string) => {
    const params = new URLSearchParams({ format: 'csv' })
    if (filterSide !== 'all') params.set('side', filterSide)
    window.open(`/api/admin/rsvp?${params}`, '_blank')
  }

  const brideCount = rsvps.filter(r => r.guestSide === 'Bride').length
  const groomCount = rsvps.filter(r => r.guestSide === 'Groom').length

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="font-display text-2xl font-bold text-gold-400">RSVP Responses</h1>
        <p className="text-white/40 text-sm">{rsvps.length} total responses</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total RSVPs', value: rsvps.length, color: 'text-white' },
          { label: 'Team Bride 💗', value: brideCount, color: 'text-pink-400' },
          { label: 'Team Groom 💙', value: groomCount, color: 'text-blue-400' },
        ].map(s => (
          <div key={s.label} className="rounded-xl p-4 border border-white/5 text-center" style={{ background: 'rgba(45,21,21,0.5)' }}>
            <div className={`font-display text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-white/40 text-xs">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <input
          className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm font-body focus:outline-none focus:border-gold-500/50 flex-1 min-w-40"
          placeholder="🔍 Search by name, phone..."
          value={search} onChange={e => setSearch(e.target.value)} />
        <div className="flex gap-2">
          {['all', 'Bride', 'Groom'].map(s => (
            <button key={s} onClick={() => setSide(s)}
              className={`px-3 py-2 rounded-xl text-sm font-body transition-all ${side === s ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30' : 'bg-white/5 text-white/40 border border-white/5 hover:text-white'}`}>
              {s === 'all' ? 'All' : s === 'Bride' ? '💗 Bride' : '💙 Groom'}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => exportCSV('all')}
            className="px-3 py-2 rounded-xl text-xs font-body border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-all">
            📥 Export All
          </button>
          <button onClick={() => exportCSV('Bride')}
            className="px-3 py-2 rounded-xl text-xs font-body border border-pink-500/20 text-pink-400/60 hover:text-pink-400 transition-all">
            💗 Bride CSV
          </button>
          <button onClick={() => exportCSV('Groom')}
            className="px-3 py-2 rounded-xl text-xs font-body border border-blue-500/20 text-blue-400/60 hover:text-blue-400 transition-all">
            💙 Groom CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-white/5 overflow-hidden" style={{ background: 'rgba(45,21,21,0.5)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {['Side', 'Guest Name', 'Phone', 'Guests', 'Food', 'Dance', 'Accommodation', 'Transport', 'Submitted', ''].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-white/40 font-body text-xs font-normal whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={10} className="text-center py-8 text-white/30">Loading...</td></tr>
              ) : rsvps.length === 0 ? (
                <tr><td colSpan={10} className="text-center py-8 text-white/30">No RSVPs found</td></tr>
              ) : rsvps.map(r => (
                <tr key={r.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${r.guestSide === 'Bride' ? 'bg-pink-500/15 text-pink-400' : 'bg-blue-500/15 text-blue-400'}`}>
                      {r.guestSide === 'Bride' ? '💗' : '💙'} {r.guestSide}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-white font-body whitespace-nowrap">
                    <div>{r.guestName}</div>
                    <div className="text-white/30 text-xs">{r.email}</div>
                  </td>
                  <td className="px-4 py-3 text-white/60 font-body whitespace-nowrap">{r.phone}</td>
                  <td className="px-4 py-3 text-white/60 text-center">{r.numberOfGuests}</td>
                  <td className="px-4 py-3 text-white/60 text-xs whitespace-nowrap">{r.foodPreference}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${r.danceInterest === 'Yes' ? 'bg-gold-500/20 text-gold-400' : r.danceInterest === 'Maybe' ? 'bg-orange-500/20 text-orange-400' : 'bg-white/5 text-white/30'}`}>
                      {r.danceInterest}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-white/60 text-xs">{r.accommodationRequired ? '✅' : '—'}</td>
                  <td className="px-4 py-3 text-white/60 text-xs">{r.transportRequired ? '✅' : '—'}</td>
                  <td className="px-4 py-3 text-white/30 text-xs whitespace-nowrap">
                    {new Date(r.createdAt).toLocaleDateString('en-IN')}
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => del(r.id)} className="text-red-400/40 hover:text-red-400 transition-colors text-xs">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
