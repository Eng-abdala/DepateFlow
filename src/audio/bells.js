import bellSample from './bell.mp3'

let sharedCtx = null

function getAudioContext() {
  try {
    if (!sharedCtx || sharedCtx.state === 'closed') {
      sharedCtx = new AudioContext()
    }
    return sharedCtx
  } catch {
    return null
  }
}

const BELL_STYLES = {
  classic: { osc: 'sine', freq: 784, fall: 0.55, hit: 0.4, dur: 0.45 },
  bright: { osc: 'triangle', freq: 880, fall: 0.42, hit: 0.45, dur: 0.36 },
  soft: { osc: 'sine', freq: 740, fall: 0.68, hit: 0.28, dur: 0.62 },
  low: { osc: 'sine', freq: 400, fall: 0.82, hit: 0.38, dur: 0.92 },
  high: { osc: 'triangle', freq: 1040, fall: 0.5, hit: 0.32, dur: 0.42 },
  chime: { osc: 'sine', freq: 990, fall: 0.74, hit: 0.28, dur: 0.68 },
  glass: { osc: 'triangle', freq: 1320, fall: 0.68, hit: 0.22, dur: 0.86 },
  buzzer: { osc: 'square', freq: 520, fall: 0.94, hit: 0.2, dur: 0.28 },
  beep: { osc: 'square', freq: 880, fall: 0.96, hit: 0.22, dur: 0.16 },
  gong: { osc: 'sine', freq: 220, fall: 0.88, hit: 0.42, dur: 1.05 },
  church: { osc: 'sine', freq: 523, fall: 0.78, hit: 0.44, dur: 1.0 },
  cowboy: { osc: 'triangle', freq: 659, fall: 0.7, hit: 0.38, dur: 0.55 },
  cowgirl: { osc: 'triangle', freq: 880, fall: 0.62, hit: 0.33, dur: 0.5 },
  handbell: { osc: 'sine', freq: 1040, fall: 0.72, hit: 0.32, dur: 0.84 },
  bellmp3: { type: 'file', src: bellSample },
  bigbang: { osc: 'triangle', freq: 220, fall: 0.9, hit: 0.5, dur: 1.2 },
  alarm: { osc: 'square', freq: 660, fall: 0.92, hit: 0.28, dur: 0.2 },
  retro: { osc: 'sawtooth', freq: 740, fall: 0.58, hit: 0.34, dur: 0.38 },
}

function getStyle(style) {
  return BELL_STYLES[style] || BELL_STYLES.classic
}

function ding(ctx, startAt, freq, volume, style = 'classic') {
  const cfg = getStyle(style)
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = cfg.osc
  osc.frequency.setValueAtTime(freq, startAt)
  osc.frequency.exponentialRampToValueAtTime(Math.max(1, freq * cfg.fall), startAt + 0.14)
  gain.gain.setValueAtTime(0.0001, startAt)
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume * cfg.hit), startAt + 0.015)
  const endAt = startAt + cfg.dur
  gain.gain.exponentialRampToValueAtTime(0.0001, endAt - 0.03)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(startAt)
  osc.stop(startAt + cfg.dur)
}

/** Debate-style bell using Web Audio API. */
export async function playBell(volume, style = 'classic') {
  const v = Math.max(0, Math.min(1, volume))
  const ctx = getAudioContext()
  if (!ctx) return
  if (ctx.state === 'suspended') await ctx.resume().catch(() => {})
  const t = ctx.currentTime
  const cfg = getStyle(style)

  if (style === 'church') {
    ding(ctx, t, 523, v, style)
    ding(ctx, t + 0.03, 659, v * 0.55, style)
    return
  }
  if (style === 'cowboy') {
    ding(ctx, t, 659, v, style)
    ding(ctx, t + 0.11, 523, v * 0.8, style)
    return
  }
  if (style === 'cowgirl') {
    ding(ctx, t, 880, v, style)
    ding(ctx, t + 0.1, 1046, v * 0.75, style)
    return
  }
  if (style === 'alarm') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.18, cfg.freq, v * 0.85, style)
    return
  }
  if (style === 'retro') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.08, cfg.freq * 1.18, v * 0.7, style)
    return
  }
  if (style === 'bright') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.08, cfg.freq * 1.15, v * 0.75, style)
    return
  }
  if (style === 'soft') {
    ding(ctx, t, cfg.freq, v * 0.85, style)
    ding(ctx, t + 0.16, cfg.freq * 0.92, v * 0.5, style)
    return
  }
  if (style === 'low') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.22, cfg.freq * 0.55, v * 0.65, style)
    return
  }
  if (style === 'high') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.1, cfg.freq * 1.2, v * 0.7, style)
    return
  }
  if (style === 'chime') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.24, cfg.freq * 1.26, v * 0.54, style)
    return
  }
  if (style === 'glass') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.22, cfg.freq * 1.32, v * 0.45, style)
    return
  }
  if (style === 'buzzer') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.06, cfg.freq * 1.02, v * 0.8, style)
    return
  }
  if (style === 'gong') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.42, cfg.freq * 1.08, v * 0.45, style)
    return
  }
  if (style === 'handbell') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.18, cfg.freq * 1.33, v * 0.52, style)
    return
  }
  if (style === 'bellmp3') {
    const audio = new Audio(cfg.src)
    audio.volume = v
    void audio.play().catch(() => {})
    return
  }
  if (style === 'bigbang') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.06, cfg.freq * 0.88, v * 0.76, style)
    ding(ctx, t + 0.18, cfg.freq * 1.24, v * 0.52, style)
    return
  }

  ding(ctx, t, cfg.freq, v, style)
}

