import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  CheckCircle2,
  Cpu,
  Globe,
  ShieldCheck,
  CalendarClock,
  Boxes,
  Users,
} from 'lucide-react'

const HERO_STATS = [
  { value: '4+', label: 'Core Enterprise Verticals' },
  { value: '100%', label: 'Custom-Built Solutions' },
  { value: '24/7', label: 'Dedicated Tech Support' },
  { value: 'Pune', label: 'Kasarwadi Tech Hub' },
]

const HEXAGON_SLIDES = [
  {
    src: '/images/slide-web.jpg',
    tag: 'Full-Stack Engineering',
    title: 'Web & Mobile Applications',
    alt: 'Custom website development and Android and iOS mobile app development in Pune by TectiqWorks Solutions',
  },
  {
    src: '/images/slide-crm.jpg',
    tag: 'Full-Stack Engineering',
    title: 'CRM & Lead Automation',
    alt: 'Custom CRM software and lead pipeline automation developed by IT company in Pune',
  },
  {
    src: '/images/slide-erp.jpg',
    tag: 'Full-Stack Engineering',
    title: 'Inventory & Business ERP',
    alt: 'Inventory management and business ERP software development in Kasarwadi, Pune',
  },
  {
    src: '/images/slide-scheduling.jpg',
    tag: 'Full-Stack Engineering',
    title: 'Smart Appointment Scheduling',
    alt: 'Appointment scheduling software and business automation portal in Pune, India',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const hexY = useTransform(scrollYProgress, [0, 1], [0, 36])
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HEXAGON_SLIDES.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  const currentSlide = HEXAGON_SLIDES[activeSlide]
  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden bg-white bg-circuit-grid pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-34 lg:pb-24"
    >
      {/* Ambient Radial Glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-blue-500/12 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.1}>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[2.75rem] xl:text-[3.45rem] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
                Custom{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#071742] via-[#1A4BA1] to-[#1D8FE1]">
                  Software Development
                </span>{' '}
                Company in Pune
              </h1>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
            >
              <span className="text-[#1A4BA1] font-semibold">TectiqWorks Solutions</span> is a trusted IT
              company in Kasarwadi, Pune serving growing businesses across India with custom{' '}
              <strong className="text-slate-900">Website &amp; Mobile App Development</strong> (Android
              &amp; iOS), <strong className="text-slate-900">CRM Software</strong>,{' '}
              <strong className="text-slate-900">Inventory &amp; ERP Systems</strong>, and{' '}
              <strong className="text-slate-900">Appointment Scheduling Automation</strong>.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#071742] hover:bg-[#1A4BA1] text-white font-semibold shadow-lg shadow-blue-950/20 transition-all duration-300 hover:-translate-y-0.5 text-center"
              >
                Explore Our Services
              </a>
              <a
                href="#solutions"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-white hover:bg-blue-50/70 text-[#071742] border border-slate-200 hover:border-[#1D8FE1] font-semibold shadow-sm transition-all duration-300 text-center"
              >
                Interactive Live Demos
              </a>
            </motion.div>

            {/* Quick Trust Points */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.38}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-slate-600 font-medium"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D8FE1]" />
                Custom Tailored Architecture
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D8FE1]" />
                End-to-End Deployment &amp; Support
              </span>
            </motion.div>

            {/* Stats Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-slate-200/80">
              {HERO_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                >
                  <div className="font-display text-2xl font-bold text-[#071742]">{stat.value}</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Poster-Inspired Hexagonal Visual Composition */}
          <motion.div
            style={{ y: hexY }}
            className="lg:col-span-6 relative flex flex-col items-center justify-center sm:min-h-[470px] lg:min-h-[450px] xl:min-h-[500px] pt-4 sm:pt-0"
          >
            <div className="relative flex items-center justify-center w-full min-h-[290px] sm:min-h-[430px] lg:min-h-[420px] xl:min-h-[480px]">
              {/* Outer Soft Ring referencing circular logo */}
              <motion.div
                style={{ scale: ringScale }}
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="absolute w-[275px] h-[275px] sm:w-[405px] sm:h-[405px] lg:w-[385px] lg:h-[385px] xl:w-[440px] xl:h-[440px] rounded-full border border-dashed border-[#1D8FE1]/35 pointer-events-none"
              />

              {/* Main Center Tech Hexagon with 4 Sliding Software Visuals */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-[250px] h-[234px] sm:w-[345px] sm:h-[322px] lg:w-[320px] lg:h-[298px] xl:w-[358px] xl:h-[334px] drop-shadow-[0_24px_45px_rgba(7,23,66,0.32)]"
              >
                <div className="w-full h-full p-2 sm:p-2.5 bg-white clip-hexagon">
                  <div className="w-full h-full clip-hexagon bg-[#071742] relative overflow-hidden flex flex-col items-center justify-center p-4 sm:p-6 text-white text-center">
                    {/* Sliding Background Images */}
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentSlide.src}
                        src={currentSlide.src}
                        alt={currentSlide.alt}
                        decoding="async"
                        fetchPriority={activeSlide === 0 ? 'high' : 'auto'}
                        initial={{ opacity: 0, x: 32, scale: 1.04 }}
                        animate={{ opacity: 0.92, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -32, scale: 0.98 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </AnimatePresence>

                    {/* Deep Navy Contrast Scrim so text stays razor sharp */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050F2C]/92 via-[#071742]/55 to-[#071742]/40 pointer-events-none" />

                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#071742]/75 backdrop-blur-md border border-sky-300/35 flex items-center justify-center mb-2 shadow-lg">
                        <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-sky-300" />
                      </div>
                      <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-sky-300 font-bold">
                        {currentSlide.tag}
                      </span>

                      <AnimatePresence mode="wait">
                        <motion.h2
                          key={currentSlide.title}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.35 }}
                          className="font-display text-sm sm:text-lg xl:text-xl font-bold mt-1 leading-tight text-white drop-shadow max-w-[190px] sm:max-w-none"
                        >
                          {currentSlide.title}
                        </motion.h2>
                      </AnimatePresence>

                      <div className="mt-2 px-2.5 sm:px-3 py-1 rounded-full bg-[#071742]/80 border border-sky-300/30 text-[10px] sm:text-[11px] font-medium text-sky-100 backdrop-blur-sm">
                        Scalable Cloud Architecture
                      </div>

                      {/* Interactive Slide Indicator Dots */}
                      <div className="mt-2.5 sm:mt-3.5 flex items-center gap-2">
                        {HEXAGON_SLIDES.map((slide, idx) => (
                          <button
                            key={slide.src}
                            type="button"
                            onClick={() => setActiveSlide(idx)}
                            aria-label={`Show ${slide.title}`}
                            className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${
                              idx === activeSlide
                                ? 'w-5 sm:w-6 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]'
                                : 'w-1.5 sm:w-2 bg-white/45 hover:bg-white/80'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Iconic "Expert & Trusted" Navy Seal Badge (from Poster) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -14 }}
                animate={{ opacity: 1, scale: 1, rotate: -8 }}
                transition={{ duration: 0.65, delay: 0.35, type: 'spring', stiffness: 180 }}
                whileHover={{ scale: 1.08, rotate: 0 }}
                className="z-30 absolute top-1 left-2 sm:top-8 sm:left-6 lg:top-6 lg:left-2 xl:top-10 xl:left-6 cursor-default"
              >
                <div className="relative w-20 h-20 sm:w-26 sm:h-26 xl:w-28 xl:h-28 rounded-full bg-[#071742] text-white shadow-[0_18px_35px_rgba(7,23,66,0.38)] border-2 border-[#1D8FE1]/70 flex flex-col items-center justify-center text-center p-2 sm:p-3">
                  <div className="absolute -top-0.5 right-2.5 sm:right-3 w-4 h-4 sm:w-5 sm:h-5 rounded-bl-xl bg-[#1D8FE1] rotate-12 opacity-90" />
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300 mb-0.5 sm:mb-1" />
                  <span className="font-display text-[10px] sm:text-xs xl:text-sm font-bold leading-tight">
                    Expert &amp;
                    <br />
                    Trusted
                  </span>
                </div>
              </motion.div>

              {/* Floating Mini Cards around the Hexagon (Tablet / iPad / Laptop / Desktop) */}
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="z-20 hidden sm:flex absolute top-4 right-2 lg:top-4 lg:right-0 xl:top-6 xl:right-2 bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-xl shadow-blue-950/10 rounded-2xl px-3.5 py-2.5 xl:px-4 xl:py-3 items-center gap-2.5 xl:gap-3"
              >
                <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-xl bg-blue-50 text-[#1A4BA1] flex items-center justify-center">
                  <Globe className="w-4 h-4 xl:w-5 xl:h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Web &amp; Mobile Apps</div>
                  <div className="text-[11px] text-emerald-600 font-semibold">Live Sync Active</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="z-20 hidden sm:flex absolute bottom-6 left-2 lg:bottom-4 lg:left-0 xl:bottom-8 xl:left-2 bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-xl shadow-blue-950/10 rounded-2xl px-3.5 py-2.5 xl:px-4 xl:py-3 items-center gap-2.5 xl:gap-3"
              >
                <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-xl bg-[#071742] text-sky-300 flex items-center justify-center">
                  <Users className="w-4 h-4 xl:w-5 xl:h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">CRM Automation</div>
                  <div className="text-[11px] text-[#1A4BA1] font-semibold">+3x Lead Conversion</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="z-20 hidden sm:flex absolute bottom-6 right-2 lg:bottom-4 lg:right-0 xl:bottom-8 xl:right-0 bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-xl shadow-blue-950/10 rounded-2xl px-3.5 py-2.5 xl:px-4 xl:py-3 items-center gap-2.5 xl:gap-3"
              >
                <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-xl bg-sky-50 text-[#1D8FE1] flex items-center justify-center">
                  <Boxes className="w-4 h-4 xl:w-5 xl:h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Inventory &amp; Scheduling</div>
                  <div className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                    <CalendarClock className="w-3 h-3 text-[#1D8FE1]" /> Real-time Alerts
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Clean Mobile-Only Feature Pills below Hexagon (zero overlap on small phones) */}
            <div className="grid grid-cols-1 gap-2.5 w-full max-w-xs mt-5 sm:hidden">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.35 }}
                className="bg-white border border-slate-200/80 shadow-md rounded-2xl px-3.5 py-2.5 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1A4BA1] flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Web &amp; Mobile Apps</div>
                  <div className="text-[11px] text-emerald-600 font-semibold">Live Sync Active</div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.35, delay: 0.08 }}
                className="bg-white border border-slate-200/80 shadow-md rounded-2xl px-3.5 py-2.5 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-xl bg-[#071742] text-sky-300 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">CRM Automation</div>
                  <div className="text-[11px] text-[#1A4BA1] font-semibold">+3x Lead Conversion</div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.35, delay: 0.16 }}
                className="bg-white border border-slate-200/80 shadow-md rounded-2xl px-3.5 py-2.5 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#1D8FE1] flex items-center justify-center shrink-0">
                  <Boxes className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Inventory &amp; Scheduling</div>
                  <div className="text-[11px] text-slate-500 font-medium">Real-time Alerts</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
