import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { AnimatedBackground } from '../components/AnimatedBackground'
import { Controls } from '../components/Controls'
import { FullscreenView } from '../components/FullscreenView'
import { NotificationSlot } from '../components/NotificationBanner'
import { SettingsPanel } from '../components/SettingsPanel'
import { SpeakerList } from '../components/SpeakerList'
import { Timer } from '../components/Timer'
import { useDebate } from '../context/DebateContext'

export function DebatePage() {
  const {
    format,
    speakers,
    currentIndex,
    elapsedSec,
    isRunning,
    phase,
    notification,
    settings,
    roundInfo,
    currentSpeechTotalSec,
    isFullscreen,
    updateSettings,
    updateRoundInfo,
    startPause,
    resetSpeech,
    nextSpeaker,
    prevSpeaker,
    toggleFullscreen,
    dismissNotification,
    registerFullscreenEl,
  } = useDebate()

  useEffect(() => {
    registerFullscreenEl(document.documentElement)
    return () => registerFullscreenEl(null)
  }, [registerFullscreenEl])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.code === 'Space') {
        e.preventDefault()
        startPause()
      } else if (e.key === 'r' || e.key === 'R') resetSpeech()
      else if (e.key === 'f' || e.key === 'F') void toggleFullscreen()
      else if (e.key === 'n' || e.key === 'N') nextSpeaker()
      else if (e.key === 'ArrowRight') nextSpeaker()
      else if (e.key === 'ArrowLeft') prevSpeaker()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [startPause, resetSpeech, toggleFullscreen, nextSpeaker, prevSpeaker])

  if (!format || speakers.length === 0) {
    return <Navigate to="/formats" replace />
  }

  const remainingSec = Math.max(0, currentSpeechTotalSec - elapsedSec)
  const displayPhase = elapsedSec >= currentSpeechTotalSec ? 'over' : phase
  const currentSpeaker = speakers[currentIndex]
  const idxLabel = `Speaker ${currentIndex + 1} of ${speakers.length}`
  const lastSpeaker = currentIndex >= speakers.length - 1

  return (
    <>
      <AnimatedBackground />
      <NotificationSlot notification={notification} onDismiss={dismissNotification} />

      <div className="relative min-h-full">
        <AnimatePresence mode="wait">
          {isFullscreen ? (
            <FullscreenView
              key="fs"
              phase={displayPhase}
              remainingSec={remainingSec}
              totalSec={currentSpeechTotalSec}
              speaker={currentSpeaker}
              indexDisplay={idxLabel}
              flashingEnabled={settings.flashingAlerts}
              roundInfo={roundInfo}
            />
          ) : (
            <div key="normal" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
              <div className="flex flex-col gap-2 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300/90">
                    {format.shortLabel}
                  </p>
                  <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">{format.name}</h1>
                  <p className="mt-2 max-w-xl text-sm text-slate-400">{format.description}</p>
                </div>
                <Link
                  to="/formats"
                  className="text-sm font-medium text-cyan-300 hover:text-cyan-200 hover:underline"
                >
                  Change format
                </Link>
              </div>

              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
                <div className="flex flex-col items-center gap-8">
                  <Timer
                    phase={displayPhase}
                    remainingSec={remainingSec}
                    totalSec={currentSpeechTotalSec}
                    compact={false}
                    flashingEnabled={settings.flashingAlerts}
                  />

                  <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-white/6 px-4 py-4 text-center backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-wider text-slate-500">{idxLabel}</p>
                    <p className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                      {currentSpeaker?.role}
                    </p>
                    {currentSpeaker?.subtitle ? (
                      <p className="mt-1 text-sm text-slate-400">{currentSpeaker.subtitle}</p>
                    ) : null}
                  </div>

                  <Controls
                    isRunning={isRunning}
                    soundEnabled={settings.soundEnabled}
                    onStartPause={startPause}
                    onReset={resetSpeech}
                    onNext={nextSpeaker}
                    onPrev={prevSpeaker}
                    onToggleSound={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
                    onFullscreen={() => void toggleFullscreen()}
                    disableNext={lastSpeaker}
                  />

                  <p className="max-w-lg text-center text-xs leading-relaxed text-slate-500">
                    Shortcuts: Space start/pause · R reset · N or → next · ← previous · F fullscreen
                  </p>
                </div>

                <div className="flex flex-col gap-6">
                  <RoundInfoPanel roundInfo={roundInfo} onChange={updateRoundInfo} />
                  <SpeakerList speakers={speakers} currentIndex={currentIndex} />
                  <SettingsPanel settings={settings} onChange={updateSettings} />
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>

        {isFullscreen ? (
          <div className="fixed bottom-6 left-1/2 z-[55] flex -translate-x-1/2 flex-wrap justify-center gap-2 rounded-2xl border border-white/15 bg-slate-950/85 px-3 py-2 backdrop-blur-xl">
            <Controls
              isRunning={isRunning}
              soundEnabled={settings.soundEnabled}
              onStartPause={startPause}
              onReset={resetSpeech}
              onNext={nextSpeaker}
              onPrev={prevSpeaker}
              onToggleSound={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
              onFullscreen={() => void toggleFullscreen()}
              disableNext={lastSpeaker}
            />
          </div>
        ) : null}
      </div>
    </>
  )
}

function RoundInfoPanel({ roundInfo, onChange }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-slate-950/55 p-4 backdrop-blur-xl sm:p-5">
      <h3 className="text-sm font-semibold text-white">Round display</h3>
      <p className="mt-1 text-xs text-slate-500">
        These appear on the fullscreen timer for the room.
      </p>

      <div className="mt-4 flex flex-col gap-3">
        <label className="flex flex-col gap-2">
          <span className="text-xs font-medium text-slate-400">Motion</span>
          <textarea
            rows={3}
            value={roundInfo.motion}
            onChange={(e) => onChange({ motion: e.target.value })}
            placeholder="This House would..."
            className="min-h-20 resize-y rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-cyan-400/40 focus:ring-1 focus:ring-cyan-400/25"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium text-slate-400">Proposition / Government team</span>
            <input
              type="text"
              value={roundInfo.governmentTeam}
              onChange={(e) => onChange({ governmentTeam: e.target.value })}
              placeholder="Team name"
              className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-cyan-400/40 focus:ring-1 focus:ring-cyan-400/25"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium text-slate-400">Opposition team</span>
            <input
              type="text"
              value={roundInfo.oppositionTeam}
              onChange={(e) => onChange({ oppositionTeam: e.target.value })}
              placeholder="Team name"
              className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-violet-400/40 focus:ring-1 focus:ring-violet-400/25"
            />
          </label>
        </div>
      </div>
    </section>
  )
}
