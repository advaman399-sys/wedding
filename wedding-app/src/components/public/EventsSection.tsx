'use client'

const EVENT_ICONS: Record<string, string> = {
  'Ganesh Puja': '🙏',
  'Haldi Ceremony': '💛',
  'Mehendi Ceremony': '🌿',
  'Sangeet Night': '💃',
  'Wedding Ceremony': '💒',
  'Grand Reception': '🎉',
}

const getDressColor = (dressCode: string) => {
  if (dressCode.toLowerCase().includes('yellow')) return 'bg-yellow-100 text-yellow-800'
  if (dressCode.toLowerCase().includes('green')) return 'bg-green-100 text-green-800'
  if (dressCode.toLowerCase().includes('royal')) return 'bg-purple-100 text-purple-800'
  if (dressCode.toLowerCase().includes('formal')) return 'bg-blue-100 text-blue-800'
  return 'bg-orange-100 text-orange-800'
}

interface Props {
  events: any[]
  guestSide: 'Bride' | 'Groom'
}

export default function EventsSection({ events, guestSide }: Props) {
  const filtered = (events || []).filter(e =>
    e.visibleFor === 'Both' ||
    (guestSide === 'Bride' && e.visibleFor === 'Bride') ||
    (guestSide === 'Groom' && e.visibleFor === 'Groom')
  )

  return (
    <section id="events" className="py-20 px-6"
      style={{ background: 'linear-gradient(180deg, #1a0a0a 0%, #2d1515 100%)' }}>
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <div className="text-gold-400 font-hindi text-lg mb-2">कार्यक्रम</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Wedding <span className="gold-text">Celebrations</span>
          </h2>
          <p className="font-body text-white/50 text-base max-w-xl mx-auto">
            Join us for these joyous occasions filled with love, rituals, and memories.
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500" />
            <span className="text-gold-500">🌸</span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500" />
          </div>
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((event, idx) => {
            const icon = EVENT_ICONS[event.title] || '✨'
            return (
              <div key={event.id}
                className="relative rounded-2xl overflow-hidden border border-gold-500/20 hover:border-gold-500/50 transition-all duration-300 hover:-translate-y-1"
                style={{ background: 'linear-gradient(145deg, #2d1a0a, #1a0a0a)' }}>

                {/* Top color bar */}
                <div className="h-1 w-full"
                  style={{ background: 'linear-gradient(to right, #D4AF37, #8B0000, #D4AF37)' }} />

                <div className="p-6">
                  {/* Event icon & title */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-4xl">{icon}</div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-gold-400 mb-1">
                        {event.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="text-white/60 bg-white/5 rounded px-2 py-0.5">📅 {event.date}</span>
                        <span className="text-white/60 bg-white/5 rounded px-2 py-0.5">🕐 {event.time}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-body text-white/60 text-sm leading-relaxed mb-4 italic">
                    {event.description}
                  </p>

                  {/* Venue */}
                  <div className="border-t border-gold-500/10 pt-4 space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="text-gold-400 text-sm mt-0.5">📍</span>
                      <div>
                        <div className="text-white/80 text-sm font-semibold">{event.venueName}</div>
                        <div className="text-white/40 text-xs">{event.address}</div>
                      </div>
                    </div>

                    {event.dressCode && (
                      <div className="flex items-center gap-2">
                        <span className="text-gold-400 text-sm">👗</span>
                        <span className={`text-xs rounded-full px-2 py-0.5 ${getDressColor(event.dressCode)}`}>
                          {event.dressCode}
                        </span>
                      </div>
                    )}

                    {event.mapLink && (
                      <a href={event.mapLink} target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-1.5 mt-1 text-xs text-gold-400 hover:text-gold-300 transition-colors">
                        🗺️ View on Google Maps →
                      </a>
                    )}
                  </div>

                  {/* Visibility badge */}
                  <div className="mt-3 flex justify-end">
                    <span className="text-xs text-white/20 italic">
                      {event.visibleFor === 'Both' ? '👥 All Guests' :
                        event.visibleFor === 'Bride' ? '💗 Bride Side' : '💙 Groom Side'}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center text-white/40 py-12">
            <div className="text-4xl mb-4">📅</div>
            <p>Event details will be updated soon.</p>
          </div>
        )}
      </div>
    </section>
  )
}
