'use client'
import { useState } from 'react'

interface Props {
  gallery: any[]
  guestSide: 'Bride' | 'Groom'
  sideSettings: any
}

export default function GallerySection({ gallery, guestSide, sideSettings }: Props) {
  const [selected, setSelected] = useState<any>(null)
  const galleryMode = sideSettings?.galleryMode || 'common'

  const filtered = (gallery || []).filter(img =>
    galleryMode === 'common' ||
    img.visibleFor === 'Both' ||
    (guestSide === 'Bride' && img.visibleFor === 'Bride') ||
    (guestSide === 'Groom' && img.visibleFor === 'Groom')
  )

  if (!filtered.length) return null

  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #1a0a0a 0%, #2d1515 100%)' }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-gold-400 font-hindi text-lg mb-2">गैलरी</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Photo <span className="gold-text">Gallery</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500" />
            <span className="text-gold-500">✦</span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map(img => (
            <div key={img.id}
              onClick={() => setSelected(img)}
              className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer border border-gold-500/20 hover:border-gold-500/60 transition-all hover:scale-105 group"
              style={{ background: 'rgba(212,175,55,0.05)' }}>
              {img.imageUrl ? (
                <img src={img.imageUrl} alt={img.caption || 'Gallery'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl">🌸</div>
              )}
              {img.caption && (
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-xs text-center">{img.caption}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={() => setSelected(null)}>
          <div className="relative max-w-3xl w-full" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelected(null)}
              className="absolute -top-10 right-0 text-white/60 hover:text-white text-3xl">✕</button>
            {selected.imageUrl ? (
              <img src={selected.imageUrl} alt={selected.caption} className="w-full rounded-2xl" />
            ) : (
              <div className="w-full h-64 flex items-center justify-center text-8xl bg-gold-500/10 rounded-2xl">🌸</div>
            )}
            {selected.caption && (
              <p className="text-center text-white/70 mt-3 font-body italic">{selected.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
