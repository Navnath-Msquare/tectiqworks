import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

const WHATSAPP_NUMBER = '917028944331'

function WhatsAppIcon({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.615 4.651 1.784 6.678L2.56 29.59l7.075-1.855a13.285 13.285 0 0 0 6.369 1.622h.005c7.362 0 13.335-5.974 13.335-13.338 0-3.562-1.387-6.912-3.907-9.432a13.251 13.251 0 0 0-9.433-3.92Zm0 24.436h-.004a11.06 11.06 0 0 1-5.637-1.543l-.404-.24-4.198 1.1 1.121-4.093-.264-.42a11.037 11.037 0 0 1-1.692-5.888c0-6.112 4.972-11.084 11.087-11.084 2.96 0 5.743 1.154 7.835 3.249a11.01 11.01 0 0 1 3.245 7.838c0 6.113-4.975 11.081-11.09 11.081Zm6.077-8.303c-.333-.167-1.97-.972-2.275-1.083-.305-.111-.527-.167-.749.167-.222.333-.86 1.083-1.054 1.305-.194.222-.389.25-.722.083-.333-.167-1.406-.518-2.678-1.653-.99-.883-1.658-1.974-1.853-2.307-.194-.333-.021-.513.146-.679.15-.149.333-.389.499-.583.167-.194.222-.333.333-.555.111-.222.056-.417-.028-.583-.083-.167-.749-1.805-1.027-2.471-.27-.65-.544-.562-.749-.572-.194-.01-.416-.012-.638-.012-.222 0-.583.083-.888.417-.305.333-1.166 1.139-1.166 2.777 0 1.638 1.193 3.221 1.36 3.443.167.222 2.348 3.586 5.689 5.028.795.343 1.415.548 1.899.701.798.254 1.524.218 2.098.132.64-.096 1.97-.805 2.248-1.583.277-.778.277-1.444.194-1.583-.083-.139-.305-.222-.638-.389Z" />
    </svg>
  )
}

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="w-11 h-11 rounded-full bg-white text-[#071742] border border-slate-200 shadow-lg hover:bg-[#071742] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          'Hello TectiqWorks Solutions! I would like to discuss a software project.'
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp TectiqWorks Solutions"
        className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-xl shadow-emerald-600/30 flex items-center justify-center transition-transform hover:scale-105"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  )
}
