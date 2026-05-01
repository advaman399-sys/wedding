'use client'

export default function SettingsAdminPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div className="border-b border-white/10 pb-4">
        <h1 className="font-display text-2xl font-bold text-gold-400">⚙️ Settings & Help</h1>
        <p className="text-white/40 text-sm">Configuration information and quick reference</p>
      </div>

      {/* Auth info */}
      <div className="rounded-2xl p-6 border border-gold-500/20 space-y-4" style={{ background: 'rgba(212,175,55,0.05)' }}>
        <h3 className="font-display text-gold-400 font-semibold text-lg">🔐 Admin Authentication</h3>
        <p className="text-white/60 text-sm font-body">
          Admin credentials are set via environment variables. Do not hard-code passwords in code.
        </p>
        <div className="space-y-2 text-sm font-body">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
            <code className="text-gold-400 text-xs">ADMIN_EMAIL</code>
            <span className="text-white/40">— Set in Replit Secrets</span>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
            <code className="text-gold-400 text-xs">ADMIN_PASSWORD</code>
            <span className="text-white/40">— Set in Replit Secrets</span>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
            <code className="text-gold-400 text-xs">DATABASE_URL</code>
            <span className="text-white/40">— file:./dev.db</span>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
            <code className="text-gold-400 text-xs">JWT_SECRET</code>
            <span className="text-white/40">— Change to a random secure string</span>
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="rounded-2xl p-6 border border-white/10 space-y-4" style={{ background: 'rgba(45,21,21,0.5)' }}>
        <h3 className="font-display text-gold-400 font-semibold text-lg">🔗 Quick Links</h3>
        <div className="space-y-2">
          {[
            { label: 'Public Wedding Site', href: '/', icon: '🌐' },
            { label: 'RSVP Page', href: '/#rsvp', icon: '✉️' },
            { label: 'Events Page', href: '/#events', icon: '📅' },
          ].map(link => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-all text-sm font-body text-white/60 hover:text-white">
              <span>{link.icon}</span>
              {link.label}
              <span className="ml-auto text-white/30">→</span>
            </a>
          ))}
        </div>
      </div>

      {/* Tech info */}
      <div className="rounded-2xl p-6 border border-white/10 space-y-3" style={{ background: 'rgba(45,21,21,0.5)' }}>
        <h3 className="font-display text-gold-400 font-semibold text-lg">🛠️ Tech Stack</h3>
        <div className="grid grid-cols-2 gap-3 text-sm font-body">
          {[
            ['Frontend', 'Next.js 14 + React'],
            ['Styling', 'Tailwind CSS'],
            ['Database', 'SQLite via Prisma'],
            ['Auth', 'JWT Cookies'],
            ['Images', 'Local /uploads folder'],
            ['CSV Export', 'Built-in API routes'],
          ].map(([k, v]) => (
            <div key={k} className="p-3 rounded-xl bg-white/5">
              <div className="text-white/40 text-xs mb-0.5">{k}</div>
              <div className="text-white/70">{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Replit deployment note */}
      <div className="rounded-2xl p-6 border border-blue-500/20 space-y-3" style={{ background: 'rgba(26,35,126,0.1)' }}>
        <h3 className="font-display text-blue-400 font-semibold text-lg">🚀 Replit Deployment</h3>
        <p className="text-white/50 text-sm font-body">
          To publish this site on Replit, go to the <strong className="text-white/70">Deployments</strong> tab in your Replit project and follow the deployment wizard. Make sure all Secrets (env vars) are configured before deploying.
        </p>
        <div className="text-xs text-white/30 font-body space-y-1">
          <p>1. Set ADMIN_EMAIL, ADMIN_PASSWORD, DATABASE_URL, JWT_SECRET in Replit Secrets</p>
          <p>2. Run: <code className="text-gold-400">npx prisma migrate deploy</code></p>
          <p>3. Run: <code className="text-gold-400">npm run seed</code></p>
          <p>4. Click Deploy → Autoscale in Replit</p>
        </div>
      </div>
    </div>
  )
}
