import { motion } from 'framer-motion'
import {
  Smartphone,
  Users,
  Boxes,
  CalendarCheck,
  Check,
} from 'lucide-react'

const SERVICES = [
  {
    id: 'web-mobile',
    icon: Smartphone,
    title: 'Website & Mobile Application',
    tagline: 'High-speed web portals & Android/iOS apps built for growth',
    description:
      'Custom responsive websites, progressive web apps, e-commerce storefronts, and cross-platform Android & iOS mobile applications engineered with clean UI and rock-solid backend APIs.',
    highlights: [
      'Responsive React & Next-Gen Web Apps',
      'Android & iOS Mobile Applications',
      'Payment Gateway & API Integrations',
      'SEO-Ready & Lightning-Fast Performance',
    ],
    metric: '99.9% Uptime Architecture',
    accent: 'from-blue-500 to-cyan-400',
  },
  {
    id: 'crm',
    icon: Users,
    title: 'Customer Relationship Management',
    tagline: 'Turn leads into loyal customers with automated pipelines',
    description:
      'Tailored CRM platforms that centralize customer data, track every sales enquiry, automate follow-up reminders, and give management real-time conversion visibility.',
    highlights: [
      'Visual Lead & Deal Pipeline Tracking',
      'Automated WhatsApp & Email Follow-ups',
      'Role-Based Team Access & Call Logs',
      'Live Sales Forecasting & Reports',
    ],
    metric: '3x Faster Lead Follow-up',
    accent: 'from-indigo-500 to-blue-400',
  },
  {
    id: 'inventory',
    icon: Boxes,
    title: 'Inventory & Business Management',
    tagline: 'Total control over stock, billing, suppliers & multi-branch ops',
    description:
      'Complete business management & ERP solutions with real-time stock alerts, GST invoicing, purchase orders, vendor tracking, and profit analytics across warehouses or retail counters.',
    highlights: [
      'Real-Time Stock & Low-Inventory Alerts',
      'GST Billing, Barcode & Invoice Generation',
      'Purchase Orders & Supplier Ledger',
      'Multi-Branch Profit & Loss Dashboards',
    ],
    metric: 'Zero Stockout Visibility',
    accent: 'from-sky-500 to-teal-400',
  },
  {
    id: 'scheduling',
    icon: CalendarCheck,
    title: 'Appointment & Scheduling Software',
    tagline: 'Effortless online booking & automated slot management',
    description:
      'Smart scheduling software designed for clinics, salons, consultants, service centers, and enterprises—complete with self-booking portals, staff calendars, and automated reminders.',
    highlights: [
      '24/7 Self-Service Online Booking Portal',
      'Automated SMS / WhatsApp Reminders',
      'Doctor, Staff & Resource Slot Allocation',
      'No-Show Reduction & Reschedule Flows',
    ],
    metric: '70% Less Manual Coordination',
    accent: 'from-blue-600 to-sky-400',
  },
]

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="relative py-16 sm:py-24 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Deep Navy Poster-Inspired Services Container with Electric Blue Left Edge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.06 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl bg-[#071742] bg-navy-circuit text-white shadow-[0_30px_70px_-15px_rgba(7,23,66,0.45)] overflow-hidden"
        >
          {/* Poster Signature: Glowing Electric Blue Left Vertical Accent Bar */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="origin-top absolute left-0 top-0 bottom-0 w-2 sm:w-3 bg-gradient-to-b from-[#38BDF8] via-[#1D8FE1] to-[#1A4BA1]"
          />

          {/* Ambient Glow inside dark panel */}
          <div className="pointer-events-none absolute -top-28 right-0 w-96 h-96 rounded-full bg-[#1D8FE1]/20 blur-3xl" />

          <div className="relative z-10 p-5 sm:p-9 lg:p-12 xl:p-14 pl-7 sm:pl-12 lg:pl-14">
            {/* Header matching Poster's "Our Services:" Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
            >
              <div>
                <div className="inline-flex items-center px-5 py-1.5 rounded-xl border border-sky-300/40 bg-white/5 text-sky-200 text-sm font-semibold tracking-wide mb-4">
                  Our Services
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight">
                  Software Solutions Built to{' '}
                  <span className="text-sky-400">Scale Every Operation</span>
                </h2>
              </div>
              <p className="text-slate-300 max-w-md text-sm sm:text-base leading-relaxed">
                Dedicated end-to-end engineering for ambitious startups, SMEs, clinics, retailers, and
                growing enterprises across Pune &amp; India.
              </p>
            </motion.div>

            {/* 4 Core Services Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {SERVICES.map((service, index) => {
                const Icon = service.icon
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.14 }}
                    transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -5 }}
                    className="group relative rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/12 hover:border-sky-400/50 p-5 sm:p-6 lg:p-7 backdrop-blur-md transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                        <div
                          className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${service.accent} p-0.5 shadow-lg shadow-blue-950/40`}
                        >
                          <div className="w-full h-full rounded-[14px] bg-[#071742] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                            <Icon className="w-6 h-6 text-sky-300 group-hover:text-white transition-colors" />
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-sky-400/15 border border-sky-400/25 text-sky-300 text-xs font-semibold">
                          {service.metric}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed mb-5">
                        {service.description}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {service.highlights.map((point, pointIdx) => (
                          <motion.li
                            key={point}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 0.3, delay: 0.08 + pointIdx * 0.05 }}
                            className="flex items-center gap-2.5 text-sm text-slate-200"
                          >
                            <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{point}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="text-xs font-medium text-sky-200/80">{service.tagline}</span>
                      <a
                        href="#contact"
                        onClick={() => onSelectService?.(service.title)}
                        className="inline-flex items-center text-sm font-semibold text-sky-300 hover:text-white shrink-0 ml-3 transition-colors"
                      >
                        Request Demo
                      </a>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
