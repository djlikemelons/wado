// Zentraler Lernstand. Alles liegt in localStorage – kein Backend, kein Konto.
// Kartennamen sind Präfix-getrennt: hira:あ · kata:ア · kanji:日 · ff:手紙 · phrase:7

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { bewerte, heuteISO, gesternISO, istFaellig } from './lib/srs'

const SCHLUESSEL = 'wado-lernstand-v1'

const START = {
  version: 1,
  karten: {},
  einstellungen: {
    theme: 'sumi', // sumi (dunkel) | washi (hell)
    romaji: true, // Rōmaji-Krücke einblenden – später abschaltbar
    stimme: null, // Name der TTS-Stimme
    tempo: 0.85,
  },
  statistik: {
    streak: 0,
    letzterTag: null,
    geuebtHeute: 0,
    tagDerZaehlung: null,
    antworten: 0,
    richtig: 0,
  },
}

function laden() {
  try {
    const roh = localStorage.getItem(SCHLUESSEL)
    if (!roh) return START
    const geladen = JSON.parse(roh)
    return {
      ...START,
      ...geladen,
      einstellungen: { ...START.einstellungen, ...(geladen.einstellungen || {}) },
      statistik: { ...START.statistik, ...(geladen.statistik || {}) },
      karten: geladen.karten || {},
    }
  } catch {
    return START
  }
}

const Ctx = createContext(null)

export function StoreProvider({ children }) {
  const [stand, setStand] = useState(laden)

  // Speichern bei jeder Änderung
  useEffect(() => {
    try {
      localStorage.setItem(SCHLUESSEL, JSON.stringify(stand))
    } catch {
      /* Speicher voll oder privater Modus – dann läuft die App eben ohne Persistenz */
    }
  }, [stand])

  // Theme auf <html> spiegeln
  useEffect(() => {
    document.documentElement.classList.toggle('washi', stand.einstellungen.theme === 'washi')
  }, [stand.einstellungen.theme])

  // Streak beim Start prüfen: gestern geübt → weiter, sonst zurück auf 0
  useEffect(() => {
    setStand((s) => {
      const heute = heuteISO()
      const st = s.statistik
      if (st.tagDerZaehlung === heute) return s
      let streak = st.streak
      if (st.letzterTag && st.letzterTag !== heute && st.letzterTag !== gesternISO()) streak = 0
      return { ...s, statistik: { ...st, streak, geuebtHeute: 0, tagDerZaehlung: heute } }
    })
  }, [])

  const wert = useMemo(() => {
    const karte = (id) => stand.karten[id] || { id, intervall: 0, ease: 2.5, wiederholungen: 0, stufe: 0 }

    const bewerteKarte = (id, wertung) => {
      setStand((s) => {
        const alt = s.karten[id] || { id, intervall: 0, ease: 2.5, wiederholungen: 0, stufe: 0 }
        const neu = bewerte({ ...alt, id }, wertung)
        const heute = heuteISO()
        const st = s.statistik
        // Streak nur einmal pro Tag hochzählen
        const streakNeu = st.letzterTag === heute ? st.streak : st.streak + 1
        return {
          ...s,
          karten: { ...s.karten, [id]: neu },
          statistik: {
            ...st,
            streak: streakNeu,
            letzterTag: heute,
            geuebtHeute: (st.tagDerZaehlung === heute ? st.geuebtHeute : 0) + 1,
            tagDerZaehlung: heute,
            antworten: st.antworten + 1,
            richtig: st.richtig + (wertung === 'nochmal' ? 0 : 1),
          },
        }
      })
    }

    // Heute dran. nurBegonnene = true blendet nie angefasste Karten aus –
    // sonst stünde am ersten Tag „150 fällig“ auf der Startseite, was niemanden motiviert.
    const faellige = (ids, nurBegonnene = false) =>
      ids.filter((id) => (nurBegonnene ? !!stand.karten[id] : true) && istFaellig(stand.karten[id]))

    const neue = (ids) => ids.filter((id) => !stand.karten[id])

    // Wie viele Karten eines Präfixes haben Stufe >= n?
    const gemeistert = (ids, abStufe = 3) =>
      ids.filter((id) => (stand.karten[id]?.stufe || 0) >= abStufe).length

    const angefasst = (ids) => ids.filter((id) => !!stand.karten[id]).length

    const setEinstellung = (feld, v) =>
      setStand((s) => ({ ...s, einstellungen: { ...s.einstellungen, [feld]: v } }))

    const zuruecksetzen = () => {
      localStorage.removeItem(SCHLUESSEL)
      setStand(START)
    }

    const exportieren = () => JSON.stringify(stand, null, 2)

    const importieren = (text) => {
      const daten = JSON.parse(text)
      if (!daten || typeof daten !== 'object' || !('karten' in daten)) {
        throw new Error('Das sieht nicht nach einem Wadō-Lernstand aus.')
      }
      setStand({
        ...START,
        ...daten,
        einstellungen: { ...START.einstellungen, ...(daten.einstellungen || {}) },
        statistik: { ...START.statistik, ...(daten.statistik || {}) },
      })
    }

    return {
      stand,
      einstellungen: stand.einstellungen,
      statistik: stand.statistik,
      karte,
      bewerteKarte,
      faellige,
      neue,
      gemeistert,
      angefasst,
      setEinstellung,
      zuruecksetzen,
      exportieren,
      importieren,
    }
  }, [stand])

  return <Ctx.Provider value={wert}>{children}</Ctx.Provider>
}

export function useStore() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useStore braucht den StoreProvider')
  return c
}
