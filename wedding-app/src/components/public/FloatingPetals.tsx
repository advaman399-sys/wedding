'use client'
import { useEffect, useState } from 'react'

const PETALS = ['🌸', '🌺', '🌹', '🌼', '✨', '🪷']

export default function FloatingPetals() {
  const [petals, setPetals] = useState<{ id: number; emoji: string; left: string; duration: string; delay: string; size: string }[]>([])

  useEffect(() => {
    const arr = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      emoji: PETALS[i % PETALS.length],
      left: `${Math.random() * 100}%`,
      duration: `${8 + Math.random() * 10}s`,
      delay: `${Math.random() * 10}s`,
      size: `${0.8 + Math.random() * 0.8}rem`,
    }))
    setPetals(arr)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map(p => (
        <span
          key={p.id}
          className="absolute opacity-30"
          style={{
            left: p.left,
            top: '-20px',
            fontSize: p.size,
            animation: `petal-fall ${p.duration} ${p.delay} linear infinite`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  )
}
