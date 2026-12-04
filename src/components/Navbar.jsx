import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import TectiqLogo from './TectiqLogo'

const PRIMARY_PHONE = { raw: '7028944331', tel: 'tel:+917028944331' }

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')
  const [hoveredHref, setHoveredHref] = useState(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      const scrollPos = window.scrollY + 140
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.querySelector(NAV_LINKS[i].href)
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(NAV_LINKS[i].href)
          break
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const currentPillHref = hoveredHref || activeHref

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-lg shadow-[0_10px_35px_-12px_rgba(7,23,66,0.18)] border-b border-slate-200/70 py-2.5'
          : 'bg-white/80 backdrop-blur-md border-b border-slate-100 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => setActiveHref('#home')}
          aria-label="TectiqWorks Solutions Home"
          className="shrink-0"
        >
          <TectiqLogo variant="light" compact={scrolled} />
        </a>

        {/* Desktop Links with Smooth Sliding Color Pill */}
        <nav
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 p-1.5 rounded-full bg-slate-100/85 border border-slate-200/80 shadow-inner"
        >
          {NAV_LINKS.map((item) => {
            const isHighlighted = currentPillHref === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                onClick={() => setActiveHref(item.href)}
                className={`relative px-3 xl:px-4 py-2 text-[13px] xl:text-sm font-semibold rounded-full transition-colors duration-200 whitespace-nowrap ${
                  isHighlighted ? 'text-white' : 'text-slate-700 hover:text-[#071742]'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="navbar-sliding-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#071742] via-[#1A4BA1] to-[#1D8FE1] shadow-[0_6px_18px_-4px_rgba(26,75,161,0.55)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Desktop CTA with Left-to-Right Sliding Color Fill */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={PRIMARY_PHONE.tel}
            className="group relative overflow-hidden inline-flex items-center gap-2 px-4 xl:px-5 py-2 xl:py-2.5 rounded-full bg-slate-100 border border-slate-200/90 text-slate-800 text-[13px] xl:text-sm font-semibold shadow-xs transition-colors duration-300"
          >
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-[#071742] via-[#1A4BA1] to-[#1D8FE1] transition-transform duration-300 ease-out" />
            <Phone className="relative z-10 w-4 h-4 text-[#1A4BA1] group-hover:text-sky-300 transition-colors duration-300" />
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
              {PRIMARY_PHONE.raw}
            </span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-800 hover:bg-slate-100 transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-100 shadow-xl"
          >
            <div className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((item) => {
                const isActive = activeHref === item.href
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href)
                      setMobileOpen(false)
                    }}
                    className={`block px-4 py-2.5 rounded-xl text-base font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#071742] via-[#1A4BA1] to-[#1D8FE1] text-white shadow-md'
                        : 'text-slate-800 hover:bg-blue-50 hover:text-[#1A4BA1] hover:translate-x-1'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
              <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2.5">
                <a
                  href={PRIMARY_PHONE.tel}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-50 text-[#1A4BA1] font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  Call {PRIMARY_PHONE.raw}
                </a>
               
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smooth Live Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2.5px] origin-left bg-gradient-to-r from-[#071742] via-[#1A4BA1] to-[#38BDF8] pointer-events-none"
      />
    </header>
  )
}
