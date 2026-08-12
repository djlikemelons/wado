// Spaced-Repetition-Logik (SM-2-ähnlich, Anki-Stil).
// Bewertungen: nochmal | schwer | gut | leicht
// Übernommen aus HànLù – bewusst identisch, damit sich beide Apps gleich anfühlen.

export const heuteISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const gesternISO = () => {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function tageAb(isoDatum, tage) {
  const d = new Date(isoDatum + 'T12:00:00')
  d.setDate(d.getDate() + tage)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const EASE_MIN = 1.3
const EASE_MAX = 3.0

export function bewerte(karte, wertung) {
  let { intervall = 0, ease = 2.5, wiederholungen = 0, stufe = 0 } = karte
  const clamp = (m) => Math.max(0, Math.min(5, m))

  if (wertung === 'nochmal') {
    intervall = 0
    ease = Math.max(EASE_MIN, ease - 0.2)
    stufe = clamp(stufe - 1)
  } else if (wertung === 'schwer') {
    intervall = wiederholungen === 0 || intervall === 0 ? 1 : Math.max(1, Math.round(intervall * 1.2))
    ease = Math.max(EASE_MIN, ease - 0.15)
    wiederholungen += 1
  } else if (wertung === 'gut') {
    if (wiederholungen === 0) intervall = 1
    else if (wiederholungen === 1) intervall = 3
    else intervall = Math.max(1, Math.round(intervall * ease))
    wiederholungen += 1
    stufe = clamp(stufe + 1)
  } else if (wertung === 'leicht') {
    intervall = Math.max(1, Math.round(Math.max(1, intervall) * ease * 1.3) + 1)
    ease = Math.min(EASE_MAX, ease + 0.15)
    wiederholungen += 1
    stufe = clamp(stufe + 1)
  }

  const heute = heuteISO()
  return {
    ...karte,
    intervall,
    ease: Math.round(ease * 100) / 100,
    wiederholungen,
    faelligAm: intervall === 0 ? heute : tageAb(heute, intervall),
    stufe,
    erstGelernt: karte.erstGelernt || heute,
    zuletztGeuebt: heute,
  }
}

export function intervallVorschau(karte) {
  const fmt = (t) => (t < 1 ? 'heute' : t === 1 ? '1 Tag' : t < 32 ? `${t} Tage` : `${Math.round(t / 30)} Mon.`)
  const probe = (w) => fmt(bewerte(karte, w).intervall)
  return { nochmal: '< 10 Min', schwer: probe('schwer'), gut: probe('gut'), leicht: probe('leicht') }
}

// Ist die Karte heute dran? Neue Karten (kein faelligAm) zählen als fällig.
export function istFaellig(karte) {
  if (!karte || !karte.faelligAm) return true
  return karte.faelligAm <= heuteISO()
}
