import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Smartphone,
  Users,
  Boxes,
  CalendarCheck,
  TrendingUp,
  CheckCircle2,
  Package,
  Clock,
  BellRing,
} from 'lucide-react'

const SOLUTIONS = [
  {
    id: 'web-mobile',
    icon: Smartphone,
    title: 'Website & Mobile Application',
    shortTitle: 'Web & Mobile Apps',
    description:
      'Custom responsive websites, progressive web apps, e-commerce storefronts, and cross-platform Android & iOS mobile applications engineered with clean UI and rock-solid backend APIs.',
    highlights: [
      'Responsive React & Next-Gen Web Apps',
      'Android & iOS Mobile Applications',
      'Payment Gateway & API Integrations',
      'SEO-Ready & Lightning-Fast Performance',
    ],
    metric: '99.9% Uptime Architecture',
  },
  {
    id: 'crm',
    icon: Users,
    title: 'Customer Relationship Management',
    shortTitle: 'CRM Software',
    description:
      'Tailored CRM platforms that centralize customer data, track every sales enquiry, automate follow-up reminders, and give management real-time conversion visibility.',
    highlights: [
      'Visual Lead & Deal Pipeline Tracking',
      'Automated WhatsApp & Email Follow-ups',
      'Role-Based Team Access & Call Logs',
      'Live Sales Forecasting & Reports',
    ],
    metric: '3x Faster Lead Follow-up',
  },
  {
    id: 'inventory',
    icon: Boxes,
    title: 'Inventory & Business Management',
    shortTitle: 'Inventory & ERP',
    description:
      'Complete business management & ERP solutions with real-time stock alerts, GST invoicing, purchase orders, vendor tracking, and profit analytics across warehouses or retail counters.',
    highlights: [
      'Real-Time Stock & Low-Inventory Alerts',
      'GST Billing, Barcode & Invoice Generation',
      'Purchase Orders & Supplier Ledger',
      'Multi-Branch Profit & Loss Dashboards',
    ],
    metric: 'Zero Stockout Visibility',
  },
  {
    id: 'scheduling',
    icon: CalendarCheck,
    title: 'Appointment & Scheduling Software',
    shortTitle: 'Smart Scheduling',
    description:
      'Smart scheduling software designed for clinics, salons, consultants, service centers, and enterprises—complete with self-booking portals, staff calendars, and automated reminders.',
    highlights: [
      '24/7 Self-Service Online Booking Portal',
      'Automated SMS / WhatsApp Reminders',
      'Doctor, Staff & Resource Slot Allocation',
      'No-Show Reduction & Reschedule Flows',
    ],
    metric: '70% Less Manual Coordination',
  },
]

const SLOTS = ['10:00 AM', '11:30 AM', '02:00 PM', '04:30 PM', '06:00 PM']

