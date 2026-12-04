import { motion } from 'framer-motion'
import { Compass, Layers, Code2, Rocket } from 'lucide-react'

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Workflow Audit',
    desc: 'We study your daily business bottlenecks, team workflows, and customer journey to map the exact software architecture needed.',
  },
  {
    step: '02',
    title: 'Interactive UI/UX Blueprint',
    desc: 'Clean, intuitive wireframes and interactive prototypes crafted so your staff and customers can adopt the software from day one.',
  },
  {
    step: '03',
    title: 'Agile Engineering & QA',
    desc: 'Modular full-stack development with automated testing, security hardening, and milestone demos at every sprint.',
  },
  {
    step: '04',
    title: 'Launch, Training & Support',
    desc: 'Seamless cloud deployment, hands-on team onboarding in Pune or remotely, and proactive long-term maintenance.',
  },
]

const STEP_ICONS = [Compass, Layers, Code2, Rocket]

export default function ProcessSection() {
  return (
    <section id="process" className="py-16 sm:py-24 bg-slate-50 bg-circuit-grid relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-blue-200 text-[#1A4BA1] text-xs font-bold uppercase tracking-wider shadow-xs mb-3">
            Our Engineering Workflow
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950">
            From Idea to Live Software in{' '}
            <span className="text-[#1A4BA1]">4 Structured Steps</span>
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            Transparent milestones, clean code quality, and rapid delivery tailored to your exact
            business processes.
          </p>
        </motion.div>

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Connecting circuit line on desktop */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block origin-left absolute top-14 left-12 right-12 h-0.5 bg-gradient-to-r from-[#1A4BA1]/20 via-[#1D8FE1] to-[#071742]/20"
          />

          {PROCESS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx]
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="relative z-10 rounded-2xl bg-white border border-slate-200/90 p-6 shadow-md hover:shadow-xl hover:border-[#1D8FE1]/60 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#071742] text-sky-300 flex items-center justify-center shadow-lg shadow-blue-950/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-display text-3xl font-extrabold text-slate-200">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-950 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
