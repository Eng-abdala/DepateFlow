import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { playBell, playDoubleBell } from '../audio/bells'
import { DEFAULT_SETTINGS } from '../types/debate'
import { findCrossedBoundary, getTimerPhase } from '../utils/phases'
import { primeSpeechVoices, speak } from '../utils/speech'
import { subscribeRemote } from '../utils/remoteChannel'

const DebateContext = createContext(null)

const DEFAULT_ROUND_INFO = {
  motion: '',
  governmentTeam: '',
  oppositionTeam: '',
}

function withIds(speakers) {
  return speakers.map((s, i) => ({ ...s, id: `sp-${i}-${s.role}` }))
}

function isReplySpeaker(speaker) {
  return speaker?.speechType === 'reply' || speaker?.allowPois === false
}

export function DebateProvider({ children }) {
  const [format, setFormatState] = useState(null)
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [speakers, setSpeakers] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [notification, setNotification] = useState(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [roundInfo, setRoundInfo] = useState(DEFAULT_ROUND_INFO)

  const fullscreenElRef = useRef(null)
  const speakersRef = useRef([])
  const boundaryRef = useRef({ poiOpen: false, poiClose: false, finalMinute: false, over: false })
  const lastTickRef = useRef(null)
  const rafRef = useRef(null)

  const registerFullscreenEl = useCallback((el) => {
    fullscreenElRef.current = el
  }, [])

  const currentSpeechTotalSec = useMemo(() => {
    const sp = speakers[currentIndex]
    if (!sp) return settings.speechDurationSec
    if (isReplySpeaker(sp)) return settings.replySpeechDurationSec
    return sp.durationSec ?? settings.speechDurationSec
  }, [speakers, currentIndex, settings.speechDurationSec, settings.replySpeechDurationSec])

  const currentSpeakerAllowsPois = !isReplySpeaker(speakers[currentIndex])

  const phase = useMemo(
    () =>
      getTimerPhase(
        elapsedSec,
        currentSpeechTotalSec,
        settings.protectedEdgeSec,
        currentSpeakerAllowsPois,
      ),
    [elapsedSec, currentSpeechTotalSec, settings.protectedEdgeSec, currentSpeakerAllowsPois],
  )

  const resetBoundaryFlags = useCallback(() => {
    boundaryRef.current = { poiOpen: false, poiClose: false, finalMinute: false, over: false }
  }, [])

  const pushNotification = useCallback(
    (n, autoMs = 5200) => {
      setNotification(n)
      window.setTimeout(() => setNotification(null), autoMs)
    },
    [],
  )

  const handleBoundary = useCallback(
    (kind) => {
      const vol = settings.bellVolume * (settings.soundEnabled ? 1 : 0)
      const voice = settings.voiceAnnouncements
      const voiceName = settings.voiceName
      const bellStyle = settings.bellStyle

      if (kind === 'poi-open') {
        if (settings.soundEnabled) void playDoubleBell(vol, bellStyle)
        speak('Protected time ended. P O I\'s are now allowed.', voice, voiceName)
        pushNotification({
          title: 'POIs Allowed',
          subtitle: 'Protected time has ended.',
          variant: 'poi',
        })
      } else if (kind === 'poi-close') {
        if (settings.soundEnabled) void playDoubleBell(vol, bellStyle)
        speak('Final minute protected. P O I\'s are no longer allowed.', voice, voiceName)
        pushNotification({
          title: 'POIs Not Allowed',
          subtitle: 'Final minute — protected time.',
          variant: 'warn',
        })
      } else if (kind === 'final-minute') {
        if (settings.soundEnabled) void playBell(vol, bellStyle)
        speak('Final minute.', voice, voiceName)
        pushNotification({
          title: 'Final Minute',
          subtitle: 'Reply speeches have no POIs.',
          variant: 'warn',
        })
      } else if (kind === 'time-over') {
        if (settings.soundEnabled) void playBell(vol, bellStyle)
        speak('Time is over.', voice, voiceName)
        pushNotification({
          title: 'Time is Over',
          subtitle: 'Stop speaking.',
          variant: 'over',
        }, 8000)
      }
    },
    [
      pushNotification,
      settings.bellVolume,
      settings.soundEnabled,
      settings.voiceAnnouncements,
      settings.voiceName,
      settings.bellStyle,
    ],
  )

  useEffect(() => {
    speakersRef.current = speakers
  }, [speakers])

  useEffect(() => {
    primeSpeechVoices()
  }, [])

  useEffect(() => {
    return subscribeRemote((msg) => {
      if (msg.type === 'TOGGLE_RUN') {
        setIsRunning((r) => !r)
      } else if (msg.type === 'RESET') {
        setElapsedSec(0)
        resetBoundaryFlags()
        lastTickRef.current = null
      } else if (msg.type === 'NEXT_SPEAKER') {
        setCurrentIndex((i) => {
          const len = speakersRef.current.length
          return Math.min(i + 1, Math.max(0, len - 1))
        })
        setElapsedSec(0)
        setIsRunning(false)
        resetBoundaryFlags()
        lastTickRef.current = null
      } else if (msg.type === 'FULLSCREEN') {
        const el = fullscreenElRef.current ?? document.documentElement
        if (document.fullscreenElement) void document.exitFullscreen?.()
        else void el.requestFullscreen?.()
      }
    })
  }, [resetBoundaryFlags])

  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  useEffect(() => {
    if (!isRunning) {
      lastTickRef.current = null
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
      return
    }

    const tick = (now) => {
      if (lastTickRef.current == null) lastTickRef.current = now
      const dt = (now - lastTickRef.current) / 1000
      lastTickRef.current = now

      setElapsedSec((prev) => {
        const total = currentSpeechTotalSec
        const edge = settings.protectedEdgeSec
        const next = Math.min(prev + dt, total + 0.01)
        const crossed = findCrossedBoundary(prev, next, total, edge, currentSpeakerAllowsPois)

        if (crossed === 'poi-open' && !boundaryRef.current.poiOpen) {
          boundaryRef.current.poiOpen = true
          handleBoundary('poi-open')
        } else if (crossed === 'poi-close' && !boundaryRef.current.poiClose) {
          boundaryRef.current.poiClose = true
          handleBoundary('poi-close')
        } else if (crossed === 'final-minute' && !boundaryRef.current.finalMinute) {
          boundaryRef.current.finalMinute = true
          handleBoundary('final-minute')
        } else if (crossed === 'time-over' && !boundaryRef.current.over) {
          boundaryRef.current.over = true
          handleBoundary('time-over')
          queueMicrotask(() => setIsRunning(false))
        }

        return next >= total ? total : next
      })

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
      lastTickRef.current = null
    }
  }, [
    isRunning,
    currentSpeechTotalSec,
    settings.protectedEdgeSec,
    currentSpeakerAllowsPois,
    handleBoundary,
  ])

  const setFormat = useCallback((f) => {
    setFormatState(f)
    setSpeakers(withIds(f.speakers))
    setCurrentIndex(0)
    setElapsedSec(0)
    setIsRunning(false)
    resetBoundaryFlags()
    setSettings((s) => ({
      ...s,
      speechDurationSec: f.defaultSpeechSec,
      replySpeechDurationSec: f.defaultReplySpeechSec ?? s.replySpeechDurationSec,
      protectedEdgeSec: f.defaultProtectedSec,
    }))
  }, [resetBoundaryFlags])

  const updateSettings = useCallback((partial) => {
    setSettings((s) => ({ ...s, ...partial }))
  }, [])

  const updateRoundInfo = useCallback((partial) => {
    setRoundInfo((info) => ({ ...info, ...partial }))
  }, [])

  const startPause = useCallback(() => {
    setIsRunning((r) => !r)
  }, [])

  const resetSpeech = useCallback(() => {
    setElapsedSec(0)
    setIsRunning(false)
    resetBoundaryFlags()
    lastTickRef.current = null
  }, [resetBoundaryFlags])

  const nextSpeaker = useCallback(() => {
    setCurrentIndex((i) => Math.min(i + 1, Math.max(0, speakers.length - 1)))
    setElapsedSec(0)
    setIsRunning(false)
    resetBoundaryFlags()
    lastTickRef.current = null
  }, [speakers.length, resetBoundaryFlags])

  const prevSpeaker = useCallback(() => {
    setCurrentIndex((i) => Math.max(i - 1, 0))
    setElapsedSec(0)
    setIsRunning(false)
    resetBoundaryFlags()
    lastTickRef.current = null
  }, [resetBoundaryFlags])

  const toggleFullscreen = useCallback(async () => {
    const el = fullscreenElRef.current ?? document.documentElement
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen?.()
      } else {
        await document.exitFullscreen?.()
      }
    } catch {
      /* ignore */
    }
  }, [])

  const dismissNotification = useCallback(() => setNotification(null), [])

  const clearSession = useCallback(() => {
    setFormatState(null)
    setSpeakers([])
    setCurrentIndex(0)
    setElapsedSec(0)
    setIsRunning(false)
    resetBoundaryFlags()
    setNotification(null)
    setRoundInfo(DEFAULT_ROUND_INFO)
  }, [resetBoundaryFlags])

  const value = useMemo(
    () => ({
      format,
      settings,
      speakers,
      currentIndex,
      elapsedSec,
      isRunning,
      phase,
      notification,
      isFullscreen,
      roundInfo,
      currentSpeechTotalSec,
      setFormat,
      updateSettings,
      updateRoundInfo,
      startPause,
      resetSpeech,
      nextSpeaker,
      prevSpeaker,
      toggleFullscreen,
      dismissNotification,
      clearSession,
      registerFullscreenEl,
    }),
    [
      format,
      settings,
      speakers,
      currentIndex,
      elapsedSec,
      isRunning,
      phase,
      notification,
      isFullscreen,
      roundInfo,
      currentSpeechTotalSec,
      setFormat,
      updateSettings,
      updateRoundInfo,
      startPause,
      resetSpeech,
      nextSpeaker,
      prevSpeaker,
      toggleFullscreen,
      dismissNotification,
      clearSession,
      registerFullscreenEl,
    ],
  )

  return <DebateContext.Provider value={value}>{children}</DebateContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components -- intentional paired hook export
export function useDebate() {
  const ctx = useContext(DebateContext)
  if (!ctx) throw new Error('useDebate must be used within DebateProvider')
  return ctx
}
