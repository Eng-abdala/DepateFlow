import { motion } from 'framer-motion'
import { Timer } from './Timer'

export function FullscreenView({
  phase,
  remainingSec,
  totalSec,
  speaker,
  indexDisplay,
  flashingEnabled,
  roundInfo,
}) {
  const hasTeams = roundInfo?.governmentTeam || roundInfo?.oppositionTeam

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 px-6 py-12"
    >
      <div className="max-w-5xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.35em] text-cyan-300/80">Motion</p>
        {roundInfo?.motion ? (
          <p className="mx-auto mt-5 max-w-5xl text-balance text-3xl font-bold leading-snug  sm:text-2xl md:text-4xl text-cyan-300/80">
            {roundInfo.motion}
          </p>
        ) : null}
        <motion.h2
          key={speaker?.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-7 text-balance text-[18px] font-semibold tracking-tight text-white sm:text-6xl md:text-4xl"
        >
          {speaker?.role ?? 'Speaker'}
        </motion.h2>
        {speaker?.subtitle ? (
          <p className="mt-3 text-lg text-slate-400 sm:text-2xl">{speaker.subtitle}</p>
        ) : null}
        <p className="mt-2 text-sm text-slate-500">{indexDisplay}</p>
      </div>

      <div className="grid w-full max-w-6xl items-center gap-5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        {hasTeams ? (
          <TeamBlock
            label="Proposition"
            name={roundInfo.governmentTeam}
            colorClass="border-cyan-300/25 bg-cyan-400/8 text-cyan-100"
          />
        ) : (
          <span aria-hidden className="hidden md:block" />
        )}
        <Timer
          phase={phase}
          remainingSec={remainingSec}
          totalSec={totalSec}
          compact={false}
          flashingEnabled={flashingEnabled}
        />
        {hasTeams ? (
          <TeamBlock
            label="Opposition"
            name={roundInfo.oppositionTeam}
            colorClass="border-violet-300/25 bg-violet-400/8 text-violet-100"
          />
        ) : (
          <span aria-hidden className="hidden md:block" />
        )}
      </div>
    </motion.div>
  )
}

function TeamBlock({ label, name, colorClass }) {
  return (
    <div className={`rounded-xl border px-4 py-3 ${colorClass}`}>
      <p className="text-[11px] font-semibold uppercase tracking-wider opacity-70">{label}</p>
      <p className="mt-1 truncate text-lg font-semibold sm:text-xl">{name || 'Team name'}</p>
    </div>
  )
}
