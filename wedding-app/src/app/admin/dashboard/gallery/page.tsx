'use client'
import { useEffect, useState, useRef } from 'react'

export default function GalleryAdminPage() {
  const [images, setImages] = useState<any[]>([])
  const [uploading, setUploading] = useState(false)
  const [caption, setCaption] = useState('')
  const [visibleFor, setVisibleFor] = useState('Both')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editCaption, setEditCaption] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const load = () => fetch('/api/admin/gallery', { credentials: 'include' }).then(r => r.json()).then(setImages)
  useEffect(() => { load() }, [])

  const upload = async () => {
    const file = fileRef.current?.files?.[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append('image', file)
    fd.append('caption', caption)
    fd.append('visibleFor', visibleFor)
    await fetch('/api/admin/gallery', { method: 'POST', body: fd, credentials: 'include' })
    setUploading(false)
    setCaption('')
    setVisibleFor('Both')
    if (fileRef.current) fileRef.current.value = ''
    load()
  }

  const saveCaption = async (id: number) => {
    await fetch('/api/admin/gallery', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, caption: editCaption }),
      credentials: 'include',
    })
    setEditingId(null)
    load()
  }

  const del = async (id: number) => {
    if (!confirm('Delete this image?')) return
    await fetch('/api/admin/gallery', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
      credentials: 'include',
    })
    load()
  }

  const INPUT = "px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 text-sm font-body focus:outline-none focus:border-gold-500/50"

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="font-display text-2xl font-bold text-gold-400">🖼️ Photo Gallery</h1>
        <p className="text-white/40 text-sm">{images.length} photos uploaded</p>
      </div>

      {/* Upload */}
      <div className="rounded-2xl p-6 border border-gold-500/20 space-y-4" style={{ background: 'rgba(212,175,55,0.05)' }}>
        <h3 className="font-display text-gold-400 font-semibold">Upload New Photo</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-1">
            <label className="block text-white/40 text-xs mb-1">Image File</label>
            <input ref={fileRef} type="file" accept="image/*"
              className="w-full text-sm text-white/60 file:mr-3 file:px-3 file:py-1.5 file:rounded-lg file:border-0 file:text-xs file:font-body file:cursor-pointer"
              style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '8px' }}
            />
          </div>
          <div>
            <label className="block text-white/40 text-xs mb-1">Caption</label>
            <input className={INPUT + ' w-full'} placeholder="Photo caption..." value={caption} onChange={e => setCaption(e.target.value)} />
          </div>
          <div>
            <label className="block text-white/40 text-xs mb-1">Visible For</label>
            <select className={INPUT + ' w-full'} value={visibleFor} onChange={e => setVisibleFor(e.target.value)}>
              <option value="Both">Both Sides</option>
              <option value="Bride">Bride Side Only</option>
              <option value="Groom">Groom Side Only</option>
            </select>
          </div>
        </div>
        <button onClick={upload} disabled={uploading}
          className="px-5 py-2 rounded-xl text-sm font-display font-semibold transition-all hover:scale-105 disabled:opacity-60"
          style={{ background: 'linear-gradient(135deg, #D4AF37, #9a7a1f)', color: '#1a0a0a' }}>
          {uploading ? '⏳ Uploading...' : '📤 Upload Photo'}
        </button>
      </div>

      {/* Gallery grid */}
      {images.length === 0 ? (
        <div className="text-center py-16 text-white/30">
          <div className="text-5xl mb-3">🖼️</div>
          <p>No photos yet. Upload your first photo above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map(img => (
            <div key={img.id} className="rounded-2xl overflow-hidden border border-white/10 group"
              style={{ background: 'rgba(45,21,21,0.5)' }}>
              {/* Image */}
              <div className="relative aspect-square">
                {img.imageUrl ? (
                  <img src={img.imageUrl} alt={img.caption} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-3xl bg-white/5">🌸</div>
                )}
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button onClick={() => { setEditingId(img.id); setEditCaption(img.caption || '') }}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white text-sm transition-all">
                    ✏️
                  </button>
                  <button onClick={() => del(img.id)}
                    className="p-2 rounded-full bg-red-500/30 hover:bg-red-500/50 text-red-300 text-sm transition-all">
                    🗑️
                  </button>
                </div>
              </div>

              {/* Caption edit or display */}
              <div className="p-3">
                {editingId === img.id ? (
                  <div className="flex gap-2">
                    <input className={INPUT + ' flex-1 text-xs py-1'} value={editCaption} onChange={e => setEditCaption(e.target.value)} placeholder="Caption..." />
                    <button onClick={() => saveCaption(img.id)} className="text-xs text-gold-400 hover:text-gold-300">✓</button>
                    <button onClick={() => setEditingId(null)} className="text-xs text-white/30 hover:text-white">✕</button>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-1">
                    <p className="text-white/50 text-xs truncate">{img.caption || 'No caption'}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded flex-shrink-0 ${img.visibleFor === 'Bride' ? 'bg-pink-500/20 text-pink-400' : img.visibleFor === 'Groom' ? 'bg-blue-500/20 text-blue-400' : 'bg-white/10 text-white/40'}`}>
                      {img.visibleFor}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
