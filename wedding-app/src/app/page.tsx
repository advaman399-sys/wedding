'use client'
import { useState, useEffect, useRef } from 'react'
import SideSelection from '@/components/public/SideSelection'
import HeroSection from '@/components/public/HeroSection'
import BlessingsSection from '@/components/public/BlessingsSection'
import CoupleSection from '@/components/public/CoupleSection'
import EventsSection from '@/components/public/EventsSection'
import FamilySection from '@/components/public/FamilySection'
import GallerySection from '@/components/public/GallerySection'
import RSVPSection from '@/components/public/RSVPSection'
import MessagesSection from '@/components/public/MessagesSection'
import ContactSection from '@/components/public/ContactSection'
import LoadingScreen from '@/components/public/LoadingScreen'
import FloatingPetals from '@/components/public/FloatingPetals'

export default function HomePage() {
  const [guestSide, setGuestSide] = useState<'Bride' | 'Groom' | null>(null)
  const [weddingData, setWeddingData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [appReady, setAppReady] = useState(false)

  useEffect(() => {
    // Check saved side
    const saved = localStorage.getItem('guestSide') as 'Bride' | 'Groom' | null
    if (saved) setGuestSide(saved)

    // Fetch data
    fetch('/api/wedding')
      .then(r => r.json())
      .then(data => {
        setWeddingData(data)
        setTimeout(() => {
          setLoading(false)
          setTimeout(() => setAppReady(true), 300)
        }, 2000)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleSideSelect = (side: 'Bride' | 'Groom') => {
    setGuestSide(side)
    localStorage.setItem('guestSide', side)
  }

  const handleSideSwitch = () => {
    setGuestSide(null)
    localStorage.removeItem('guestSide')
  }

  if (loading) return <LoadingScreen />
  if (!guestSide) return <SideSelection onSelect={handleSideSelect} sideSettings={weddingData?.sideSettings} />

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <FloatingPetals />

      {/* Switch Side Banner */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-2 text-xs"
        style={{ background: guestSide === 'Bride' ? 'rgba(139,0,0,0.95)' : 'rgba(26,35,126,0.95)' }}>
        <span className="text-gold-300 font-display font-semibold tracking-wider">
          {guestSide === 'Bride' ? '💗 Team Bride' : '💙 Team Groom'}
        </span>
        <div className="flex gap-3">
          <button
            onClick={handleSideSwitch}
            className="text-xs text-white/80 hover:text-white border border-white/30 rounded px-2 py-1 transition-all hover:border-white/60"
          >
            Switch Side
          </button>
          <a href="/admin" className="text-xs text-white/40 hover:text-white/70 transition-colors px-2 py-1">
            Admin
          </a>
        </div>
      </div>

      <div className="pt-8">
        <HeroSection wedding={weddingData?.wedding} guestSide={guestSide} />
        <BlessingsSection wedding={weddingData?.wedding} />
        <CoupleSection wedding={weddingData?.wedding} family={weddingData?.family} guestSide={guestSide} sideSettings={weddingData?.sideSettings} />
        <EventsSection events={weddingData?.events} guestSide={guestSide} />
        <FamilySection family={weddingData?.family} guestSide={guestSide} sideSettings={weddingData?.sideSettings} />
        <GallerySection gallery={weddingData?.gallery} guestSide={guestSide} sideSettings={weddingData?.sideSettings} />
        <RSVPSection events={weddingData?.events} guestSide={guestSide} />
        <MessagesSection guestSide={guestSide} initialMessages={weddingData?.messages} />
        <ContactSection sideSettings={weddingData?.sideSettings} guestSide={guestSide} />

        {/* Footer */}
        <footer className="text-center py-8 mandala-bg" style={{ background: 'linear-gradient(to bottom, #2d1515, #1a0a0a)' }}>
          <div className="text-gold-500 text-2xl mb-2">🪷</div>
          <p className="font-display text-gold-400 text-sm">
            With Love & Blessings
          </p>
          <p className="text-white/30 text-xs mt-2 font-body">
            {weddingData?.wedding?.brideName} & {weddingData?.wedding?.groomName}
          </p>
          <div className="mt-4 border-t border-white/10 pt-4">
            <a href="/admin" className="text-white/20 text-xs hover:text-white/40 transition-colors">
              ✦ Admin
            </a>
          </div>
        </footer>
      </div>
    </main>
  )
}
