export function speak(text, enabled, voiceName = 'auto') {
  if (!enabled || typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.rate = 1
  u.pitch = 1
  u.volume = 1
  const voices = window.speechSynthesis.getVoices()
  const selected =
    voiceName && voiceName !== 'auto' ? voices.find((v) => v.name === voiceName) : null
  const preferred =
    selected ||
    voices.find((v) => /en(-|$)/i.test(v.lang) && v.name.includes('Google')) ||
    voices.find((v) => /en(-|$)/i.test(v.lang))
  if (preferred) u.voice = preferred
  window.speechSynthesis.speak(u)
}

export function primeSpeechVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.getVoices()
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices()
}
