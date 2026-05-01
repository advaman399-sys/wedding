'use client'

interface Props {
  wedding: any
  family: any
  guestSide: 'Bride' | 'Groom'
  sideSettings: any
}

export default function CoupleSection({ wedding, family, guestSide, sideSettings }: Props) {
  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #FFF8F0 0%, #FDF5E6 100%)' }}>
      <div className="max-w-5xl mx-auto">

        {/* Section heading */}
        <div className="text-center mb-12">
          <div className="text-gold-500 font-hindi text-lg mb-2">हमारी कहानी</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-maroon-500 mb-4">
            Our <span style={{ color: 'var(--gold)' }}>Story</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-px" style={{ background: 'linear-gradient(to right, transparent, #D4AF37)' }} />
            <span style={{ color: '#D4AF37' }}>✦</span>
            <div className="w-16 h-px" style={{ background: 'linear-gradient(to left, transparent, #D4AF37)' }} />
          </div>
        </div>

        {/* Couple cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">

          {/* Bride card */}
          <div className={`gold-card rounded-3xl p-8 text-center border-2 transition-all ${guestSide === 'Bride' ? 'border-maroon-500 shadow-xl shadow-maroon-500/20' : 'border-gold-500/20'}`}>
            <div className="w-28 h-28 mx-auto rounded-full mb-5 flex items-center justify-center text-6xl border-4 border-gold-400/30 overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #fde8e8, #fdf5e6)' }}>
              {wedding?.heroImage ? (
                <img src={wedding.heroImage} alt="Bride" className="w-full h-full object-cover" />
              ) : '👰'}
            </div>
            <h3 className="font-display text-2xl font-bold text-maroon-500 mb-2">
              {wedding?.brideName || '[Bride Name]'}
            </h3>
            <p className="font-body text-gray-600 text-sm italic mb-4">
              {family?.brideParents || 'D/o Shri [Father] & Smt. [Mother]'}
            </p>
            {guestSide === 'Bride' && (
              <div className="mt-3 inline-flex items-center gap-1 text-xs text-maroon-500 border border-maroon-200 rounded-full px-3 py-1">
                💗 Your Team
              </div>
            )}
          </div>

          {/* Groom card */}
          <div className={`gold-card rounded-3xl p-8 text-center border-2 transition-all ${guestSide === 'Groom' ? 'border-royal-500 shadow-xl shadow-royal-500/20' : 'border-gold-500/20'}`}>
            <div className="w-28 h-28 mx-auto rounded-full mb-5 flex items-center justify-center text-6xl border-4 border-gold-400/30 overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #dbeafe, #fdf5e6)' }}>
              {wedding?.heroImage ? (
                <img src={wedding.heroImage} alt="Groom" className="w-full h-full object-cover" />
              ) : '🤵'}
            </div>
            <h3 className="font-display text-2xl font-bold" style={{ color: '#1a237e' }}>
              {wedding?.groomName || '[Groom Name]'}
            </h3>
            <p className="font-body text-gray-600 text-sm italic mb-4">
              {family?.groomParents || 'S/o Shri [Father] & Smt. [Mother]'}
            </p>
            {guestSide === 'Groom' && (
              <div className="mt-3 inline-flex items-center gap-1 text-xs text-royal-500 border border-royal-200 rounded-full px-3 py-1">
                💙 Your Team
              </div>
            )}
          </div>
        </div>

        {/* Couple story */}
        <div className="relative rounded-3xl p-8 md:p-12 text-center overflow-hidden border border-gold-500/20"
          style={{ background: 'linear-gradient(135deg, #fff8f0, #fdf5e6)' }}>
          <div className="absolute top-4 left-4 text-6xl opacity-10">💍</div>
          <div className="absolute bottom-4 right-4 text-6xl opacity-10">💍</div>

          <div className="text-gold-500 text-3xl mb-4">💕</div>
          <h3 className="font-display text-2xl font-bold text-maroon-500 mb-4">
            Our Beautiful Journey
          </h3>
          <p className="font-body text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto italic">
            "{wedding?.coupleStory || 'Two hearts, one destiny. Their journey began with a chance meeting and blossomed into a love story written in the stars.'}"
          </p>

          {/* Wedding date highlight */}
          <div className="mt-6 inline-flex items-center gap-3 rounded-full px-6 py-2 border border-gold-400/40"
            style={{ background: 'rgba(212,175,55,0.1)' }}>
            <span className="text-gold-600">📅</span>
            <span className="font-display text-gold-700 font-semibold">
              {wedding?.weddingDate || '[Wedding Date]'}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
