import { motion } from 'framer-motion'
import { Award, MapPin, Phone, Mail, ShieldCheck, CheckCircle2 } from 'lucide-react'
import TectiqLogo from './TectiqLogo'

const LEADERSHIP_INFO = {
  founder: 'Prashant Deepak Suryawanshi',
  founderRole: 'Founder & Lead Architect',
  tagline: 'Software Developing Company',
  badgeText: 'Expert & Trusted',
  phones: [
    { raw: '9960633190', tel: 'tel:+919960633190' },
    { raw: '7028944331', tel: 'tel:+917028944331' },
  ],
  email: 'prash.sury@gmail.com',
  address: {
    line1: 'B 437, Gera Imperium Gateway',
    line2: 'Kasarwadi, Near Kamalasagar Hotel',
    cityPin: 'Pune 411034, Maharashtra',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Gera+Imperium+Gateway+Kasarwadi+Pune+411034',
  },
}

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Digital Visiting-Card Inspired Leadership Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -24, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl bg-white border border-slate-200 shadow-[0_24px_60px_-15px_rgba(7,23,66,0.22)] overflow-hidden">
              {/* Top Brand Row */}
              <div className="px-6 sm:px-8 pt-7 pb-5 flex items-center justify-between gap-4 border-b border-slate-100">
                <TectiqLogo variant="light" compact />
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1A4BA1] text-xs font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Pune HQ</span>
                </div>
              </div>

              {/* Card Body echoing Visiting Card layout */}
              <div className="grid sm:grid-cols-12 items-stretch">
                {/* Cobalt-Blue Chamfered Left Block */}
                <div className="sm:col-span-5 bg-gradient-to-br from-[#14479C] to-[#0B2D70] text-white p-5 sm:p-6 xl:p-7 flex flex-col justify-between relative">
                  <div>
                    <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-sky-200 font-semibold mb-2">
                      Leadership
                    </span>
                    <h3 className="font-display text-xl xl:text-2xl font-extrabold leading-snug">
                      {LEADERSHIP_INFO.founder}
                    </h3>
                    <p className="text-sky-200 text-xs font-medium mt-2">
                      {LEADERSHIP_INFO.founderRole}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/15 flex items-center gap-2 text-xs text-sky-100">
                    <Award className="w-4 h-4 text-sky-300 shrink-0" />
                    <span>{LEADERSHIP_INFO.badgeText} Delivery</span>
                  </div>
                </div>

                {/* Crisp White Right Block */}
                <div className="sm:col-span-7 p-5 sm:p-6 xl:p-7 flex flex-col justify-center space-y-4 bg-white">
                  <a
                    href={LEADERSHIP_INFO.phones[0].tel}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-800 hover:text-[#1A4BA1] transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#071742] text-white flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <span>
                      {LEADERSHIP_INFO.phones[0].raw} / {LEADERSHIP_INFO.phones[1].raw}
                    </span>
                  </a>

                  <a
                    href={`mailto:${LEADERSHIP_INFO.email}`}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-800 hover:text-[#1A4BA1] transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#071742] text-white flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <span className="break-all">{LEADERSHIP_INFO.email}</span>
                  </a>

                  <a
                    href={LEADERSHIP_INFO.address.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-3 text-sm font-medium text-slate-700 hover:text-[#1A4BA1] transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#071742] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <span className="leading-snug">
                      {LEADERSHIP_INFO.address.line1}, {LEADERSHIP_INFO.address.line2},{' '}
                      {LEADERSHIP_INFO.address.cityPin}
                    </span>
                  </a>
                </div>
              </div>

              {/* Bottom Black Strip matching Visiting Card footer */}
              <div className="bg-slate-950 text-white px-6 py-3 flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wide">
                <span>{LEADERSHIP_INFO.tagline}</span>
                <span className="text-sky-400">Est. Pune, India</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Story & Why Businesses Trust TectiqWorks */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-[#1A4BA1] text-xs font-bold uppercase tracking-wider">
              About TectiqWorks Solutions
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
              Your Trusted IT &amp; Software Company in{' '}
              <span className="text-[#1A4BA1]">Kasarwadi, Pune</span>
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              Led by <strong>{LEADERSHIP_INFO.founder}</strong>, TectiqWorks Solutions is a
              Pune-based software development company at Gera Imperium Gateway, Kasarwadi, serving
              clients across India. We deliver custom web development, mobile app development, CRM
              software, ERP systems, and business automation that replace manual spreadsheets with
              real-time operational clarity.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {[
                {
                  title: 'Business-First Engineering',
                  desc: 'Software shaped around your exact billing, stock, and customer workflow.',
                },
                {
                  title: 'Modern Responsive Stack',
                  desc: 'Fast cloud web apps and native-feel mobile experiences on every screen.',
                },
                {
                  title: 'Transparent Pricing',
                  desc: 'Clear project milestones with zero hidden fees or bloated templates.',
                },
                {
                  title: 'Direct Local Support',
                  desc: 'Speak directly with our Pune engineering team by phone, WhatsApp, or in person.',
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.18 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 hover:border-[#1D8FE1]/60 transition-colors"
                >
                  <div className="flex items-center gap-2 font-display font-bold text-slate-900 text-sm mb-1">
                    <CheckCircle2 className="w-4 h-4 text-[#1A4BA1] shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
