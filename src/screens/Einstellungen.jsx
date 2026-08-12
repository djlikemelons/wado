// Einstellungen: Darstellung, Sprachausgabe, Lernstand sichern.

import React, { useEffect, useState } from 'react'
import { BackBar, Panel, Knopf, Chip, Hinweis } from '../components/UI'
import { useStore } from '../store'
import { aufStimmenWarten, sprich, spracheVerfuegbar } from '../lib/sprache'

export default function Einstellungen({ onZurueck }) {
  const { einstellungen, setEinstellung, statistik, zuruecksetzen, exportieren, importieren } = useStore()
  const [stimmen, setStimmen] = useState([])
  const [meldung, setMeldung] = useState(null)
  const [sicher, setSicher] = useState(false)

  useEffect(() => {
    aufStimmenWarten(setStimmen)
  }, [])

  function sichern() {
    const blob = new Blob([exportieren()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `wado-lernstand-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function laden(e) {
    const datei = e.target.files?.[0]
    if (!datei) return
    const leser = new FileReader()
    leser.onload = () => {
      try {
        importieren(String(leser.result))
        setMeldung({ ton: 'ok', text: 'Lernstand geladen.' })
      } catch (fehler) {
        setMeldung({ ton: 'err', text: fehler.message })
      }
    }
    leser.readAsText(datei)
    e.target.value = ''
  }

  return (
    <div>
      <BackBar titel="Einstellungen" onZurueck={onZurueck} />

      <Panel className="mb-4">
        <div className="text-sm font-semibold mb-3">Darstellung</div>
        <div className="flex gap-2 mb-4">
          <Chip aktiv={einstellungen.theme === 'sumi'} onClick={() => setEinstellung('theme', 'sumi')} className="flex-1">
            墨 dunkel
          </Chip>
          <Chip aktiv={einstellungen.theme === 'washi'} onClick={() => setEinstellung('theme', 'washi')} className="flex-1">
            和紙 hell
          </Chip>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-sm">Rōmaji anzeigen</div>
            <div className="text-xs text-matt mt-0.5 leading-snug">
              Schalte das aus, sobald der Kana-Dōjō sitzt. Rōmaji über den ersten Monat hinaus kostet dich Tempo.
            </div>
          </div>
          <button
            onClick={() => setEinstellung('romaji', !einstellungen.romaji)}
            className={`w-14 h-8 shrink-0 rounded-full border transition relative ${
              einstellungen.romaji ? 'bg-akzent/30 border-akzent' : 'bg-panel2 border-linie'
            }`}
          >
            <span
              className={`absolute top-1 w-6 h-6 rounded-full transition-all ${
                einstellungen.romaji ? 'left-7 bg-akzent' : 'left-1 bg-matt'
              }`}
            />
          </button>
        </div>
      </Panel>

      <Panel className="mb-4">
        <div className="text-sm font-semibold mb-3">Sprachausgabe</div>
        {!spracheVerfuegbar() ? (
          <p className="text-sm text-matt">Dieser Browser bietet keine Sprachausgabe an.</p>
        ) : stimmen.length === 0 ? (
          <p className="text-sm text-matt">
            Keine japanische Stimme gefunden. Unter macOS lässt sie sich in den Systemeinstellungen unter
            „Bedienungshilfen → Gesprochene Inhalte“ nachinstallieren (z. B. Kyoko).
          </p>
        ) : (
          <>
            <div className="space-y-2 mb-4">
              {stimmen.map((s) => (
                <button
                  key={s.name}
                  onClick={() => {
                    setEinstellung('stimme', s.name)
                    sprich('こんにちは。はじめまして。', { stimmeName: s.name, tempo: einstellungen.tempo })
                  }}
                  className={`w-full text-left rounded-2xl border px-4 py-3 transition ${
                    einstellungen.stimme === s.name ? 'bg-akzent/15 border-akzent' : 'bg-panel2 border-linie'
                  }`}
                >
                  <div className="text-sm">{s.name}</div>
                  <div className="text-xs text-matt">{s.lang}</div>
                </button>
              ))}
            </div>
            <div className="text-sm mb-2">Tempo: {einstellungen.tempo.toFixed(2)}×</div>
            <input
              type="range"
              min="0.5"
              max="1.2"
              step="0.05"
              value={einstellungen.tempo}
              onChange={(e) => setEinstellung('tempo', parseFloat(e.target.value))}
              className="w-full accent-[var(--akzent)]"
            />
          </>
        )}
      </Panel>

      <Panel className="mb-4">
        <div className="text-sm font-semibold mb-3">Lernstand</div>
        <div className="grid grid-cols-3 gap-3 mb-4 text-center">
          <div>
            <div className="text-xl font-bold text-akzent">{statistik.streak}</div>
            <div className="text-[11px] text-matt">Tage am Stück</div>
          </div>
          <div>
            <div className="text-xl font-bold">{statistik.antworten}</div>
            <div className="text-[11px] text-matt">Antworten</div>
          </div>
          <div>
            <div className="text-xl font-bold text-ok">
              {statistik.antworten ? Math.round((statistik.richtig / statistik.antworten) * 100) : 0}%
            </div>
            <div className="text-[11px] text-matt">Trefferquote</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Knopf variante="sekundaer" className="text-sm py-2 px-4" onClick={sichern}>
            Sichern
          </Knopf>
          <label className="rounded-2xl px-4 py-2 text-sm font-semibold bg-panel2 border border-linie cursor-pointer hover:border-akzent/60 transition flex items-center">
            Laden
            <input type="file" accept="application/json" className="hidden" onChange={laden} />
          </label>
        </div>
        {meldung && (
          <p className={`text-xs mt-3 ${meldung.ton === 'ok' ? 'text-ok' : 'text-err'}`}>{meldung.text}</p>
        )}
        <p className="text-xs text-matt mt-3 leading-relaxed">
          Alles liegt nur in diesem Browser. Wer den Verlauf löscht oder das Gerät wechselt, braucht die
          Sicherungsdatei.
        </p>
      </Panel>

      <Panel>
        <div className="text-sm font-semibold mb-2">Zurücksetzen</div>
        <p className="text-xs text-matt mb-3">Löscht den kompletten Lernfortschritt. Nicht rückgängig zu machen.</p>
        {sicher ? (
          <div className="flex gap-2">
            <Knopf variante="gefahr" className="text-sm py-2 px-4" onClick={() => { zuruecksetzen(); setSicher(false) }}>
              Ja, alles löschen
            </Knopf>
            <Knopf variante="geist" className="text-sm py-2 px-4" onClick={() => setSicher(false)}>
              Abbrechen
            </Knopf>
          </div>
        ) : (
          <Knopf variante="gefahr" className="text-sm py-2 px-4" onClick={() => setSicher(true)}>
            Lernstand löschen
          </Knopf>
        )}
      </Panel>

      <div className="mt-6">
        <Hinweis titel="和道">
          Wadō – „der japanische Weg“. Schwesterprojekt zu 汉路 HànLù, gleiche Wiederholungslogik, andere Sprache.
        </Hinweis>
      </div>
    </div>
  )
}
