import { AnimatePresence, motion } from 'framer-motion'
import { HiBellAlert, HiShieldCheck, HiSpeakerWave, HiStopCircle } from 'react-icons/hi2'

const icons = {
  info: HiSpeakerWave,
  poi: HiBellAlert,
  warn: HiShieldCheck,
  over: HiStopCircle,
}

const styles = {
  info: 'from-sky-500/25 to-blue-600/15 ring-sky-400/30',
  poi: 'from-amber-400/25 to-yellow-600/15 ring-amber-300/35',
  warn: 'from-orange-500/25 to-red-600/15 ring-orange-400/35',
  over: 'from-red-600/35 to-rose-900/25 ring-red-400/45',
}

function BannerInner({ title, subtitle, variant, onDismiss }) {
  const Icon = icons[variant]

  return (
    <motion.div
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={`pointer-events-auto fixed bottom-6 left-1/2 z-[60] w-[min(92vw,480px)] -translate-x-1/2 rounded-2xl border border-white/15 bg-gradient-to-br p-[1px] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)] ${styles[variant]}`}
    >
      <div className="flex items-start gap-4 rounded-[15px] bg-slate-950/90 px-4 py-4 backdrop-blur-xl sm:px-5">
        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
          <Icon className="h-6 w-6 text-white" aria-hidden />
        </span>
        <div className="min-w-0 flex-1 text-left">
          <p className="text-lg font-bold tracking-tight text-white sm:text-2xl">{title}</p>
          {subtitle ? <p className="mt-1 text-sm text-slate-300">{subtitle}</p> : null}
        </div>
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            className="rounded-lg px-2 py-1 text-xs font-medium text-slate-400 hover:bg-white/10 hover:text-white"
          >
            Dismiss
          </button>
        ) : null}
      </div>
    </motion.div>
  )
}

export function NotificationBanner(props) {
  return <BannerInner {...props} />
}

export function NotificationSlot({ notification, onDismiss }) {
  return (
    <AnimatePresence mode="wait">
      {notification ? (
        <BannerInner key={notification.title} {...notification} onDismiss={onDismiss} />
      ) : null}
    </AnimatePresence>
  )
}
