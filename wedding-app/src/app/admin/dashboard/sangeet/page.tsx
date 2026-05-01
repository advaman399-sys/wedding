'use client'
import { useEffect, useState } from 'react'

export default function SangeetAdminPage() {
  const [performers, setPerformers] = useState<any[]>([])
  const [side, setSide] = useState('all')
  const [status, setStatus] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (side !== 'all') params.set('side', side)
    if (status !== 'all') params.set('status', status)
    if (search) params.set('search', search)
    fetch(`/api/admin/sangeet?${params}`, { credentials: 'include' })
      .then(r => r.json()).then(d => { setPerformers(Array.isArray(d) ? d : []); setLoading(false) })
  }

  useEffect(() => { load() }, [side, status, search])

  const del = async (id: number) => {
    if (!confirm('Delete this entry?')) return
    await fetch('/api/admin/sangeet', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }), credentials: 'include' })
    load()
  }

  const exportCSV = (filterSide: string) => {
    const params = new URLSearchParams({ format: 'csv' })
    if (filterSide !== 'all') params.set('side', filterSide)
    if (status !== 'all') params.set('status', status)
    window.open(`/api/admin/sangeet?${params}`, '_blank')
  }

  const yesCount = performers.filter(p => p.danceInterestStatus === 'Yes').length
  const maybeCount = performers.filter(p => p.danceInterestStatus === 'Maybe').length
  const brideCount = performers.filter(p => p.guestSide === 'Bride').length
  const groomCount = performers.filter(p => p.guestSide === 'Groom').length

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="font-display text-2xl font-bold text-gold-400">💃 Sangeet Dance Performers</h1>
        <p className="text-white/40 text-sm">Guests who want to perform at Sangeet Night</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Performers', value: performers.length, color: 'text-gold-400' },
          { label: 'Confirmed (Yes)', value: yesCount, color: 'text-green-400' },
          { label: 'Interested (Maybe)', value: maybeCount, color: 'text-orange-400' },
          { label: 'Team Bride 💗', value: brideCount, color: 'text-pink-400' },
        ].map(s => (
          <div key={s.label} className="rounded-xl p-4 border border-white/5 text-center" style={{ background: 'rgba(45,21,21,0.5)' }}>
            <div className={`font-display text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-white/40 text-xs mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <input
          className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm font-body focus:outline-none focus:border-gold-500/50 flex-1 min-w-40"
          placeholder="🔍 Search name, song, phone..."
          value={search} onChange={e => setSearch(e.target.value)} />

        <div className="flex gap-2 flex-wrap">
          {['all', 'Bride', 'Groom'].map(s => (
            <button key={s} onClick={() => setSide(s)}
              className={`px-3 py-2 rounded-xl text-sm font-body transition-all ${side === s ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30' : 'bg-white/5 text-white/40 border border-white/5 hover:text-white'}`}>
              {s === 'all' ? 'All Sides' : s === 'Bride' ? '💗 Bride' : '💙 Groom'}
            </button>
          ))}
        </div>

        <div className="flex gap-2 flex-wrap">
          {['all', 'Yes', 'Maybe'].map(s => (
            <button key={s} onClick={() => setStatus(s)}
              className={`px-3 py-2 rounded-xl text-sm font-body transition-all ${status === s ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30' : 'bg-white/5 text-white/40 border border-white/5 hover:text-white'}`}>
              {s === 'all' ? 'All Status' : s === 'Yes' ? '✅ Yes' : '🤔 Maybe'}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button onClick={() => exportCSV('all')}
            className="px-3 py-2 rounded-xl text-xs font-body border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-all whitespace-nowrap">
            📥 Export All
          </button>
          <button onClick={() => exportCSV('Bride')}
            className="px-3 py-2 rounded-xl text-xs font-body border border-pink-500/20 text-pink-400/60 hover:text-pink-400 transition-all whitespace-nowrap">
            💗 Bride CSV
          </button>
          <button onClick={() => exportCSV('Groom')}
            className="px-3 py-2 rounded-xl text-xs font-body border border-blue-500/20 text-blue-400/60 hover:text-blue-400 transition-all whitespace-nowrap">
            💙 Groom CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-white/5 overflow-hidden" style={{ background: 'rgba(45,21,21,0.5)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead>
              <tr className="border-b border-white/10">
                {['Side', 'Guest Name', 'Phone', 'Status', 'Performer', '# Performers', 'Song', 'Style', 'Duration', 'Group', 'Notes', 'Date', ''].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-white/40 font-body text-xs font-normal whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={13} className="text-center py-8 text-white/30">Loading...</td></tr>
              ) : performers.length === 0 ? (
                <tr><td colSpan={13} className="text-center py-8 text-white/30">
                  <div className="text-4xl mb-2">💃</div>
                  No performers found
                </td></tr>
              ) : performers.map(p => (
                <tr key={p.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${p.guestSide === 'Bride' ? 'bg-pink-500/15 text-pink-400' : 'bg-blue-500/15 text-blue-400'}`}>
                      {p.guestSide === 'Bride' ? '💗' : '💙'} {p.guestSide}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-white font-body whitespace-nowrap">
                    <div>{p.guestName}</div>
                    <div className="text-white/30 text-xs">{p.email}</div>
                  </td>
                  <td className="px-3 py-3 text-white/60 text-xs whitespace-nowrap">{p.phone}</td>
                  <td className="px-3 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${p.danceInterestStatus === 'Yes' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}`}>
                      {p.danceInterestStatus === 'Yes' ? '✅ Yes' : '🤔 Maybe'}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-white/80 text-xs whitespace-nowrap">{p.performerName || '—'}</td>
                  <td className="px-3 py-3 text-white/60 text-xs text-center">{p.numberOfPerformers}</td>
                  <td className="px-3 py-3 text-white/60 text-xs max-w-[120px] truncate">{p.songPreference || '—'}</td>
                  <td className="px-3 py-3 text-white/60 text-xs whitespace-nowrap">{p.danceStyle || '—'}</td>
                  <td className="px-3 py-3 text-white/60 text-xs whitespace-nowrap">{p.preferredDuration || '—'}</td>
                  <td className="px-3 py-3 text-white/60 text-xs whitespace-nowrap">{p.groupName || '—'}</td>
                  <td className="px-3 py-3 text-white/40 text-xs max-w-[100px] truncate" title={p.notes}>{p.notes || '—'}</td>
                  <td className="px-3 py-3 text-white/30 text-xs whitespace-nowrap">
                    {new Date(p.createdAt).toLocaleDateString('en-IN')}
                  </td>
                  <td className="px-3 py-3">
                    <button onClick={() => del(p.id)} className="text-red-400/40 hover:text-red-400 transition-colors text-xs">🗑️</button>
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
