import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react'

const CONTACT_DETAILS = {
  founder: 'Prashant Deepak Suryawanshi',
  phones: [
    { label: '+91 99606 33190', raw: '9960633190', tel: 'tel:+919960633190' },
    { label: '+91 70289 44331', raw: '7028944331', tel: 'tel:+917028944331' },
  ],
  primaryWhatsapp: '917028944331',
  email: 'prash.sury@gmail.com',
  address: {
    full: 'B 437 Gera Imperium Gateway, Kasarwadi, Near Kamalasagar Hotel, Pune 411034',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Gera+Imperium+Gateway+Kasarwadi+Pune+411034',
  },
}

const SERVICE_OPTIONS = [
  'Website & Mobile Application',
  'Customer Relationship Management',
  'Inventory & Business Management',
  'Appointment & Scheduling Software',
  'Custom Software Consultation',
]

export default function ContactSection({ selectedService, onSelectService }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const currentService = selectedService || SERVICE_OPTIONS[0]

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const whatsappUrl = `https://wa.me/${CONTACT_DETAILS.primaryWhatsapp}?text=${encodeURIComponent(
    `Hello TectiqWorks Solutions! I am interested in "${currentService}".${
      form.name ? ` Name: ${form.name}.` : ''
    }${form.message ? ` Details: ${form.message}` : ''}`
  )}`

  return (
    <section id="contact" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Poster-Inspired Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-3xl bg-[#071742] bg-navy-circuit text-white p-5 sm:p-8 lg:p-9 shadow-2xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#1D8FE1]/25 blur-3xl" />

            <div className="relative z-10 space-y-6">
              {/* "CONTACT US" badge echoing poster */}
              <div className="inline-flex items-center px-5 py-2 rounded-xl bg-[#1A4BA1] border border-sky-300/30 text-white text-sm font-bold tracking-wider uppercase shadow-md">
                Contact Us
              </div>

              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                  Let&apos;s Build Your Next Software Product
                </h2>
                <p className="text-slate-300 text-sm mt-2.5 leading-relaxed">
                  Reach out for a free consultation, project quote, or live product demo at our
                  Kasarwadi, Pune office.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-sky-300" />
                  </div>
                  <div>
                    <div className="text-xs text-sky-300 font-semibold uppercase tracking-wider">
                      Phone / Call Directly
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-0.5 text-sm font-bold">
                      {CONTACT_DETAILS.phones.map((p) => (
                        <a key={p.raw} href={p.tel} className="hover:text-sky-300 transition-colors">
                          {p.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-sky-300" />
                  </div>
                  <div>
                    <div className="text-xs text-sky-300 font-semibold uppercase tracking-wider">
                      Email Address
                    </div>
                    <a
                      href={`mailto:${CONTACT_DETAILS.email}`}
                      className="text-sm font-bold hover:text-sky-300 transition-colors break-all"
                    >
                      {CONTACT_DETAILS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-sky-300" />
                  </div>
                  <div>
                    <div className="text-xs text-sky-300 font-semibold uppercase tracking-wider">
                      Office Address
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed mt-0.5">
                      {CONTACT_DETAILS.address.full}
                    </p>
                    <a
                      href={CONTACT_DETAILS.address.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-white mt-1.5 transition-colors"
                    >
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/15">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg transition-colors"
              >
                Chat Instantly on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right: Interactive Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 lg:p-10 shadow-xl shadow-slate-200/60 flex flex-col justify-center"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-950">
                  Thank You, {form.name || 'Partner'}!
                </h3>
                <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                  Your enquiry for <strong>{currentService}</strong> is ready. You can also send
                  these details straight to <strong>{CONTACT_DETAILS.founder}</strong> on WhatsApp
                  or email for an immediate response.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold transition-colors"
                  >
                    Send Details on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-950">
                    Request a Free Project Consultation
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Tell us which software solution you need and our team will get back to you quickly.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Rajesh Kulkarni"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-[#1A4BA1] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-[#1A4BA1] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-[#1A4BA1] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Service Required *
                    </label>
                    <select
                      value={currentService}
                      onChange={(e) => onSelectService?.(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-[#1A4BA1] focus:outline-none transition-colors"
                    >
                      {SERVICE_OPTIONS.map((title) => (
                        <option key={title} value={title}>
                          {title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Project Requirements *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Briefly describe your website, mobile app, CRM, inventory, or scheduling software goals..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-[#1A4BA1] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center px-7 py-3.5 rounded-full bg-[#071742] hover:bg-[#1A4BA1] text-white text-sm font-bold shadow-lg shadow-blue-950/20 transition-all cursor-pointer"
                  >
                    Submit Enquiry
                  </button>
                
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
