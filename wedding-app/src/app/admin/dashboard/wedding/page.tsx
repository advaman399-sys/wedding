'use client'
import { useEffect, useState } from 'react'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl p-6 border border-white/10 space-y-4" style={{ background: 'rgba(45,21,21,0.5)' }}>
      <h3 className="font-display text-gold-400 font-semibold text-lg border-b border-white/10 pb-3">{title}</h3>
      {children}
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-white/60 text-xs mb-1.5 font-body">{label}</label>
      {children}
    </div>
  )
}

const INPUT = "w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-gold-500/50 text-sm font-body transition-colors"
const TEXTAREA = INPUT + " resize-none"

export default function WeddingAdminPage() {
  const [wedding, setWedding] = useState<any>({})
  const [sideSettings, setSideSettings] = useState<any>({})
  const [family, setFamily] = useState<any>({})
  const [saving, setSaving] = useState<string | null>(null)
  const [saved, setSaved] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/wedding', { credentials: 'include' })
      .then(r => r.json())
      .then(d => {
        setWedding(d.wedding || {})
        setSideSettings(d.sideSettings || {})
        setFamily(d.family || {})
      })
  }, [])

  const save = async (type: string, data: any) => {
    setSaving(type)
    await fetch('/api/admin/wedding', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, data }),
      credentials: 'include',
    })
    setSaving(null)
    setSaved(type)
    setTimeout(() => setSaved(null), 2000)
  }

  const Btn = ({ type, onClick }: { type: string; onClick: () => void }) => (
    <button onClick={onClick} disabled={saving === type}
      className="px-5 py-2 rounded-xl text-sm font-display font-semibold transition-all hover:scale-105 disabled:opacity-60"
      style={{ background: 'linear-gradient(135deg, #D4AF37, #9a7a1f)', color: '#1a0a0a' }}>
      {saving === type ? '⏳ Saving...' : saved === type ? '✅ Saved!' : '💾 Save'}
    </button>
  )

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="border-b border-white/10 pb-4">
        <h1 className="font-display text-2xl font-bold text-gold-400">Wedding Details</h1>
        <p className="text-white/40 text-sm">Edit all wedding information here. Changes save to the database immediately.</p>
      </div>

      {/* Main details */}
      <Section title="💒 Main Wedding Details">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Bride Name">
            <input className={INPUT} value={wedding.brideName || ''} onChange={e => setWedding({ ...wedding, brideName: e.target.value })} />
          </Field>
          <Field label="Groom Name">
            <input className={INPUT} value={wedding.groomName || ''} onChange={e => setWedding({ ...wedding, groomName: e.target.value })} />
          </Field>
          <Field label="Wedding Date (e.g. February 14, 2025)">
            <input className={INPUT} value={wedding.weddingDate || ''} onChange={e => setWedding({ ...wedding, weddingDate: e.target.value })} />
          </Field>
          <Field label="Background Music Link (optional)">
            <input className={INPUT} value={wedding.musicLink || ''} onChange={e => setWedding({ ...wedding, musicLink: e.target.value })} placeholder="YouTube/audio URL" />
          </Field>
        </div>
        <Field label="Main Welcome Message">
          <textarea className={TEXTAREA} rows={3} value={wedding.mainWelcomeMessage || ''} onChange={e => setWedding({ ...wedding, mainWelcomeMessage: e.target.value })} />
        </Field>
        <Field label="Bride-Side Welcome Message">
          <textarea className={TEXTAREA} rows={2} value={wedding.brideSideWelcomeMessage || ''} onChange={e => setWedding({ ...wedding, brideSideWelcomeMessage: e.target.value })} />
        </Field>
        <Field label="Groom-Side Welcome Message">
          <textarea className={TEXTAREA} rows={2} value={wedding.groomSideWelcomeMessage || ''} onChange={e => setWedding({ ...wedding, groomSideWelcomeMessage: e.target.value })} />
        </Field>
        <Field label="Blessing Text (Ganesh section)">
          <textarea className={TEXTAREA} rows={3} value={wedding.blessingText || ''} onChange={e => setWedding({ ...wedding, blessingText: e.target.value })} />
        </Field>
        <Field label="Couple Story">
          <textarea className={TEXTAREA} rows={4} value={wedding.coupleStory || ''} onChange={e => setWedding({ ...wedding, coupleStory: e.target.value })} />
        </Field>
        <div className="flex justify-end">
          <Btn type="wedding" onClick={() => save('wedding', wedding)} />
        </div>
      </Section>

      {/* Side Settings */}
      <Section title="👥 Team Labels & Side Content">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Bride Side Label">
            <input className={INPUT} value={sideSettings.brideSideLabel || ''} onChange={e => setSideSettings({ ...sideSettings, brideSideLabel: e.target.value })} placeholder="Team Bride" />
          </Field>
          <Field label="Groom Side Label">
            <input className={INPUT} value={sideSettings.groomSideLabel || ''} onChange={e => setSideSettings({ ...sideSettings, groomSideLabel: e.target.value })} placeholder="Team Groom" />
          </Field>
        </div>
        <Field label="Bride Side Content">
          <textarea className={TEXTAREA} rows={2} value={sideSettings.brideSideContent || ''} onChange={e => setSideSettings({ ...sideSettings, brideSideContent: e.target.value })} />
        </Field>
        <Field label="Groom Side Content">
          <textarea className={TEXTAREA} rows={2} value={sideSettings.groomSideContent || ''} onChange={e => setSideSettings({ ...sideSettings, groomSideContent: e.target.value })} />
        </Field>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Gallery Mode">
            <select className={INPUT} value={sideSettings.galleryMode || 'common'} onChange={e => setSideSettings({ ...sideSettings, galleryMode: e.target.value })}>
              <option value="common">Common (show all)</option>
              <option value="side-specific">Side Specific</option>
            </select>
          </Field>
          <Field label="Show Both Families">
            <select className={INPUT} value={sideSettings.showBothFamilies ? 'true' : 'false'} onChange={e => setSideSettings({ ...sideSettings, showBothFamilies: e.target.value === 'true' })}>
              <option value="false">Show only selected side</option>
              <option value="true">Show both families</option>
            </select>
          </Field>
        </div>
        <Field label="Bride Side Contact (JSON: name, phone, whatsapp)">
          <textarea className={TEXTAREA} rows={4} value={
            typeof sideSettings.brideSideContact === 'string'
              ? sideSettings.brideSideContact
              : JSON.stringify(sideSettings.brideSideContact, null, 2)
          } onChange={e => setSideSettings({ ...sideSettings, brideSideContact: e.target.value })}
            placeholder='{"name":"Bride Family","phone":"+91-XXXXXXXXXX","whatsapp":"+91-XXXXXXXXXX"}' />
        </Field>
        <Field label="Groom Side Contact (JSON: name, phone, whatsapp)">
          <textarea className={TEXTAREA} rows={4} value={
            typeof sideSettings.groomSideContact === 'string'
              ? sideSettings.groomSideContact
              : JSON.stringify(sideSettings.groomSideContact, null, 2)
          } onChange={e => setSideSettings({ ...sideSettings, groomSideContact: e.target.value })}
            placeholder='{"name":"Groom Family","phone":"+91-XXXXXXXXXX","whatsapp":"+91-XXXXXXXXXX"}' />
        </Field>
        <div className="flex justify-end">
          <Btn type="sideSettings" onClick={() => save('sideSettings', sideSettings)} />
        </div>
      </Section>

      {/* Family details */}
      <Section title="👨‍👩‍👧 Family Details">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Bride's Parents">
            <input className={INPUT} value={family.brideParents || ''} onChange={e => setFamily({ ...family, brideParents: e.target.value })} />
          </Field>
          <Field label="Groom's Parents">
            <input className={INPUT} value={family.groomParents || ''} onChange={e => setFamily({ ...family, groomParents: e.target.value })} />
          </Field>
        </div>
        <Field label="Bride Family Introduction">
          <textarea className={TEXTAREA} rows={3} value={family.brideFamily || ''} onChange={e => setFamily({ ...family, brideFamily: e.target.value })} />
        </Field>
        <Field label="Groom Family Introduction">
          <textarea className={TEXTAREA} rows={3} value={family.groomFamily || ''} onChange={e => setFamily({ ...family, groomFamily: e.target.value })} />
        </Field>
        <Field label="Bride Family Message (quoted)">
          <textarea className={TEXTAREA} rows={2} value={family.brideFamilyMessage || ''} onChange={e => setFamily({ ...family, brideFamilyMessage: e.target.value })} />
        </Field>
        <Field label="Groom Family Message (quoted)">
          <textarea className={TEXTAREA} rows={2} value={family.groomFamilyMessage || ''} onChange={e => setFamily({ ...family, groomFamilyMessage: e.target.value })} />
        </Field>
        <div className="flex justify-end">
          <Btn type="family" onClick={() => save('family', family)} />
        </div>
      </Section>
    </div>
  )
}
