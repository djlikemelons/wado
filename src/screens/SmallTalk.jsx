// 雑談 – Small Talk.
// Jede Phrase in zwei Spuren: die höfliche Form zum Selbersagen, die
// Casual-Form zum Wiedererkennen im Anime.

import React, { useMemo, useState } from 'react'
import { BackBar, Panel, Knopf, Chip, Hinweis, Fortschritt, HoerKnopf, BewertungsLeiste } from '../components/UI'
import { PHRASEN, SITUATIONEN } from '../data/smalltalk'
import { useStore } from '../store'
import { intervallVorschau } from '../lib/srs'
import { mischen, ablenker } from '../lib/utils'
import { sprich } from '../lib/sprache'

const idVon = (p) => `phrase:${p.id}`

export default function SmallTalk({ onZurueck }) {
  const [ansicht, setAnsicht] = useState('liste')
  const [sit, setSit] = useState(null) // null = alle
  const { einstellungen, faellige, gemeistert } = useStore()

  const gefiltert = useMemo(() => (sit ? PHRASEN.filter((p) => p.sit === sit) : PHRASEN), [sit])
  const ids = gefiltert.map(idVon)
  const dran = faellige(ids, true).length
  const sitzt = gemeistert(PHRASEN.map(idVon), 3)

  if (ansicht === 'karten')
    return <Karten phrasen={gefiltert} onZurueck={() => setAnsicht('liste')} romaji={einstellungen.romaji} />
  if (ansicht === 'drill')
    return <Drill phrasen={gefiltert} onZurueck={() => setAnsicht('liste')} />

  return (
    <div>
      <BackBar titel="雑談 · Small Talk" unterTitel={`${PHRASEN.length} Phrasen, doppelt geführt`} onZurueck={onZurueck} />

      <Panel className="mb-4">
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-sm text-matt">Sitzt sicher</span>
          <span className="text-sm">
            <span className="text-xl font-bold text-akzent">{sitzt}</span>
            <span className="text-matt"> / {PHRASEN.length}</span>
          </span>
        </div>
        <Fortschritt wert={sitzt} max={PHRASEN.length} />
      </Panel>

      <Panel className="mb-4">
        <Hinweis titel="Warum jede Phrase zweimal dasteht" ton="anime">
          Anime-Japanisch ist zu 90 % lockere, oft betont männliche Rollensprache. Wer sie ungefiltert
          nachspricht, klingt im Konbini wie ein Anime-Schurke. Deshalb: <b>oben</b> steht, was du sagst –{' '}
          <b>unten</b>, was du hörst.
        </Hinweis>
      </Panel>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 -mx-1 px-1">
        <Chip aktiv={!sit} onClick={() => setSit(null)}>Alle {PHRASEN.length}</Chip>
        {SITUATIONEN.map((s) => (
          <Chip key={s} aktiv={sit === s} onClick={() => setSit(s)}>{s}</Chip>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <Knopf onClick={() => setAnsicht('karten')}>
          Karten üben{dran > 0 ? ` (${dran})` : ''}
        </Knopf>
        <Knopf variante="sekundaer" onClick={() => setAnsicht('drill')}>
          Schnell-Drill
        </Knopf>
      </div>

      <div className="space-y-3">
        {gefiltert.map((p) => (
          <PhrasenKarte key={p.id} p={p} romaji={einstellungen.romaji} />
        ))}
      </div>
    </div>
  )
}

function PhrasenKarte({ p, romaji }) {
  const [auf, setAuf] = useState(false)
  return (
    <Panel>
      <div className="flex items-start gap-3">
        <HoerKnopf onClick={() => sprich(p.jp)} />
        <button className="flex-1 min-w-0 text-left" onClick={() => setAuf(!auf)}>
          <div className="jp text-xl leading-snug">{p.jp}</div>
          {p.kana !== p.jp && <div className="jp text-xs text-matt mt-0.5">{p.kana}</div>}
          {romaji && <div className="text-xs text-akzent mt-0.5">{p.ro}</div>}
          <div className="text-sm text-matt mt-1.5">{p.de}</div>
        </button>
        <span className="text-matt text-sm shrink-0">{auf ? '−' : '+'}</span>
      </div>

      {auf && (
        <div className="mt-4 space-y-3">
          {p.notiz && p.notiz !== '–' && <Hinweis titel="Zu beachten">{p.notiz}</Hinweis>}
          {p.casual && p.casual !== '–' && (
            <Hinweis titel="Locker gesagt" ton="warnung">
              <span className="jp text-base">{p.casual}</span>
            </Hinweis>
          )}
          {p.anime && p.anime !== '–' && (
            <Hinweis titel="Im Anime" ton="anime">{p.anime}</Hinweis>
          )}
        </div>
      )}
    </Panel>
  )
}

// ── Karten mit Wiederholungsplan ──────────────────────────────────────────
function Karten({ phrasen, onZurueck, romaji }) {
  const { karte, bewerteKarte, faellige } = useStore()
  const [stapel] = useState(() => {
    const dranSet = new Set(faellige(phrasen.map(idVon)))
    const dran = phrasen.filter((p) => dranSet.has(idVon(p)))
    const rest = phrasen.filter((p) => !dranSet.has(idVon(p)))
    return [...mischen(dran), ...mischen(rest)]
  })
  const [i, setI] = useState(0)
  const [offen, setOffen] = useState(false)

  const p = stapel[i]

  if (!p)
    return (
      <div>
        <BackBar titel="Durchgang geschafft" onZurueck={onZurueck} />
        <Panel className="text-center py-10">
          <div className="text-5xl mb-3 anim-stempel">🍵</div>
          <div className="text-xl font-bold mb-1">{stapel.length} Phrasen durch</div>
          <p className="text-sm text-matt mb-6">お疲れさまでした.</p>
          <Knopf onClick={onZurueck}>Zurück</Knopf>
        </Panel>
      </div>
    )

  function bewerten(w) {
    bewerteKarte(idVon(p), w)
    setOffen(false)
    setI((x) => x + 1)
  }

  return (
    <div>
      <BackBar titel="Phrasen-Karten" unterTitel={`${i + 1} / ${stapel.length}`} onZurueck={onZurueck} />
      <Fortschritt wert={i} max={stapel.length} className="mb-5" />

      <Panel className="mb-5" style={{ minHeight: 220 }}>
        <div className="text-xs text-matt uppercase tracking-wide mb-3">Wie sagst du …</div>
        <div className="text-2xl font-semibold leading-snug">{p.de}</div>

        {offen ? (
          <div className="mt-5 pt-5 border-t border-linie">
            <div className="flex items-start gap-3">
              <HoerKnopf onClick={() => sprich(p.jp)} />
              <div className="min-w-0">
                <div className="jp text-2xl leading-snug">{p.jp}</div>
                {p.kana !== p.jp && <div className="jp text-sm text-matt mt-1">{p.kana}</div>}
                {romaji && <div className="text-sm text-akzent mt-1">{p.ro}</div>}
              </div>
            </div>
            {p.casual && p.casual !== '–' && (
              <div className="mt-4">
                <Hinweis titel="Locker gesagt" ton="warnung">
                  <span className="jp">{p.casual}</span>
                </Hinweis>
              </div>
            )}
          </div>
        ) : (
          <button className="mt-6 text-sm text-akzent" onClick={() => setOffen(true)}>
            Auflösen →
          </button>
        )}
      </Panel>

      {offen && <BewertungsLeiste onBewerten={bewerten} vorschau={intervallVorschau(karte(idVon(p)))} />}
    </div>
  )
}

// ── Schnell-Drill ─────────────────────────────────────────────────────────
function Drill({ phrasen, onZurueck }) {
  const [fragen] = useState(() => mischen(phrasen).slice(0, 10))
  const [i, setI] = useState(0)
  const [gewaehlt, setGewaehlt] = useState(null)
  const [treffer, setTreffer] = useState(0)
  const { bewerteKarte } = useStore()

  const f = fragen[i]
  const optionen = useMemo(
    () => (f ? mischen([f, ...ablenker(PHRASEN, f, 3, 'jp')]) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [i, f]
  )

  if (!f)
    return (
      <div>
        <BackBar titel="Drill beendet" onZurueck={onZurueck} />
        <Panel className="text-center py-10">
          <div className="text-5xl font-bold mb-1 anim-pop">
            {treffer}
            <span className="text-matt text-2xl"> / {fragen.length}</span>
          </div>
          <p className="text-sm text-matt mb-6">Weiter so.</p>
          <Knopf onClick={onZurueck}>Zurück</Knopf>
        </Panel>
      </div>
    )

  function waehlen(o) {
    if (gewaehlt) return
    const richtig = o.id === f.id
    setGewaehlt(o)
    if (richtig) {
      setTreffer((t) => t + 1)
      sprich(f.jp)
    }
    bewerteKarte(idVon(f), richtig ? 'gut' : 'nochmal')
    setTimeout(() => {
      setGewaehlt(null)
      setI((x) => x + 1)
    }, richtig ? 900 : 1800)
  }

  return (
    <div>
      <BackBar titel="Schnell-Drill" unterTitel={`${i + 1} / ${fragen.length} · ${treffer} richtig`} onZurueck={onZurueck} />
      <Fortschritt wert={i} max={fragen.length} className="mb-6" />

      <Panel className="mb-5 py-7 text-center">
        <div className="text-xs text-matt uppercase tracking-wide mb-3">Welcher Satz passt?</div>
        <div className="text-xl font-semibold leading-snug">{f.de}</div>
      </Panel>

      <div className="space-y-3">
        {optionen.map((o) => {
          const richtig = o.id === f.id
          let stil = 'bg-panel2 border-linie'
          if (gewaehlt) {
            if (richtig) stil = 'bg-ok/20 border-ok anim-richtig-glow'
            else if (o.id === gewaehlt.id) stil = 'bg-err/20 border-err anim-wackeln'
            else stil = 'bg-panel border-linie opacity-40'
          }
          return (
            <button
              key={o.id}
              onClick={() => waehlen(o)}
              className={`w-full rounded-2xl border px-4 py-4 text-left transition active:scale-[0.99] ${stil}`}
            >
              <div className="jp text-lg leading-snug">{o.jp}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
