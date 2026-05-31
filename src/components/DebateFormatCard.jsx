import { motion } from 'framer-motion'
import { HiArrowRight, HiClock } from 'react-icons/hi2'

export function DebateFormatCard({ format: f, index, onSelect }) {
  const speechMin = Math.round(f.defaultSpeechSec / 60)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${f.accent} p-px shadow-[0_24px_80px_-40px_rgba(0,0,0,0.85)]`}
    >
      <div className="flex h-full flex-col rounded-[15px] bg-slate-950/75 p-5 backdrop-blur-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300/90">
              {f.shortLabel}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">{f.name}</h3>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-slate-200 ring-1 ring-white/10">
            <HiClock className="h-3.5 w-3.5" aria-hidden />
            ~{speechMin} min
          </span>
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{f.description}</p>
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onSelect}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500/90 to-violet-500/90 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_12px_40px_-12px_rgba(56,189,248,0.65)] ring-1 ring-white/15 transition hover:brightness-110"
        >
          Use this format
          <HiArrowRight className="h-4 w-4" aria-hidden />
        </motion.button>
      </div>
    </motion.article>
  )
}
