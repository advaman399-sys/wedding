'use client'

interface Props {
  sideSettings: any
  guestSide: 'Bride' | 'Groom'
}

export default function ContactSection({ sideSettings, guestSide }: Props) {
  const brideContact = (() => {
    try { return JSON.parse(sideSettings?.brideSideContact || '{}') } catch { return {} }
  })()
  const groomContact = (() => {
    try { return JSON.parse(sideSettings?.groomSideContact || '{}') } catch { return {} }
  })()

  const contact = guestSide === 'Bride' ? brideContact : groomContact
  const otherContact = guestSide === 'Bride' ? groomContact : brideContact

  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #FDF5E6, #FFF8F0)' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-gold-600 font-hindi text-lg mb-2">संपर्क</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-maroon-500 mb-3">
            Get in <span style={{ color: '#D4AF37' }}>Touch</span>
          </h2>
          <p className="font-body text-gray-500 italic">For any queries or assistance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Primary contact */}
          <div className="gold-card rounded-3xl p-8 border-2 border-gold-400/30">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl">{guestSide === 'Bride' ? '💗' : '💙'}</span>
              <h3 className="font-display text-xl font-bold text-maroon-500">
                {guestSide === 'Bride' ? "Bride's Family" : "Groom's Family"}
              </h3>
              <span className="ml-auto text-xs bg-maroon-100 text-maroon-600 rounded-full px-2 py-1">Your Side</span>
            </div>

            <div className="space-y-4">
              {contact.name && (
                <div className="flex items-center gap-3">
                  <span className="text-gold-500 w-5">👤</span>
                  <span className="font-body text-gray-700">{contact.name}</span>
                </div>
              )}
              {contact.phone && (
                <a href={`tel:${contact.phone}`}
                  className="flex items-center gap-3 hover:text-maroon-500 transition-colors group">
                  <span className="text-gold-500 w-5 group-hover:scale-110 transition-transform">📞</span>
                  <span className="font-body text-gray-700">{contact.phone}</span>
                </a>
              )}
              {contact.whatsapp && (
                <a href={`https://wa.me/${contact.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 hover:text-green-600 transition-colors group">
                  <span className="text-green-500 w-5 group-hover:scale-110 transition-transform">💬</span>
                  <span className="font-body text-gray-700">WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {/* Other side contact */}
          <div className="gold-card rounded-3xl p-8 border-2 border-gold-400/20">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl">{guestSide === 'Bride' ? '💙' : '💗'}</span>
              <h3 className="font-display text-xl font-bold text-maroon-500">
                {guestSide === 'Bride' ? "Groom's Family" : "Bride's Family"}
              </h3>
            </div>

            <div className="space-y-4">
              {otherContact.name && (
                <div className="flex items-center gap-3">
                  <span className="text-gold-500 w-5">👤</span>
                  <span className="font-body text-gray-700">{otherContact.name}</span>
                </div>
              )}
              {otherContact.phone && (
                <a href={`tel:${otherContact.phone}`}
                  className="flex items-center gap-3 hover:text-maroon-500 transition-colors group">
                  <span className="text-gold-500 w-5">📞</span>
                  <span className="font-body text-gray-700">{otherContact.phone}</span>
                </a>
              )}
              {otherContact.whatsapp && (
                <a href={`https://wa.me/${otherContact.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 hover:text-green-600 transition-colors group">
                  <span className="text-green-500 w-5">💬</span>
                  <span className="font-body text-gray-700">WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
