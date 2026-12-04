import { motion } from 'framer-motion'

export default function TectiqLogo({ variant = 'light', showDivider = true, compact = false }) {
  const isDark = variant === 'dark'
  const textMain = isDark ? 'text-white' : 'text-slate-950'
  const textBlue = isDark ? 'text-sky-400' : 'text-[#1A4BA1]'
  const dividerColor = isDark ? 'bg-white/25' : 'bg-slate-900'
  const tColor = isDark ? '#F8FAFC' : '#0B0F19'
  const arcColor = isDark ? '#38BDF8' : '#1A4BA1'
  const circuitColor = isDark ? '#38BDF8' : '#1D6FE1'

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 select-none">
      {/* Iconic Lightbulb + T + Circuit Mark */}
      <motion.svg
        viewBox="0 0 110 118"
        className={compact ? 'h-9 w-9 sm:h-10 sm:w-10 shrink-0' : 'h-10 w-10 sm:h-12 sm:w-12 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        whileHover={{ scale: 1.06 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      >
        {/* Outer Blue Bulb Arc (Left & Top) */}
        <motion.path
          d="M68 27C62 18.5 52.2 13.5 41.5 14C24.5 14.8 11.5 29.2 12 46.2C12.3 56.5 17.5 65.5 25.3 71.2C28.8 73.8 31 77.7 31.5 82H41.5"
          stroke={arcColor}
          strokeWidth="10.5"
          strokeLinecap="round"
          initial={{ pathLength: 0.2, opacity: 0.7 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />

        {/* Bold Black/White Geometric T */}
        <path
          d="M27 32H61L56.5 40.5H48.5V73C52.5 72.2 57.5 68.5 62.5 62.5L68.5 68.5C61.5 77 54 81.5 45.5 82H38.5V40.5H31.5L27 32Z"
          fill={tColor}
        />

        {/* Upper Circuit Trace + Node */}
        <motion.path
          d="M52 50H64L74 40H84"
          stroke={circuitColor}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="88.5"
          cy="40"
          r="4.5"
          stroke={circuitColor}
          strokeWidth="3.5"
          fill={isDark ? '#071742' : '#FFFFFF'}
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Middle Circuit Trace + Node */}
        <motion.path
          d="M52 61H67L77 51H89"
          stroke={circuitColor}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        />
        <motion.circle
          cx="93.5"
          cy="51"
          r="4.5"
          stroke={circuitColor}
          strokeWidth="3.5"
          fill={isDark ? '#071742' : '#FFFFFF'}
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        />

        {/* Lower Floating Node */}
        <motion.circle
          cx="85"
          cy="68"
          r="4.8"
          stroke={circuitColor}
          strokeWidth="3.5"
          fill={isDark ? '#071742' : '#FFFFFF'}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        />

        {/* Bulb Base Bars */}
        <rect x="29" y="88" width="33" height="5.5" rx="2.75" fill={tColor} />
        <rect x="33" y="96.5" width="25" height="5.5" rx="2.75" fill={tColor} />
        <rect x="38.5" y="105" width="14" height="5" rx="2.5" fill={tColor} />
      </motion.svg>

      {showDivider && <div className={`hidden sm:block h-10 w-[2px] rounded-full ${dividerColor}`} />}

      {/* Brand Wordmark */}
      <div className="leading-none">
        <div className="font-display text-sm sm:text-lg xl:text-xl font-extrabold tracking-[0.09em] sm:tracking-[0.14em] uppercase">
          <span className={textBlue}>TECTIQ</span>
          <span className={textMain}>WORKS</span>
        </div>
        <div
          className={`mt-1 text-[9px] sm:text-[11px] font-semibold tracking-[0.26em] sm:tracking-[0.34em] uppercase ${
            isDark ? 'text-slate-300' : 'text-slate-800'
          }`}
        >
          SOLUTIONS
        </div>
      </div>
    </div>
  )
}
