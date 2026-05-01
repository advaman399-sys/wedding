'use client'
import { useState } from 'react'

interface Props {
  onSelect: (side: 'Bride' | 'Groom') => void
  sideSettings?: any
}

export default function SideSelection({ onSelect, sideSettings }: Props) {
  const [hovering, setHovering] = useState<'Bride' | 'Groom' | null>(null)
  const brideLabel = sideSettings?.brideSideLabel || 'Team Bride'
  const groomLabel = sideSettings?.groomSideLabel || 'Team Groom'

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-50 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1a0a0a 0%, #2d1515 40%, #1a0a14 70%, #0a0a1a 100%)' }}>

      {/* Background mandala */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold-500 animate-spin-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-gold-500" style={{ animation: 'spin 25s linear infinite reverse' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-gold-500 animate-spin-slow" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-2xl w-full">
        {/* Header */}
        <div className="mb-8 animate-fadeIn">
          <div className="text-5xl mb-4">🕉️</div>
          <h1 className="font-hindi text-gold-400 text-2xl mb-2 tracking-wider">
            ॐ श्री गणेशाय नमः
          </h1>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-20 h-px bg-gradient-to-r from-transparent to-gold-500" />
            <span className="text-gold-500">✦</span>
            <div className="w-20 h-px bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <h2 className="font-display text-white text-3xl md:text-4xl font-semibold mb-2">
            Royal Wedding Invitation
          </h2>
          <p className="font-body text-white/60 text-lg">
            With the blessings of Lord Ganesha
          </p>
        </div>

        {/* Question */}
        <div className="mb-8">
          <p className="font-display text-gold-300 text-xl mb-1">
            Which side are you joining from?
          </p>
          <p className="text-white/40 text-sm font-body">
            Select your team to see personalized wedding details
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
          {/* Team Bride */}
          <button
            onClick={() => onSelect('Bride')}
            onMouseEnter={() => setHovering('Bride')}
            onMouseLeave={() => setHovering(null)}
            className="group relative rounded-2xl p-6 text-center transition-all duration-500 overflow-hidden border-2"
            style={{
              background: hovering === 'Bride'
                ? 'linear-gradient(135deg, rgba(139,0,0,0.9), rgba(180,0,0,0.7))'
                : 'linear-gradient(135deg, rgba(139,0,0,0.3), rgba(100,0,0,0.2))',
              borderColor: hovering === 'Bride' ? '#D4AF37' : 'rgba(212,175,55,0.3)',
              transform: hovering === 'Bride' ? 'translateY(-4px) scale(1.02)' : 'none',
              boxShadow: hovering === 'Bride' ? '0 20px 60px rgba(139,0,0,0.5), 0 0 30px rgba(212,175,55,0.2)' : 'none',
            }}
          >
            <div className="text-5xl mb-3 transition-transform group-hover:scale-110">👰</div>
            <h3 className="font-display text-2xl font-bold mb-2"
              style={{ color: hovering === 'Bride' ? '#D4AF37' : 'rgba(255,255,255,0.9)' }}>
              {brideLabel}
            </h3>
            <p className="text-white/50 text-sm font-body">
              Celebrate with the bride's family
            </p>
            <div className="mt-4 flex justify-center gap-1">
              {'💗'.repeat(3).split('').map((c, i) => (
                <span key={i} className="text-lg opacity-60">{c}</span>
              ))}
            </div>
            {/* Corner decoration */}
            <div className="absolute top-3 right-3 text-gold-500/30 text-lg">✦</div>
            <div className="absolute bottom-3 left-3 text-gold-500/30 text-lg">✦</div>
          </button>

          {/* Team Groom */}
          <button
            onClick={() => onSelect('Groom')}
            onMouseEnter={() => setHovering('Groom')}
            onMouseLeave={() => setHovering(null)}
            className="group relative rounded-2xl p-6 text-center transition-all duration-500 overflow-hidden border-2"
            style={{
              background: hovering === 'Groom'
                ? 'linear-gradient(135deg, rgba(26,35,126,0.9), rgba(13,71,161,0.7))'
                : 'linear-gradient(135deg, rgba(26,35,126,0.3), rgba(13,71,161,0.2))',
              borderColor: hovering === 'Groom' ? '#D4AF37' : 'rgba(212,175,55,0.3)',
              transform: hovering === 'Groom' ? 'translateY(-4px) scale(1.02)' : 'none',
              boxShadow: hovering === 'Groom' ? '0 20px 60px rgba(26,35,126,0.5), 0 0 30px rgba(212,175,55,0.2)' : 'none',
            }}
          >
            <div className="text-5xl mb-3 transition-transform group-hover:scale-110">🤵</div>
            <h3 className="font-display text-2xl font-bold mb-2"
              style={{ color: hovering === 'Groom' ? '#D4AF37' : 'rgba(255,255,255,0.9)' }}>
              {groomLabel}
            </h3>
            <p className="text-white/50 text-sm font-body">
              Celebrate with the groom's family
            </p>
            <div className="mt-4 flex justify-center gap-1">
              {'💙'.repeat(3).split('').map((c, i) => (
                <span key={i} className="text-lg opacity-60">{c}</span>
              ))}
            </div>
            <div className="absolute top-3 right-3 text-gold-500/30 text-lg">✦</div>
            <div className="absolute bottom-3 left-3 text-gold-500/30 text-lg">✦</div>
          </button>
        </div>

        {/* Bottom decoration */}
        <div className="flex items-center justify-center gap-3 text-gold-500/40">
          <span>🌸</span>
          <span className="text-xs font-body tracking-widest text-white/30">ROYAL WEDDING</span>
          <span>🌸</span>
        </div>
      </div>
    </div>
  )
}
