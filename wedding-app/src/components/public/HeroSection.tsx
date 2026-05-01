'use client'
import { useEffect, useState } from 'react'

interface Props {
  wedding: any
  guestSide: 'Bride' | 'Groom'
}

function useCountdown(targetDate: string) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  useEffect(() => {
    const target = new Date(targetDate)
    const update = () => {
      const now = new Date()
      const diff = target.getTime() - now.getTime()
      if (diff <= 0) { setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }
    update()
    const t = setInterval(update, 1000)
    return () => clearInterval(t)
  }, [targetDate])
  return timeLeft
}

export default function HeroSection({ wedding, guestSide }: Props) {
  const timeLeft = useCountdown(wedding?.weddingDate || '2025-02-14')
  const [audioPlaying, setAudioPlaying] = useState(false)
  const welcomeMsg = guestSide === 'Bride'
    ? wedding?.brideSideWelcomeMessage
    : wedding?.groomSideWelcomeMessage

  const sideColor = guestSide === 'Bride' ? '#8B0000' : '#1a237e'
  const sideAccent = guestSide === 'Bride' ? '💗' : '💙'

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden"
      style={{
        background: `linear-gradient(160deg, #1a0a0a 0%, ${sideColor}cc 40%, #2d1a0a 100%)`,
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full border-2 border-gold-500" />
        <div className="absolute top-10 left-10 w-60 h-60 rounded-full border border-gold-500" />
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full border-2 border-gold-500" />
        <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full border border-gold-500" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-gold-500/50" />
      </div>

      {/* Top arch decoration */}
      <div className="absolute top-0 left-0 right-0 h-32 opacity-30"
        style={{ background: 'linear-gradient(to bottom, rgba(212,175,55,0.3), transparent)' }} />

      {/* Decorative border frame */}
      <div className="absolute inset-4 border border-gold-500/20 rounded-3xl pointer-events-none" />
      <div className="absolute inset-6 border border-gold-500/10 rounded-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full">
        {/* Sanskrit / Spiritual opener */}
        <div className="mb-6 animate-fadeIn">
          <div className="text-gold-400 font-hindi text-lg tracking-wider mb-1">
            ॐ श्री गणेशाय नमः
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500" />
            <span className="text-gold-500">✦</span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500" />
          </div>
        </div>

        {/* Side badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 px-4 py-1.5 mb-8 backdrop-blur-sm"
          style={{ background: `rgba(${guestSide === 'Bride' ? '139,0,0' : '26,35,126'},0.4)` }}>
          <span>{sideAccent}</span>
          <span className="text-gold-300 text-sm font-display tracking-widest">
            {guestSide === 'Bride' ? 'Team Bride' : 'Team Groom'}
          </span>
          <span>{sideAccent}</span>
        </div>

        {/* Names */}
        <div className="mb-4 animate-slideUp">
          <h1 className="font-display font-bold leading-none">
            <span className="block text-5xl md:text-7xl text-white/90 mb-2">
              {wedding?.brideName || '[Bride Name]'}
            </span>
            <span className="block text-gold-400 text-3xl md:text-4xl font-light italic my-3">
              &amp; forever
            </span>
            <span className="block text-5xl md:text-7xl text-white/90">
              {wedding?.groomName || '[Groom Name]'}
            </span>
          </h1>
        </div>

        {/* Wedding date */}
        <div className="my-6 flex items-center justify-center gap-4">
          <div className="w-20 h-px bg-gradient-to-r from-transparent to-gold-500" />
          <span className="font-display text-gold-400 text-xl tracking-wider">
            {wedding?.weddingDate || '[Wedding Date]'}
          </span>
          <div className="w-20 h-px bg-gradient-to-l from-transparent to-gold-500" />
        </div>

        {/* Welcome message */}
        {welcomeMsg && (
          <p className="font-body text-white/70 text-lg max-w-xl mx-auto mb-8 leading-relaxed italic">
            "{welcomeMsg}"
          </p>
        )}

        {/* Countdown timer */}
        <div className="flex justify-center gap-3 md:gap-5 mb-8 flex-wrap">
          {[
            { label: 'Days', value: timeLeft.days },
            { label: 'Hours', value: timeLeft.hours },
            { label: 'Minutes', value: timeLeft.minutes },
            { label: 'Seconds', value: timeLeft.seconds },
          ].map(({ label, value }) => (
            <div key={label} className="countdown-box min-w-[60px] md:min-w-[75px]">
              <div className="font-display text-3xl md:text-4xl font-bold text-gold-400 leading-none">
                {String(value).padStart(2, '0')}
              </div>
              <div className="text-white/50 text-xs tracking-widest mt-1 font-body">{label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#rsvp"
            className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 font-display font-semibold text-sm tracking-wider transition-all hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #D4AF37, #9a7a1f)',
              color: '#1a0a0a',
              boxShadow: '0 4px 20px rgba(212,175,55,0.4)',
            }}
          >
            ✉️ RSVP Now
          </a>
          <a
            href="#events"
            className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 font-display font-semibold text-sm tracking-wider border border-gold-500/40 text-gold-300 hover:border-gold-500 transition-all hover:scale-105"
          >
            📅 View Events
          </a>
        </div>

        {/* Marigold decoration */}
        <div className="mt-12 flex justify-center gap-2 text-2xl opacity-50">
          🌼🌸🪷🌸🌼
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(26,10,10,0.8))' }} />
    </section>
  )
}
