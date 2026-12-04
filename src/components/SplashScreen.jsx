import { motion } from 'framer-motion'

export default function SplashScreen({ onSkip }) {
  return (
    <motion.div
      key="tectiq-splash"
      onClick={onSkip}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050F2C] bg-navy-circuit px-6 select-none overflow-hidden cursor-pointer"
    >
      {/* Ambient Electric Blue & Cobalt Glow */}
      <div className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#1D8FE1]/25 blur-3xl" />

      {/* Circular Brand Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col items-center justify-center w-60 h-60 sm:w-76 sm:h-76 rounded-full bg-[#071742]/85 backdrop-blur-md shadow-[0_0_60px_rgba(29,143,225,0.28)]"
      >
        {/* Fast Circular Ring Border */}
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
        >
          <circle
            cx="100"
            cy="100"
            r="96"
            fill="none"
            stroke="rgba(56, 189, 248, 0.16)"
            strokeWidth="2.5"
          />
          <motion.circle
            cx="100"
            cy="100"
            r="96"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        {/* Centered Animated Lightbulb + T + Circuit Mark */}
        <motion.svg
          viewBox="0 0 110 118"
          className="w-18 h-18 sm:w-22 sm:h-22 mb-2"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <motion.path
            d="M68 27C62 18.5 52.2 13.5 41.5 14C24.5 14.8 11.5 29.2 12 46.2C12.3 56.5 17.5 65.5 25.3 71.2C28.8 73.8 31 77.7 31.5 82H41.5"
            stroke="#38BDF8"
            strokeWidth="10.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: 'easeOut' }}
          />

          <path
            d="M27 32H61L56.5 40.5H48.5V73C52.5 72.2 57.5 68.5 62.5 62.5L68.5 68.5C61.5 77 54 81.5 45.5 82H38.5V40.5H31.5L27 32Z"
            fill="#FFFFFF"
          />

          <path
            d="M52 50H64L74 40H84"
            stroke="#38BDF8"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="88.5" cy="40" r="4.5" stroke="#38BDF8" strokeWidth="3.5" fill="#071742" />

          <path
            d="M52 61H67L77 51H89"
            stroke="#38BDF8"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="93.5" cy="51" r="4.5" stroke="#38BDF8" strokeWidth="3.5" fill="#071742" />

          <circle cx="85" cy="68" r="4.8" stroke="#38BDF8" strokeWidth="3.5" fill="#071742" />

          <rect x="29" y="88" width="33" height="5.5" rx="2.75" fill="#FFFFFF" />
          <rect x="33" y="96.5" width="25" height="5.5" rx="2.75" fill="#FFFFFF" />
          <rect x="38.5" y="105" width="14" height="5" rx="2.5" fill="#FFFFFF" />
        </motion.svg>

        {/* Brand Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="text-center leading-none"
        >
          <div className="font-display text-lg sm:text-2xl font-extrabold tracking-[0.14em] uppercase">
            <span className="text-sky-400">TECTIQ</span>
            <span className="text-white">WORKS</span>
          </div>
          <div className="mt-1.5 text-[10px] sm:text-xs font-semibold tracking-[0.36em] uppercase text-slate-300">
            SOLUTIONS
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
