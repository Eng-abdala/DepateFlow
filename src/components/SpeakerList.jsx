import { AnimatePresence, motion } from 'framer-motion'

function sideBadge(side) {
  switch (side) {
    case 'government':
      return 'bg-cyan-500/20 text-cyan-100 ring-cyan-400/35'
    case 'opposition':
      return 'bg-violet-500/20 text-violet-100 ring-violet-400/35'
    default:
      return 'bg-slate-500/20 text-slate-100 ring-slate-400/25'
  }
}

export function SpeakerList({ speakers, currentIndex }) {
  return (
    <div className="max-h-[min(60vh,520px)] overflow-y-auto rounded-2xl border border-white/10 bg-white/6 p-3 shadow-inner shadow-black/40 backdrop-blur-xl">
      <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Speaking order
      </p>
      <ul className="space-y-2">
        <AnimatePresence initial={false}>
          {speakers.map((s, i) => {
            const active = i === currentIndex
            return (
              <motion.li
                layout
                key={s.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`relative overflow-hidden rounded-xl border px-3 py-2.5 sm:px-4 sm:py-3 ${
                  active
                    ? 'border-cyan-400/45 bg-gradient-to-r from-cyan-500/20 via-slate-900/60 to-violet-600/15 ring-2 ring-cyan-400/35'
                    : 'border-white/10 bg-slate-950/40'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="speakerGlow"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(56,189,248,0.22),transparent_55%)]"
                  />
                ) : null}
                <div className="relative flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className={`truncate font-semibold ${active ? 'text-white' : 'text-slate-300'}`}>
                      {s.role}
                    </p>
                    {s.subtitle ? (
                      <p className="truncate text-xs text-slate-500">{s.subtitle}</p>
                    ) : null}
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1 ${sideBadge(s.side)}`}
                  >
                    {s.side === 'government'
                      ? 'Gov'
                      : s.side === 'opposition'
                        ? 'Opp'
                        : '—'}
                  </span>
                </div>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ul>
    </div>
  )
}