export async function playDoubleBell(volume, style = 'classic') {
  const v = Math.max(0, Math.min(1, volume))
  const ctx = getAudioContext()
  if (!ctx) return
  if (ctx.state === 'suspended') await ctx.resume().catch(() => {})
  const t = ctx.currentTime
  const cfg = getStyle(style)

  if (style === 'church') {
    ding(ctx, t, 523, v, style)
    ding(ctx, t + 0.03, 659, v * 0.55, style)
    ding(ctx, t + 0.42, 494, v * 0.9, style)
    ding(ctx, t + 0.45, 622, v * 0.45, style)
    return
  }
  if (style === 'cowboy') {
    ding(ctx, t, 659, v, style)
    ding(ctx, t + 0.11, 523, v * 0.8, style)
    ding(ctx, t + 0.3, 659, v * 0.95, style)
    ding(ctx, t + 0.41, 523, v * 0.76, style)
    return
  }
  if (style === 'cowgirl') {
    ding(ctx, t, 880, v, style)
    ding(ctx, t + 0.1, 1046, v * 0.75, style)
    ding(ctx, t + 0.28, 988, v * 0.95, style)
    ding(ctx, t + 0.38, 1174, v * 0.72, style)
    return
  }
  if (style === 'alarm') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.18, cfg.freq, v * 0.85, style)
    ding(ctx, t + 0.34, cfg.freq, v * 0.7, style)
    return
  }
  if (style === 'retro') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.08, cfg.freq * 1.15, v * 0.72, style)
    ding(ctx, t + 0.24, cfg.freq * 1.35, v * 0.5, style)
    return
  }
  if (style === 'bright') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.1, cfg.freq * 1.12, v * 0.76, style)
    ding(ctx, t + 0.28, cfg.freq * 0.88, v * 0.65, style)
    return
  }
  if (style === 'soft') {
    ding(ctx, t, cfg.freq, v * 0.9, style)
    ding(ctx, t + 0.22, cfg.freq * 0.84, v * 0.65, style)
    return
  }
  if (style === 'low') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.3, cfg.freq * 0.58, v * 0.76, style)
    return
  }
  if (style === 'high') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.1, cfg.freq * 1.28, v * 0.72, style)
    return
  }
  if (style === 'chime') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.24, cfg.freq * 1.24, v * 0.55, style)
    ding(ctx, t + 0.44, cfg.freq * 1.5, v * 0.4, style)
    return
  }
  if (style === 'glass') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.2, cfg.freq * 1.35, v * 0.48, style)
    ding(ctx, t + 0.42, cfg.freq * 1.55, v * 0.3, style)
    return
  }
  if (style === 'buzzer') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.08, cfg.freq, v * 0.6, style)
    ding(ctx, t + 0.18, cfg.freq, v * 0.4, style)
    return
  }
  if (style === 'beep') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.18, cfg.freq * 1.05, v * 0.75, style)
    return
  }
  if (style === 'gong') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.4, cfg.freq * 1.05, v * 0.5, style)
    return
  }
  if (style === 'handbell') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.18, cfg.freq * 1.35, v * 0.55, style)
    ding(ctx, t + 0.38, cfg.freq * 0.82, v * 0.45, style)
    return
  }
  if (style === 'bellmp3') {
    const audio1 = new Audio(cfg.src)
    audio1.volume = v
    void audio1.play().catch(() => {})
    setTimeout(() => {
      const audio2 = new Audio(cfg.src)
      audio2.volume = v
      void audio2.play().catch(() => {})
    }, 220)
    return
  }
  if (style === 'bigbang') {
    ding(ctx, t, cfg.freq, v, style)
    ding(ctx, t + 0.06, cfg.freq * 0.92, v * 0.8, style)
    ding(ctx, t + 0.2, cfg.freq * 1.22, v * 0.56, style)
    ding(ctx, t + 0.46, cfg.freq * 1.45, v * 0.36, style)
    return
  }

  const a = cfg.freq + (style === 'gong' ? 0 : 96)
  const b = Math.max(180, Math.round(cfg.freq * 0.78))
  const gap = style === 'chime' || style === 'glass' || style === 'gong' ? 0.28 : 0.22
  ding(ctx, t, a, v, style)
  ding(ctx, t + gap, b, v * 0.88, style)
}

export const BELL_STYLE_OPTIONS = Object.keys(BELL_STYLES)
