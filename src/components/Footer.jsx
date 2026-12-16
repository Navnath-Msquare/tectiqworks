import { motion } from 'framer-motion'
import TectiqLogo from './TectiqLogo'
import { Phone, Mail, MapPin, Clock, ShieldCheck } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

const FOOTER_DATA = {
  fullName: 'TectiqWorks Solutions',
  tagline: 'Software Developing Company',
  founder: 'Prashant Deepak Suryawanshi',
  phones: [
    { label: '+91 99606 33190', raw: '9960633190', tel: 'tel:+919960633190' },
    { label: '+91 70289 44331', raw: '7028944331', tel: 'tel:+917028944331' },
  ],
  whatsappUrl:
    'https://wa.me/917028944331?text=Hello%20TectiqWorks%20Solutions!%20I%20would%20like%20to%20connect.',
  email: 'prash.sury@gmail.com',
  address: {
    full: 'B 437, Gera Imperium Gateway, Kasarwadi, Near Kamalasagar Hotel, Pune 411034',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Gera+Imperium+Gateway+Kasarwadi+Pune+411034',
  },
  hours: 'Mon – Sat: 9:30 AM – 7:00 PM IST',
  services: [
    'Website & Mobile Application',
    'Customer Relationship Management',
    'Inventory & Business Management',
    'Appointment & Scheduling Software',
  ],
  quickLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#050F2C] bg-navy-circuit text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-5">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-6 pb-6 border-b border-white/10">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-4 space-y-2.5"
          >
            <TectiqLogo variant="dark" compact />
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              <strong className="text-white">{FOOTER_DATA.tagline}</strong> in Kasarwadi, Pune —
              Custom Web Development, Android &amp; iOS Mobile Apps, CRM, Inventory ERP, and
              Business Automation across India.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-sky-400/25 text-[11px] font-semibold text-sky-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Expert &amp; Trusted • Pune</span>
            </div>
          </motion.div>

          {/* Quick Links (2-column compact grid) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="lg:col-span-2 space-y-2"
          >
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-1.5 text-xs">
              {FOOTER_DATA.quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-sky-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Core Services */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="lg:col-span-3 space-y-2"
          >
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Our Services
            </h4>
            <ul className="space-y-1.5 text-xs">
              {FOOTER_DATA.services.map((service) => (
                <li key={service}>
                  <a href="#services" className="hover:text-sky-400 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Details, Email & Location */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.18 }}
            className="lg:col-span-3 space-y-2"
          >
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Contact &amp; Location
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="font-semibold text-slate-200">
                  <a href={FOOTER_DATA.phones[0].tel} className="hover:text-sky-300">
                    {FOOTER_DATA.phones[0].raw}
                  </a>{' '}
                  /{' '}
                  <a href={FOOTER_DATA.phones[1].tel} className="hover:text-sky-300">
                    {FOOTER_DATA.phones[1].raw}
                  </a>
                </span>
              </li>

              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a
                  href={`mailto:${FOOTER_DATA.email}`}
                  className="font-semibold text-slate-200 hover:text-sky-300 transition-colors break-all"
                >
                  {FOOTER_DATA.email}
                </a>
              </li>

              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-snug">{FOOTER_DATA.address.full}</span>
              </li>

              <li className="flex items-center gap-2 text-slate-400">
                <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{FOOTER_DATA.hours}</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={FOOTER_DATA.address.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-sky-300 hover:text-white transition-colors"
              >
                Open in Google Maps
              </a>
             
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400"
        >
          <p>
            © {CURRENT_YEAR} {FOOTER_DATA.fullName}. All rights reserved.
          </p>
          <p>
            Founder: <span className="text-slate-200 font-semibold">{FOOTER_DATA.founder}</span> •{' '}
            <span>Pune, India</span>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
