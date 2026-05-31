import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiArrowRight, HiClock, HiUsers } from 'react-icons/hi2'
import { AnimatedBackground } from '../components/AnimatedBackground'
import { DebateFormatCard } from '../components/DebateFormatCard'
import { DEBATE_FORMATS } from '../data/formats'
import { useDebate } from '../context/DebateContext'

const MIN_CUSTOM_SPEAKERS = 2
const MAX_CUSTOM_SPEAKERS = 20
const MIN_CUSTOM_MINUTES = 1
const MAX_CUSTOM_MINUTES = 15
const DEFAULT_CUSTOM_MINUTES = 7
const EVEN_SPEAKER_OPTIONS = Array.from(
  { length: (MAX_CUSTOM_SPEAKERS - MIN_CUSTOM_SPEAKERS) / 2 + 1 },
  (_, i) => MIN_CUSTOM_SPEAKERS + i * 2,
)
const SPEECH_MINUTE_OPTIONS = Array.from(
  { length: MAX_CUSTOM_MINUTES - MIN_CUSTOM_MINUTES + 1 },
  (_, i) => MIN_CUSTOM_MINUTES + i,
)

function clampSpeakerCount(value) {
  const parsed = Number.parseInt(value, 10)
  if (Number.isNaN(parsed)) return MIN_CUSTOM_SPEAKERS
  const clamped = Math.min(MAX_CUSTOM_SPEAKERS, Math.max(MIN_CUSTOM_SPEAKERS, parsed))
  return clamped % 2 === 0 ? clamped : clamped + (clamped >= MAX_CUSTOM_SPEAKERS ? -1 : 1)
}

function clampSpeechMinutes(value) {
  const parsed = Number.parseInt(value, 10)
  if (Number.isNaN(parsed)) return DEFAULT_CUSTOM_MINUTES
  return Math.min(MAX_CUSTOM_MINUTES, Math.max(MIN_CUSTOM_MINUTES, parsed))
}

function createCustomFormat(baseFormat, speakerCount, speechMinutes) {
  const speechSec = speechMinutes * 60

  return {
    ...baseFormat,
    defaultSpeechSec: speechSec,
    name: `Custom Mode (${speakerCount} ${speakerCount === 1 ? 'Speaker' : 'Speakers'})`,
    description: `Custom debate format with ${speakerCount} speakers and ${speechMinutes}-minute speeches. Tune bells on the timer screen.`,
    speakers: Array.from({ length: speakerCount }, (_, i) => ({
      role: `Speaker ${i + 1}`,
      side: i % 2 === 0 ? 'government' : 'opposition',
    })),
  }
}

export function FormatSelectPage() {
  const navigate = useNavigate()
  const { setFormat } = useDebate()
  const [customSpeakerCount, setCustomSpeakerCount] = useState(6)
  const [customSpeechMinutes, setCustomSpeechMinutes] = useState(DEFAULT_CUSTOM_MINUTES)
  const [showCustomForm, setShowCustomForm] = useState(false)

  const customFormat = DEBATE_FORMATS.find((f) => f.id === 'custom')

  const handleSelect = (format) => {
    if (format.id === 'custom') {
      setShowCustomForm(true)
      return
    }

    setFormat(format)
    Promise.resolve().then(() => navigate('/debate'))
  }

  const handleCustomSubmit = (e) => {
    e.preventDefault()
    if (!customFormat) return

    const speakerCount = clampSpeakerCount(customSpeakerCount)
    const speechMinutes = clampSpeechMinutes(customSpeechMinutes)
    setCustomSpeakerCount(speakerCount)
    setCustomSpeechMinutes(speechMinutes)
    setFormat(createCustomFormat(customFormat, speakerCount, speechMinutes))
    Promise.resolve().then(() => navigate('/debate'))
  }

  return (
    <>
      <AnimatedBackground />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Choose a format</h1>
          <p className="mt-3 text-slate-400">
            Timings are prefilled for each style — tune protected edges and bells on the timer screen.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {DEBATE_FORMATS.map((f, i) => (
            <DebateFormatCard
              key={f.id}
              format={f}
              index={i}
              onSelect={() => handleSelect(f)}
            />
          ))}
        </div>

        {showCustomForm && customFormat ? (
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleCustomSubmit}
            className="mx-auto mt-8 max-w-2xl rounded-2xl border border-amber-300/20 bg-slate-950/80 p-5 shadow-[0_24px_80px_-44px_rgba(251,191,36,0.7)] backdrop-blur-xl"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                  Custom setup
                </p>
                <h2 className="mt-1 text-xl font-semibold text-white">Choose speakers and time</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Create balanced speaker slots and set the speech length for this round.
                </p>
              </div>

              <div className="grid w-full gap-3 sm:grid-cols-2 lg:w-[25rem]">
                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200">
                    <HiUsers className="h-4 w-4 text-amber-200" aria-hidden />
                    Speakers
                  </span>
                  <select
                    value={customSpeakerCount}
                    onChange={(e) => setCustomSpeakerCount(Number(e.target.value))}
                    style={{ colorScheme: 'dark' }}
                    className="h-11 w-full rounded-xl border border-white/10 bg-white/8 px-3 text-base font-semibold text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-amber-200/60 focus:bg-white/10"
                  >
                    {EVEN_SPEAKER_OPTIONS.map((count) => (
                      <option key={count} value={count} className="bg-slate-950 text-white">
                        {count}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200">
                    <HiClock className="h-4 w-4 text-amber-200" aria-hidden />
                    Minutes
                  </span>
                  <select
                    value={customSpeechMinutes}
                    onChange={(e) => setCustomSpeechMinutes(Number(e.target.value))}
                    style={{ colorScheme: 'dark' }}
                    className="h-11 w-full rounded-xl border border-white/10 bg-white/8 px-3 text-base font-semibold text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-amber-200/60 focus:bg-white/10"
                  >
                    {SPEECH_MINUTE_OPTIONS.map((minutes) => (
                      <option key={minutes} value={minutes} className="bg-slate-950 text-white">
                        {minutes}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Speakers are kept even so both sides have the same number of debaters.
              </p>
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400/95 to-orange-500/95 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_12px_40px_-16px_rgba(251,191,36,0.9)] ring-1 ring-white/20 transition hover:brightness-110"
              >
                Start custom format
                <HiArrowRight className="h-4 w-4" aria-hidden />
              </motion.button>
            </div>
          </motion.form>
        ) : null}
      </div>
    </>
  )
}
