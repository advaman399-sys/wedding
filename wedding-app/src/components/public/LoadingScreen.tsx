'use client'
import { useEffect, useState } from 'react'

export default function LoadingScreen() {
  const [dots, setDots] = useState('.')
  useEffect(() => {
    const t = setInterval(() => setDots(d => d.length >= 3 ? '.' : d + '.'), 500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-[9999]"
      style={{ background: 'linear-gradient(135deg, #1a0a0a 0%, #4a0000 50%, #1a0a0a 100%)' }}>

      {/* Mandala spinner */}
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 rounded-full border-2 border-gold-500/30 animate-spin-slow" />
        <div className="absolute inset-2 rounded-full border-2 border-gold-400/40" style={{ animation: 'spin 15s linear infinite reverse' }} />
        <div className="absolute inset-4 rounded-full border border-gold-300/50 animate-spin-slow" />
        <div className="absolute inset-0 flex items-center justify-center text-4xl">
          🕉️
        </div>
      </div>

      <h1 className="font-display text-3xl text-gold-400 mb-2 animate-pulse">
        ॐ श्री गणेशाय नमः
      </h1>
      <p className="font-body text-white/60 text-sm tracking-widest">
        Loading your invitation{dots}
      </p>

      {/* Decorative border */}
      <div className="mt-8 flex items-center gap-3">
        <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500" />
        <span className="text-gold-500 text-xs">🪷</span>
        <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500" />
      </div>
    </div>
  )
}
