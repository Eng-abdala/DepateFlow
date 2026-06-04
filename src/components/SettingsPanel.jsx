import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { BELL_STYLE_OPTIONS, playBell } from '../audio/bells'

export function SettingsPanel({ settings, onChange }) {
  const speechMin = Math.round(settings.speechDurationSec / 60)
  const replyMin = Math.round(settings.replySpeechDurationSec / 60)
  const protSec = settings.protectedEdgeSec
  const [voices, setVoices] = useState([])

  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return

    const sync = () => {
      const v = window.speechSynthesis.getVoices()
      setVoices(v)
    }

    sync()
    window.speechSynthesis.onvoiceschanged = sync
    return () => {
      if (window.speechSynthesis.onvoiceschanged === sync) window.speechSynthesis.onvoiceschanged = null
    }
  }, [])

  const voiceOptions = useMemo(() => {
    const unique = new Map()
    for (const v of voices) unique.set(v.name, v)
    return Array.from(unique.values()).sort((a, b) => a.name.localeCompare(b.name))
  }, [voices])

  const bellOptions = useMemo(() => {
    const labels = {
      classic: 'Classic',
      bright: 'Bright',
      soft: 'Soft',
      low: 'Low',
      high: 'High',
      chime: 'Chime',
      glass: 'Glass',
      buzzer: 'Buzzer',
      beep: 'Beep',
      gong: 'Gong',
      church: 'Church Bell',
      cowboy: 'Cowboy Bell',
      cowgirl: 'Cowgirl Bell',
      handbell: 'Hand Bell',
      bellmp3: 'Bell MP3',
      bigbang: 'Big Bang Bell',
      alarm: 'Alarm',
      retro: 'Retro Bell',
    }
    return (BELL_STYLE_OPTIONS || []).map((id) => ({ id, label: labels[id] || id }))
  }, [])

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-white/10 bg-slate-950/55 p-4 backdrop-blur-xl sm:p-5"
    >
      <h3 className="text-sm font-semibold text-white">Session settings</h3>
      <p className="mt-1 text-xs text-slate-500">
        Main and reply speech lengths apply across their speaker groups. The final protected minute stays fixed at 60 seconds.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-xs font-medium text-slate-400">Main speech length (minutes)</span>
          <input
            type="range"
            min={2}
            max={15}
            step={1}
            value={speechMin}
            onChange={(e) =>
              onChange({ speechDurationSec: Number(e.target.value) * 60 })
            }
            className="w-full accent-cyan-400"
          />
          <div className="flex items-center text-xs tabular-nums text-slate-300">
            <input
              type="number"
              min={1}
              value={speechMin}
              onChange={(e) => onChange({ speechDurationSec: Number(e.target.value) * 60 })}
              className="w-12 rounded bg-transparent px-1 py-0.5 outline-none hover:bg-white/5 focus:bg-white/10 focus:ring-1 focus:ring-cyan-400"
            />
            <span>min</span>
          </div>
        </label>

        <label className="block space-y-2">
          <span className="text-xs font-medium text-slate-400">Reply speech length (minutes)</span>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={replyMin}
            onChange={(e) =>
              onChange({ replySpeechDurationSec: Number(e.target.value) * 60 })
            }
            className="w-full accent-cyan-400"
          />
          <div className="flex items-center text-xs tabular-nums text-slate-300">
            <input
              type="number"
              min={1}
              value={replyMin}
              onChange={(e) => onChange({ replySpeechDurationSec: Number(e.target.value) * 60 })}
              className="w-12 rounded bg-transparent px-1 py-0.5 outline-none hover:bg-white/5 focus:bg-white/10 focus:ring-1 focus:ring-cyan-400"
            />
            <span>min</span>
          </div>
        </label>

        <label className="block space-y-2">
          <span className="text-xs font-medium text-slate-400">First protected time for main speeches (seconds)</span>
          <input
            type="range"
            min={30}
            max={120}
            step={5}
            value={protSec}
            onChange={(e) => onChange({ protectedEdgeSec: Number(e.target.value) })}
            className="w-full accent-violet-400"
          />
          <div className="flex items-center text-xs tabular-nums text-slate-300">
            <input
              type="number"
              min={0}
              max={120}
              value={protSec}
              onChange={(e) => onChange({ protectedEdgeSec: Number(e.target.value) })}
              className="w-12 rounded bg-transparent px-1 py-0.5 outline-none hover:bg-white/5 focus:bg-white/10 focus:ring-1 focus:ring-violet-400"
            />
            <span>s</span>
          </div>
        </label>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
        <ToggleRow
          label="Voice announcements"
          description="Browser speech synthesis for phase calls."
          checked={settings.voiceAnnouncements}
          onChange={(v) => onChange({ voiceAnnouncements: v })}
        />
        <label className="flex flex-col gap-2">
          <span className="text-xs font-medium text-slate-400">Announcer voice</span>
          <select
            value={settings.voiceName ?? 'auto'}
            disabled={!settings.voiceAnnouncements}
            onChange={(e) => onChange({ voiceName: e.target.value })}
            style={{ colorScheme: 'dark' }}
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-200 backdrop-blur-md outline-none focus:border-cyan-400/35 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="auto">Auto (recommended)</option>
            {voiceOptions.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name}
              </option>
            ))}
          </select>
          <span className="text-[11px] leading-relaxed text-slate-500">
            If this list is empty, click anywhere on the page once to allow voices to load.
          </span>
        </label>
        <ToggleRow
          label="Flashing alerts when time expires"
          description="High-visibility pulse on projector screens."
          checked={settings.flashingAlerts}
          onChange={(v) => onChange({ flashingAlerts: v })}
        />
        <label className="flex flex-col gap-2">
          <span className="text-xs font-medium text-slate-400">Bell volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={settings.bellVolume}
            onChange={(e) => onChange({ bellVolume: Number(e.target.value) })}
            className="w-full accent-amber-400"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs font-medium text-slate-400">Bell sound</span>
          <select
            value={settings.bellStyle ?? 'classic'}
            disabled={!settings.soundEnabled}
            onChange={(e) => onChange({ bellStyle: e.target.value })}
            style={{ colorScheme: 'dark' }}
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-200 backdrop-blur-md outline-none focus:border-amber-300/35 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {bellOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={() => void playBell(settings.bellVolume, settings.bellStyle ?? 'classic')}
          className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/8 px-3 py-2 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/12"
        >
          Test bell
        </button>
      </div>
    </motion.section>
  )
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl bg-white/6 px-3 py-3 ring-1 ring-white/10">
      <span>
        <span className="block text-sm font-medium text-white">{label}</span>
        <span className="mt-0.5 block text-xs text-slate-500">{description}</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 h-7 w-12 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-cyan-500/80' : 'bg-slate-600/80'
        }`}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className="absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow-sm"
          animate={{ x: checked ? 22 : 0 }}
        />
      </button>
    </label>
  )
}
