'use client'

export default function BlessingsSection({ wedding }: { wedding: any }) {
  return (
    <section className="py-20 px-6 text-center mandala-bg"
      style={{ background: 'linear-gradient(180deg, #1a0a0a 0%, #2d1515 50%, #1a0a0a 100%)' }}>
      <div className="max-w-3xl mx-auto">

        {/* Ganesh image / icon */}
        <div className="text-7xl mb-6 animate-float">🙏</div>

        {/* Sanskrit text */}
        <div className="font-hindi text-gold-400 text-3xl mb-4 tracking-wider">
          श्री गणेशाय नमः
        </div>

        {/* Gold divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-24 h-px bg-gradient-to-r from-transparent to-gold-500" />
          <span className="text-gold-500 text-xl">✦</span>
          <div className="w-24 h-px bg-gradient-to-l from-transparent to-gold-500" />
        </div>

        {/* Blessing title */}
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
          Divine <span className="gold-text">Blessings</span>
        </h2>

        {/* Blessing text */}
        <div className="jharokha-frame max-w-2xl mx-auto mb-8 p-8 rounded-2xl"
          style={{ background: 'rgba(212,175,55,0.05)', borderColor: 'rgba(212,175,55,0.3)' }}>
          <p className="font-body text-white/80 text-lg leading-relaxed italic">
            {wedding?.blessingText || 'May Lord Ganesha remove all obstacles from our path and bless this divine union with eternal happiness, prosperity, and love.'}
          </p>
        </div>

        {/* Decorative elements */}
        <div className="grid grid-cols-3 md:grid-cols-5 gap-4 max-w-lg mx-auto mt-10">
          {['🕉️', '🪔', '🌺', '🪔', '🕉️'].map((icon, i) => (
            <div key={i} className="text-3xl text-center opacity-60"
              style={{ animationDelay: `${i * 0.3}s` }}>
              {icon}
            </div>
          ))}
        </div>

        {/* Kalash decoration */}
        <div className="mt-10 p-6 rounded-2xl border border-gold-500/20 max-w-md mx-auto"
          style={{ background: 'rgba(212,175,55,0.05)' }}>
          <div className="text-4xl mb-3">🏺</div>
          <p className="font-display text-gold-400 text-sm tracking-widest uppercase">
            Shubh Mangal Savadhan
          </p>
          <p className="font-body text-white/50 text-sm mt-1">
            An auspicious beginning of a sacred union
          </p>
        </div>

        {/* Bottom divider */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500/50" />
          <span className="text-gold-500/50">🌸</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500/50" />
        </div>
      </div>
    </section>
  )
}
