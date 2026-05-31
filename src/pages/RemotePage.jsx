import { motion } from 'framer-motion'
import {
  HiArrowPath,
  HiArrowRight,
  HiArrowsPointingOut,
  HiPause,
  HiPlay,
} from 'react-icons/hi2'
import { AnimatedBackground } from '../components/AnimatedBackground'
import { postRemote } from '../utils/remoteChannel'

export function RemotePage() {
  return (
    <>
      <AnimatedBackground />
      <div className="mx-auto flex max-w-lg flex-col px-4 py-12 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-300/90">Concept demo</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Mobile remote</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            This page simulates a phone controller. Open the timer on another tab on this device — controls
            sync via <span className="text-slate-300">BroadcastChannel</span> (no server).
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.08 }}
          className="mt-10 grid grid-cols-2 gap-4"
        >
          <RemoteBtn
            label="Start / Pause"
            icon={HiPlay}
            onClick={() => postRemote({ type: 'TOGGLE_RUN' })}
            accent="from-emerald-500/90 to-teal-600/90"
          />
          <RemoteBtn
            label="Reset"
            icon={HiArrowPath}
            onClick={() => postRemote({ type: 'RESET' })}
            accent="from-slate-600/90 to-slate-800/90"
          />
          <RemoteBtn
            label="Next speaker"
            icon={HiArrowRight}
            onClick={() => postRemote({ type: 'NEXT_SPEAKER' })}
            accent="from-cyan-500/90 to-blue-600/90"
          />
          <RemoteBtn
            label="Fullscreen"
            icon={HiArrowsPointingOut}
            onClick={() => postRemote({ type: 'FULLSCREEN' })}
            accent="from-violet-500/90 to-fuchsia-700/90"
          />
        </motion.div>

        <p className="mt-8 text-center text-xs text-slate-500">
          Tip: duplicate this window — keep <strong className="text-slate-400">Debate → Timer</strong> focused in
          one tab and this remote in another.
        </p>
      </div>
    </>
  )
}

function RemoteBtn({
  label,
  icon: Icon,
  onClick,
  accent,
}) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={`flex min-h-[96px] flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br ${accent} px-4 py-5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/20`}
    >
      <Icon className="h-8 w-8 opacity-95" aria-hidden />
      {label === 'Start / Pause' ? (
        <span className="flex items-center gap-1 text-xs font-semibold">
          <HiPlay className="h-3 w-3" />
          /
          <HiPause className="h-3 w-3" />
        </span>
      ) : null}
      <span className="text-center leading-tight">{label}</span>
    </motion.button>
  )
}
