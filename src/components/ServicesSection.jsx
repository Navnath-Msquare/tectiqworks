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
    tagline: 'Custom web development, Android & iOS apps built for growth',
    description:
      'Solve slow, outdated online presence with responsive website development in Pune and cross-platform Android & iOS mobile app development—delivering faster customer reach, secure payment APIs, and higher conversions.',
    highlights: [
      'Custom Website Development & Web Portals',
      'Android & iOS Mobile App Development',
      'Payment Gateway & Third-Party API Integration',
      'SEO-Friendly, High-Speed User Experience',
    ],
    metric: '99.9% Uptime Architecture',
    accent: 'from-blue-500 to-cyan-400',
  },
  {
    id: 'crm',
    icon: Users,
    title: 'Customer Relationship Management',
    tagline: 'Custom CRM development to eliminate missed leads & follow-ups',
    description:
      'Replace scattered spreadsheets with custom CRM software that centralizes customer enquiries, automates WhatsApp and email follow-ups, and gives sales teams clear pipeline visibility to close more deals.',
    highlights: [
      'Visual Lead & Sales Pipeline Management',
      'Automated WhatsApp & Email Follow-up Workflows',
      'Role-Based Team Tracking & Call History',
      'Real-Time Sales Forecasting & Conversion Reports',
    ],
    metric: '3x Faster Lead Follow-up',
    accent: 'from-indigo-500 to-blue-400',
  },
  {
    id: 'inventory',
    icon: Boxes,
    title: 'Inventory & Business Management',
    tagline: 'End-to-end ERP software for stock, GST billing & multi-branch control',
    description:
      'Prevent stockouts, billing errors, and manual reconciliation with custom ERP development and inventory management software—giving distributors, retailers, and enterprises real-time stock alerts and accurate GST invoicing.',
    highlights: [
      'Real-Time Stock & Low-Inventory Reorder Alerts',
      'GST Billing, Barcode Scanning & E-Invoicing',
      'Purchase Orders & Supplier Ledger Automation',
      'Multi-Branch Profit, Loss & Warehouse Analytics',
    ],
    metric: 'Zero Stockout Visibility',
    accent: 'from-sky-500 to-teal-400',
  },
  {
    id: 'scheduling',
    icon: CalendarCheck,
    title: 'Appointment & Scheduling Software',
    tagline: 'Automated booking software that reduces no-shows & manual calls',
    description:
      'Eliminate double-bookings and phone-call bottlenecks with custom appointment software for clinics, salons, consultants, and service centers—featuring 24/7 self-booking and automated WhatsApp/SMS reminders.',
    highlights: [
      '24/7 Online Self-Service Booking Portal',
      'Automated SMS & WhatsApp Appointment Reminders',
      'Doctor, Staff & Resource Calendar Sync',
      'Instant Rescheduling & No-Show Reduction',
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
                  IT &amp; Software Services in Pune
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight">
                  Web, App, CRM &amp;{' '}
                  <span className="text-sky-400">ERP Development Services</span>
                </h2>
              </div>
              <p className="text-slate-300 max-w-md text-sm sm:text-base leading-relaxed">
                Practical custom software development by an expert web developer &amp; app developer
                team in Pune—built to solve real operational bottlenecks across India.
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
