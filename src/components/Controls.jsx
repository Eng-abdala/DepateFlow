import { motion } from 'framer-motion'
import {
  HiArrowLeft,
  HiArrowRight,
  HiArrowPath,
  HiPlay,
  HiPause,
  HiSpeakerWave,
  HiSpeakerXMark,
  HiArrowsPointingOut,
} from 'react-icons/hi2'

export function Controls({
  isRunning,
  soundEnabled,
  onStartPause,
  onReset,
  onNext,
  onPrev,
  onToggleSound,
  onFullscreen,
  disableNext,
}) {
  const Btn = motion.button

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      {onPrev ? (
        <Btn
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onPrev}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3 py-2.5 text-sm font-medium text-white ring-1 ring-white/10 backdrop-blur-md hover:bg-white/12"
          title="Previous speaker"
        >
          <HiArrowLeft className="h-5 w-5" aria-hidden />
          <span className="hidden sm:inline">Prev</span>
        </Btn>
      ) : null}

      <Btn
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={onStartPause}
        className="inline-flex min-w-[8.5rem] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 ring-1 ring-white/20"
      >
        {isRunning ? (
          <>
            <HiPause className="h-5 w-5" aria-hidden />
            Pause
          </>
        ) : (
          <>
            <HiPlay className="h-5 w-5" aria-hidden />
            Start
          </>
        )}
      </Btn>

      <Btn
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={onReset}
        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md hover:bg-white/12"
        title="Reset speech"
      >
        <HiArrowPath className="h-5 w-5" aria-hidden />
        Reset
      </Btn>

      <Btn
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={onNext}
        disabled={disableNext}
        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md hover:bg-white/12 disabled:cursor-not-allowed disabled:opacity-35"
        title="Next speaker"
      >
        Next
        <HiArrowRight className="h-5 w-5" aria-hidden />
      </Btn>

      <Btn
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={onToggleSound}
        className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium backdrop-blur-md ${
          soundEnabled
            ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-100'
            : 'border-white/15 bg-white/8 text-slate-300'
        }`}
        title="Toggle bells"
      >
        {soundEnabled ? (
          <HiSpeakerWave className="h-5 w-5" aria-hidden />
        ) : (
          <HiSpeakerXMark className="h-5 w-5" aria-hidden />
        )}
      </Btn>

      <Btn
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={onFullscreen}
        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3 py-2.5 text-sm font-medium text-white backdrop-blur-md hover:bg-white/12"
        title="Fullscreen"
      >
        <HiArrowsPointingOut className="h-5 w-5" aria-hidden />
        <span className="hidden sm:inline">Fullscreen</span>
      </Btn>
    </div>
  )
}
