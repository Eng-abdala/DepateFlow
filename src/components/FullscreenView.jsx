import { motion } from 'framer-motion'
import { Timer } from './Timer'

export function FullscreenView({
  phase,
  remainingSec,
  totalSec,
  speaker,
  indexDisplay,
  flashingEnabled,
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 px-6 py-12"
    >
      <div className="max-w-4xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.35em] text-cyan-300/80">DebateFlow</p>
        <motion.h2
          key={speaker?.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-balance text-4xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          {speaker?.role ?? 'Speaker'}
        </motion.h2>
        {speaker?.subtitle ? (
          <p className="mt-3 text-lg text-slate-400 sm:text-2xl">{speaker.subtitle}</p>
        ) : null}
        <p className="mt-2 text-sm text-slate-500">{indexDisplay}</p>
      </div>

      <Timer
        phase={phase}
        remainingSec={remainingSec}
        totalSec={totalSec}
        compact={false}
        flashingEnabled={flashingEnabled}
      />
    </motion.div>
  )
}
