'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const NAV = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: '🏠' },
  { href: '/admin/dashboard/wedding', label: 'Wedding Details', icon: '💒' },
  { href: '/admin/dashboard/events', label: 'Events', icon: '📅' },
  { href: '/admin/dashboard/gallery', label: 'Gallery', icon: '🖼️' },
  { href: '/admin/dashboard/rsvp', label: 'RSVP Responses', icon: '✉️' },
  { href: '/admin/dashboard/sangeet', label: 'Sangeet Performers', icon: '💃' },
  { href: '/admin/dashboard/messages', label: 'Guest Messages', icon: '💬' },
  { href: '/admin/dashboard/settings', label: 'Settings', icon: '⚙️' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (pathname === '/admin') return <>{children}</>

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin')
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#0d0505' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-20 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:relative z-30 h-full md:h-screen w-64 flex flex-col transition-transform duration-300 admin-sidebar
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>

        {/* Logo */}
        <div className="p-6 border-b border-gold-500/10">
          <div className="flex items-center gap-3">
            <span className="text-2xl">👑</span>
            <div>
              <h1 className="font-display font-bold text-gold-400 text-sm">Admin Panel</h1>
              <p className="text-white/30 text-xs">Wedding Manager</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {NAV.map(item => {
            const active = pathname === item.href
            return (
              <Link key={item.href} href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body transition-all ${
                  active
                    ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}>
                <span className="text-base">{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gold-500/10 space-y-2">
          <a href="/" target="_blank"
            className="flex items-center gap-2 text-white/40 hover:text-white/70 text-xs px-3 py-2 transition-colors">
            🌐 View Wedding Site
          </a>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-2 text-red-400/60 hover:text-red-400 text-xs px-3 py-2 transition-colors rounded-lg hover:bg-red-400/10">
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center gap-4 px-6 py-4 border-b border-white/5"
          style={{ background: 'rgba(26,10,10,0.8)', backdropFilter: 'blur(10px)' }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden text-white/60 hover:text-white text-xl">
            ☰
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-2 text-white/40 text-xs">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            Admin
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 text-white">
          {children}
        </main>
      </div>
    </div>
  )
}
