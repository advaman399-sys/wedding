'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      if (res.ok) {
        router.push('/admin/dashboard')
      } else {
        const data = await res.json()
        setError(data.error || 'Invalid credentials')
      }
    } catch {
      setError('Connection error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #1a0a0a 0%, #2d1515 50%, #1a0a0a 100%)' }}>

      {/* Background mandala */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-gold-500 animate-spin-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-gold-500" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">👑</div>
          <h1 className="font-display text-3xl font-bold text-gold-400 mb-1">Admin Panel</h1>
          <p className="text-white/40 text-sm font-body">Royal Wedding Management</p>
        </div>

        {/* Card */}
        <div className="rounded-3xl p-8 border border-gold-500/20"
          style={{ background: 'rgba(45,21,21,0.8)', backdropFilter: 'blur(20px)' }}>

          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gold-500/20">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #8B0000)' }}>🔐</div>
            <h2 className="font-display text-lg font-semibold text-white">Secure Login</h2>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-gold-400 text-sm font-display mb-1.5">Admin Email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)} required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-gold-500/20 text-white placeholder-white/30 focus:outline-none focus:border-gold-500 transition-colors font-body"
                placeholder="admin@wedding.com"
              />
            </div>
            <div>
              <label className="block text-gold-400 text-sm font-display mb-1.5">Password</label>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)} required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-gold-500/20 text-white placeholder-white/30 focus:outline-none focus:border-gold-500 transition-colors font-body"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-red-400 text-sm text-center">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl font-display font-bold tracking-wider transition-all hover:scale-105 disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #9a7a1f)', color: '#1a0a0a' }}>
              {loading ? '⏳ Signing in...' : '🚪 Enter Admin Panel'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <a href="/" className="text-white/30 text-xs hover:text-white/60 transition-colors">
              ← Back to Wedding Site
            </a>
          </div>
        </div>

        <p className="text-center text-white/20 text-xs mt-4">
          Set ADMIN_EMAIL and ADMIN_PASSWORD in Replit Secrets
        </p>
      </div>
    </div>
  )
}
