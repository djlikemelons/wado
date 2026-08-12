// Sprachausgabe über die Web-Speech-API des Browsers (kein Backend nötig).
// Auf macOS/iOS liefert Safari die Stimme „Kyoko"; Chrome hat eigene ja-JP-Stimmen.

let stimmenCache = null

export function stimmenLaden() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return []
  const alle = window.speechSynthesis.getVoices()
  stimmenCache = alle.filter((s) => s.lang && s.lang.toLowerCase().startsWith('ja'))
  return stimmenCache
}

// Chrome lädt die Stimmenliste asynchron – deshalb einmal auf das Event warten.
export function aufStimmenWarten(callback) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  const jetzt = stimmenLaden()
  if (jetzt.length) return callback(jetzt)
  window.speechSynthesis.onvoiceschanged = () => callback(stimmenLaden())
}

export function sprich(text, { stimmeName = null, tempo = 0.85 } = {}) {
  if (typeof window === 'undefined' || !window.speechSynthesis || !text) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'ja-JP'
  u.rate = tempo
  const stimmen = stimmenCache || stimmenLaden()
  const gewaehlt = stimmeName ? stimmen.find((s) => s.name === stimmeName) : stimmen[0]
  if (gewaehlt) u.voice = gewaehlt
  window.speechSynthesis.speak(u)
}

export const spracheVerfuegbar = () =>
  typeof window !== 'undefined' && !!window.speechSynthesis
