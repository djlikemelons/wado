// Kleine Helfer, die überall gebraucht werden.

export function mischen(liste) {
  const a = [...liste]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const zufall = (liste) => liste[Math.floor(Math.random() * liste.length)]

// Deterministische Auswahl pro Tag – „Kultur-Häppchen des Tages" ist für
// alle Aufrufe desselben Tages dasselbe.
export function tagesIndex(laenge, versatz = 0) {
  const d = new Date()
  const tag = Math.floor(
    (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 86400000
  )
  return ((tag + versatz) % laenge + laenge) % laenge
}

// n falsche Antworten aus einem Pool ziehen, die richtige ausschließen
export function ablenker(pool, richtig, n, feld = null) {
  const wert = (x) => (feld ? x[feld] : x)
  const rest = pool.filter((x) => wert(x) !== wert(richtig))
  return mischen(rest).slice(0, n)
}

export const prozent = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0)
