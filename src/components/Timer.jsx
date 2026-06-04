import { motion } from 'framer-motion'
import { formatClock } from '../utils/formatTime'

function phaseLabel(phase) {
  switch (phase) {
    case 'protected-start':
      return 'Protected time'
    case 'poi':
      return 'POIs allowed'
    case 'no-pois':
      return 'No POIs'
    case 'final-minute':
      return 'Final minute'
    case 'over':
      return 'Time over'
    default:
      return ''
  }
}

function phaseColors(phase) {
  switch (phase) {
    case 'protected-start':
      return {
        ring: 'stroke-emerald-400/90',
        glow: 'shadow-[0_0_120px_-20px_rgba(52,211,153,0.55)]',
        text: 'text-emerald-300',
      }
    case 'poi':
      return {
        ring: 'stroke-amber-300/95',
        glow: 'shadow-[0_0_120px_-20px_rgba(251,191,36,0.5)]',
        text: 'text-amber-200',
      }
    case 'no-pois':
      return {
        ring: 'stroke-slate-300/90',
        glow: 'shadow-[0_0_100px_-28px_rgba(203,213,225,0.45)]',
        text: 'text-slate-200',
      }
    case 'final-minute':
      return {
        ring: 'stroke-red-500/95',
        glow: 'shadow-[0_0_120px_-20px_rgba(248,113,113,0.45)]',
        text: 'text-red-300',
      }
    case 'over':
      return {
        ring: 'stroke-red-600',
        glow: 'shadow-[0_0_140px_-10px_rgba(239,68,68,0.65)]',
        text: 'text-red-400',
      }
    default:
      return {
        ring: 'stroke-slate-400',
        glow: '',
        text: 'text-slate-200',
      }
  }
}

export function Timer({ phase, remainingSec, totalSec, compact, flashingEnabled }) {
  const pct = totalSec > 0 ? Math.min(1, Math.max(0, remainingSec / totalSec)) : 0
  const radius = compact ? 96 : 132
  const stroke = compact ? 10 : 12
  const c = 2 * Math.PI * radius
  const offset = c * (1 - pct)
  const colors = phaseColors(phase)
  const showFlash = phase === 'over' && flashingEnabled
  const label = phaseLabel(phase)

  return (
    <div className={`relative flex flex-col items-center ${compact ? '' : 'gap-3'}`}>
      <motion.div
        animate={
          showFlash
            ? { opacity: [1, 0.45, 1], scale: [1, 1.02, 1] }
            : { opacity: 1, scale: 1 }
        }
        transition={
          showFlash ? { repeat: Infinity, duration: 0.85, ease: 'easeInOut' } : { duration: 0.25 }
        }
        className={`relative rounded-full ${colors.glow}`}
      >
        <svg
          width={(radius + stroke) * 2 + 8}
          height={(radius + stroke) * 2 + 8}
          className="rotate-[-90deg]"
          aria-hidden
        >
          <circle
            cx={radius + stroke + 4}
            cy={radius + stroke + 4}
            r={radius}
            fill="none"
            className="stroke-white/10"
            strokeWidth={stroke}
          />
          <motion.circle
            cx={radius + stroke + 4}
            cy={radius + stroke + 4}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            className={colors.ring}
            strokeDasharray={c}
            initial={false}
            animate={{ strokeDashoffset: offset }}
            transition={{ type: 'spring', stiffness: 120, damping: 22 }}
            style={{ filter: 'drop-shadow(0 0 12px rgba(255,255,255,0.15))' }}
          />
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.span
            key={formatClock(remainingSec)}
            initial={{ opacity: 0.35, y: compact ? 4 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className={`font-semibold tabular-nums tracking-tight ${compact ? 'text-4xl sm:text-5xl' : 'text-6xl sm:text-8xl'} ${colors.text}`}
          >
            {formatClock(remainingSec)}
          </motion.span>
          {!compact ? (
            <span className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              remaining
            </span>
          ) : null}
        </div>
      </motion.div>

      <motion.p
        layout
        className={`rounded-full bg-white/8 px-4 py-1.5 text-center text-xs font-semibold uppercase tracking-wider ring-1 ring-white/10 sm:text-sm ${colors.text}`}
      >
        {label}
      </motion.p>
    </div>
  )
}
