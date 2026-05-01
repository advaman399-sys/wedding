'use client'

interface Props {
  family: any
  guestSide: 'Bride' | 'Groom'
  sideSettings: any
}

export default function FamilySection({ family, guestSide, sideSettings }: Props) {
  const showBoth = sideSettings?.showBothFamilies

  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #FDF5E6 0%, #FFF8F0 100%)' }}>
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-12">
          <div className="text-gold-600 font-hindi text-lg mb-2">परिवार</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-maroon-500 mb-4">
            Our <span style={{ color: '#D4AF37' }}>Families</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-px" style={{ background: 'linear-gradient(to right, transparent, #D4AF37)' }} />
            <span style={{ color: '#D4AF37' }}>✦</span>
            <div className="w-16 h-px" style={{ background: 'linear-gradient(to left, transparent, #D4AF37)' }} />
          </div>
        </div>

        <div className={`grid grid-cols-1 ${showBoth ? 'md:grid-cols-2' : ''} gap-8`}>
          {/* Bride Family */}
          {(showBoth || guestSide === 'Bride') && (
            <div className={`gold-card rounded-3xl p-8 border-2 ${guestSide === 'Bride' ? 'border-maroon-300' : 'border-gold-500/20'}`}>
              <div className="flex items-center gap-3 mb-5">
                <div className="text-4xl">👰</div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-maroon-500">Bride's Family</h3>
                  <p className="text-maroon-300 text-sm font-body italic">With love and pride</p>
                </div>
                {guestSide === 'Bride' && <span className="ml-auto text-xs bg-maroon-100 text-maroon-600 px-2 py-1 rounded-full">💗 Your Side</span>}
              </div>

              <div className="border-l-4 border-gold-400 pl-4 mb-5">
                <p className="font-display text-gray-800 font-semibold mb-1">Parents</p>
                <p className="font-body text-gray-600 italic">{family?.brideParents || 'Shri [Father] & Smt. [Mother]'}</p>
              </div>

              <p className="font-body text-gray-700 text-base leading-relaxed mb-5">
                {family?.brideFamily || 'With immense joy and pride, the family of the bride invites you to share in their happiness.'}
              </p>

              {family?.brideFamilyMessage && (
                <div className="rounded-2xl p-4 italic text-gray-600 text-sm border border-gold-500/20"
                  style={{ background: 'rgba(212,175,55,0.05)' }}>
                  "{family.brideFamilyMessage}"
                </div>
              )}
            </div>
          )}

          {/* Groom Family */}
          {(showBoth || guestSide === 'Groom') && (
            <div className={`gold-card rounded-3xl p-8 border-2 ${guestSide === 'Groom' ? 'border-royal-400' : 'border-gold-500/20'}`}>
              <div className="flex items-center gap-3 mb-5">
                <div className="text-4xl">🤵</div>
                <div>
                  <h3 className="font-display text-2xl font-bold" style={{ color: '#1a237e' }}>Groom's Family</h3>
                  <p className="text-blue-400 text-sm font-body italic">With joy and blessings</p>
                </div>
                {guestSide === 'Groom' && <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">💙 Your Side</span>}
              </div>

              <div className="border-l-4 border-gold-400 pl-4 mb-5">
                <p className="font-display text-gray-800 font-semibold mb-1">Parents</p>
                <p className="font-body text-gray-600 italic">{family?.groomParents || 'Shri [Father] & Smt. [Mother]'}</p>
              </div>

              <p className="font-body text-gray-700 text-base leading-relaxed mb-5">
                {family?.groomFamily || 'With great joy and blessings, the family of the groom welcomes you to this auspicious occasion.'}
              </p>

              {family?.groomFamilyMessage && (
                <div className="rounded-2xl p-4 italic text-gray-600 text-sm border border-gold-500/20"
                  style={{ background: 'rgba(212,175,55,0.05)' }}>
                  "{family.groomFamilyMessage}"
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