export default function SolutionsShowcase({ onSelectService }) {
  const [activeId, setActiveId] = useState('web-mobile')
  const [selectedSlot, setSelectedSlot] = useState('11:30 AM')

  const activeService = SOLUTIONS.find((s) => s.id === activeId) || SOLUTIONS[0]

  return (
    <section id="solutions" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-[#1A4BA1] text-xs font-bold uppercase tracking-wider mb-3">
            Business Software Solutions • Pune, India
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950">
            CRM, ERP &amp; <span className="text-[#1A4BA1]">Business Automation</span> Outcomes
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            Streamline daily workflows, centralize business data, and cut manual work with custom
            web, mobile, CRM, inventory management, and appointment scheduling software.
          </p>
        </motion.div>

        {/* Interactive Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mb-8 sm:mb-10"
        >
          {SOLUTIONS.map((service) => {
            const Icon = service.icon
            const isActive = service.id === activeId
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                className={`relative inline-flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#071742] text-white shadow-lg shadow-blue-950/20'
                    : 'bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#1A4BA1]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-sky-300' : 'text-[#1A4BA1]'}`} />
                <span className="truncate">{service.shortTitle}</span>
              </button>
            )
          })}
        </motion.div>

        {/* Preview Stage */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50/40 p-4 sm:p-7 lg:p-10 shadow-xl shadow-slate-200/60"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Description */}
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A4BA1]/10 text-[#1A4BA1] text-xs font-bold">
                  {activeService.metric}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                  {activeService.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  {activeService.description}
                </p>

                <div className="space-y-2.5 pt-1">
                  {activeService.highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#1D8FE1] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3">
                  <a
                    href="#contact"
                    onClick={() => onSelectService?.(activeService.title)}
                    className="inline-flex items-center px-6 py-3 rounded-full bg-[#1A4BA1] hover:bg-[#071742] text-white text-sm font-semibold shadow-md transition-colors"
                  >
                    Build This for My Business
                  </a>
                </div>
              </div>

              {/* Right Interactive Live UI Mockup */}
              <div className="lg:col-span-7">
                {activeId === 'web-mobile' && (
                  <div className="relative rounded-2xl bg-[#071742] p-5 sm:p-7 text-white shadow-2xl overflow-hidden">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-rose-400" />
                        <span className="w-3 h-3 rounded-full bg-amber-400" />
                        <span className="w-3 h-3 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-xs text-sky-300 font-mono">app.tectiqworks.in</span>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2 rounded-xl bg-white/10 border border-white/15 p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-sky-300">Web Platform</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                            99 Performance
                          </span>
                        </div>
                        <div className="h-24 rounded-lg bg-gradient-to-r from-[#1A4BA1]/80 to-[#1D8FE1]/80 p-3 flex flex-col justify-between">
                          <div className="text-sm font-bold">Unified Web + Mobile API</div>
                          <div className="flex gap-2">
                            <span className="px-2 py-0.5 rounded bg-white/20 text-[10px]">React</span>
                            <span className="px-2 py-0.5 rounded bg-white/20 text-[10px]">Android</span>
                            <span className="px-2 py-0.5 rounded bg-white/20 text-[10px]">iOS</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="rounded-lg bg-white/5 p-2.5">
                            <div className="text-slate-300">Active Users</div>
                            <div className="font-display text-lg font-bold text-white">14.8k+</div>
                          </div>
                          <div className="rounded-lg bg-white/5 p-2.5">
                            <div className="text-slate-300">Load Time</div>
                            <div className="font-display text-lg font-bold text-sky-300">0.4s</div>
                          </div>
                        </div>
                      </div>

                      {/* Mobile App Frame */}
                      <div className="rounded-2xl bg-slate-950 border-2 border-sky-400/40 p-3 flex flex-col justify-between">
                        <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto mb-2" />
                        <div className="space-y-2">
                          <div className="rounded-lg bg-[#1D8FE1]/25 p-2 text-[11px] font-semibold text-sky-200">
                            Mobile Companion App
                          </div>
                          <div className="rounded-lg bg-white/10 p-2 text-[10px] text-slate-300">
                            Push Notifications Enabled
                          </div>
                          <div className="rounded-lg bg-white/10 p-2 text-[10px] text-slate-300">
                            UPI &amp; Card Checkout Ready
                          </div>
                        </div>
                        <div className="mt-3 py-1.5 rounded-lg bg-[#1D8FE1] text-center text-[11px] font-bold">
                          iOS &amp; Android
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeId === 'crm' && (
                  <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#1A4BA1]">
                          Live CRM Pipeline
                        </div>
                        <div className="font-display text-lg font-bold text-slate-900">
                          Monthly Deal Tracker
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                        <TrendingUp className="w-3.5 h-3.5" /> +38% Conversion
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {[
                        {
                          stage: 'New Enquiries',
                          badge: 'bg-blue-100 text-[#1A4BA1]',
                          deals: [
                            { name: 'Web & Mobile App Lead', val: '₹2.4L' },
                            { name: 'Appointment Portal', val: '₹95K' },
                          ],
                        },
                        {
                          stage: 'Demo Scheduled',
                          badge: 'bg-amber-100 text-amber-800',
                          deals: [
                            { name: 'Custom CRM Suite', val: '₹3.1L' },
                            { name: 'Inventory & GST ERP', val: '₹1.8L' },
                          ],
                        },
                        {
                          stage: 'Closed Won',
                          badge: 'bg-emerald-100 text-emerald-800',
                          deals: [
                            { name: 'Scheduling Automation', val: '₹2.9L' },
                            { name: 'Multi-Branch Business ERP', val: '₹4.2L' },
                          ],
                        },
                      ].map((col) => (
                        <div key={col.stage} className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                          <div className="flex items-center justify-between mb-2.5">
                            <span className="text-xs font-bold text-slate-800">{col.stage}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${col.badge}`}>
                              {col.deals.length}
                            </span>
                          </div>
                          <div className="space-y-2">
                            {col.deals.map((deal) => (
                              <div
                                key={deal.name}
                                className="rounded-lg bg-white border border-slate-200 p-2.5 shadow-xs"
                              >
                                <div className="text-xs font-semibold text-slate-900">{deal.name}</div>
                                <div className="text-[11px] font-bold text-[#1A4BA1] mt-1">{deal.val}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeId === 'inventory' && (
                  <div className="rounded-2xl bg-[#071742] text-white p-5 sm:p-6 shadow-2xl">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-2.5">
                        <Package className="w-5 h-5 text-sky-300" />
                        <span className="font-display font-bold text-base">
                          Inventory &amp; GST Billing Hub
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold">
                        <BellRing className="w-3.5 h-3.5" /> 2 Reorder Alerts
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
                      <div className="rounded-xl bg-white/10 p-2.5 sm:p-3">
                        <div className="text-[10px] sm:text-[11px] text-slate-300">Total SKUs</div>
                        <div className="font-display text-base sm:text-xl font-bold mt-0.5">4,280</div>
                      </div>
                      <div className="rounded-xl bg-white/10 p-2.5 sm:p-3">
                        <div className="text-[10px] sm:text-[11px] text-slate-300">Today Invoices</div>
                        <div className="font-display text-base sm:text-xl font-bold text-sky-300 mt-0.5">148</div>
                      </div>
                      <div className="rounded-xl bg-white/10 p-2.5 sm:p-3">
                        <div className="text-[10px] sm:text-[11px] text-slate-300">Warehouse Sync</div>
                        <div className="font-display text-base sm:text-xl font-bold text-emerald-300 mt-0.5">100%</div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { sku: 'SKU-401 • Industrial Valve Pack', stock: '84% Stock', width: 'w-[84%]', color: 'bg-sky-400' },
                        { sku: 'SKU-219 • Barcode Thermal Rolls', stock: '62% Stock', width: 'w-[62%]', color: 'bg-emerald-400' },
                        { sku: 'SKU-108 • Smart POS Terminals', stock: '24% Low Alert', width: 'w-[24%]', color: 'bg-amber-400' },
                      ].map((row) => (
                        <div key={row.sku} className="rounded-xl bg-white/5 border border-white/10 p-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
                            <span className="font-medium text-slate-200">{row.sku}</span>
                            <span className="font-semibold text-sky-300">{row.stock}</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 0.7 }}
                              className={`h-full rounded-full ${row.width} ${row.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeId === 'scheduling' && (
                  <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#1A4BA1]">
                          Interactive Slot Picker
                        </div>
                        <div className="font-display text-lg font-bold text-slate-900">
                          Smart Appointment Engine
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                        <Clock className="w-3.5 h-3.5 text-[#1A4BA1]" /> Auto-Reminders On
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 mb-3">
                      Click a time slot below to test instant booking confirmation:
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-5">
                      {SLOTS.map((slot) => {
                        const chosen = selectedSlot === slot
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              chosen
                                ? 'bg-[#071742] text-white border-[#071742] shadow-md'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#1D8FE1]'
                            }`}
                          >
                            {slot}
                          </button>
                        )
                      })}
                    </div>

                    <div className="rounded-xl bg-blue-50 border border-blue-200/80 p-4 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold text-[#1A4BA1]">Confirmed Slot Preview</div>
                        <div className="text-sm font-bold text-slate-900 mt-0.5">
                          Selected: {selectedSlot} • WhatsApp Reminder Queued
                        </div>
                      </div>
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
