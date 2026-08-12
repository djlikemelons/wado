// 仮名道場 – Kana-Dōjō.
// Vier Wege durch dieselben Zeichen: Lernkarten (SRS), Quiz, Verwechsler-Training
// und die komplette Tabelle zum Nachschlagen.

import React, { useMemo, useState } from 'react'
import { BackBar, Panel, Knopf, Chip, Fortschritt, BewertungsLeiste, Hinweis, HoerKnopf } from '../components/UI'
import Schreibfeld from '../components/Schreibfeld'
import {
  HIRAGANA, KATAKANA, DAKUTEN_HIRA, DAKUTEN_KATA, YOON_HIRA, YOON_KATA, VERWECHSLER, pakete,
} from '../data/kana'
import { useStore } from '../store'
import { intervallVorschau } from '../lib/srs'
import { mischen, ablenker } from '../lib/utils'
import { sprich } from '../lib/sprache'

const idVon = (schrift, k) => `${schrift === 'katakana' ? 'kata' : 'hira'}:${k}`

export default function KanaDojo({ onZurueck }) {
  const [schrift, setSchrift] = useState('hiragana')
  const [ansicht, setAnsicht] = useState('uebersicht')
  const [paketFilter, setPaketFilter] = useState(null) // null = alle

  const basis = schrift === 'katakana' ? KATAKANA : HIRAGANA
  const gruppen = useMemo(() => pakete(schrift), [schrift])

  const auswahl = useMemo(() => {
    if (!paketFilter) return basis
    return gruppen.find((g) => g.id === paketFilter)?.zeichen || basis
  }, [paketFilter, gruppen, basis])

  if (ansicht === 'lernen')
    return <Lernkarten schrift={schrift} zeichen={auswahl} onZurueck={() => setAnsicht('uebersicht')} />
  if (ansicht === 'quiz')
    return <Quiz schrift={schrift} zeichen={auswahl} pool={basis} onZurueck={() => setAnsicht('uebersicht')} />
  if (ansicht === 'verwechsler')
    return <VerwechslerTraining schrift={schrift} onZurueck={() => setAnsicht('uebersicht')} />
  if (ansicht === 'tabelle')
    return <Tabelle schrift={schrift} onZurueck={() => setAnsicht('uebersicht')} />

  return (
    <Uebersicht
      schrift={schrift}
      setSchrift={(s) => {
        setSchrift(s)
        setPaketFilter(null)
      }}
      gruppen={gruppen}
      basis={basis}
      paketFilter={paketFilter}
      setPaketFilter={setPaketFilter}
      setAnsicht={setAnsicht}
      onZurueck={onZurueck}
    />
  )
}

// ── Übersicht ─────────────────────────────────────────────────────────────
function Uebersicht({ schrift, setSchrift, gruppen, basis, paketFilter, setPaketFilter, setAnsicht, onZurueck }) {
  const { gemeistert, angefasst, faellige, neue } = useStore()
  const alleIds = basis.map((z) => idVon(schrift, z.k))
  const kannIch = gemeistert(alleIds, 3)
  const begonnen = angefasst(alleIds)
  const aktuelleIds = paketFilter
    ? gruppen.find((g) => g.id === paketFilter).zeichen.map((z) => idVon(schrift, z.k))
    : alleIds
  const dran = faellige(aktuelleIds, true).length
  const frisch = neue(aktuelleIds).length

  return (
    <div>
      <BackBar titel="仮名道場 · Kana-Dōjō" unterTitel="Die Grundschrift. Ohne sie geht nichts." onZurueck={onZurueck} />

      <div className="flex gap-2 mb-5">
        <Chip aktiv={schrift === 'hiragana'} onClick={() => setSchrift('hiragana')} className="flex-1">
          ひらがな Hiragana
        </Chip>
        <Chip aktiv={schrift === 'katakana'} onClick={() => setSchrift('katakana')} className="flex-1">
          カタカナ Katakana
        </Chip>
      </div>

      <Panel className="mb-4">
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-sm text-matt">Sitzt sicher</span>
          <span className="text-sm">
            <span className="text-xl font-bold text-akzent">{kannIch}</span>
            <span className="text-matt"> / {basis.length}</span>
          </span>
        </div>
        <Fortschritt wert={kannIch} max={basis.length} />
        <div className="text-xs text-matt mt-2">
          {begonnen} angefangen · {dran} zu wiederholen · {frisch} noch nie gesehen
        </div>
      </Panel>

      <div className="mb-4">
        <div className="text-xs text-matt uppercase tracking-wide mb-2">Lernpaket wählen</div>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
          <Chip aktiv={!paketFilter} onClick={() => setPaketFilter(null)}>
            Alle {basis.length}
          </Chip>
          {gruppen.map((g) => {
            const ids = g.zeichen.map((z) => idVon(schrift, z.k))
            const fertig = gemeistert(ids, 3)
            return (
              <Chip key={g.id} aktiv={paketFilter === g.id} onClick={() => setPaketFilter(g.id)}>
                <span className="jp">{g.titel}</span>
                {fertig > 0 && <span className="ml-1.5 text-[10px] text-ok">{fertig}/{ids.length}</span>}
              </Chip>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ModusKachel
          titel="Lernkarten"
          jp="学ぶ"
          text="Zeichen mit Eselsbrücke, Strichzahl und Nachfahr-Fläche. Mit Wiederholungsplan."
          badge={dran > 0 ? `${dran} fällig` : frisch > 0 ? 'neu' : null}
          onClick={() => setAnsicht('lernen')}
        />
        <ModusKachel
          titel="Quiz"
          jp="試す"
          text="Zeichen erkennen auf Zeit – in beide Richtungen."
          onClick={() => setAnsicht('quiz')}
        />
        <ModusKachel
          titel="Verwechsler"
          jp="紛らわしい"
          text="シ vs. ツ und die anderen Zeichen, an denen alle scheitern."
          onClick={() => setAnsicht('verwechsler')}
        />
        <ModusKachel
          titel="Tabelle"
          jp="五十音"
          text="Alles auf einen Blick, inklusive Dakuten und Kombis."
          onClick={() => setAnsicht('tabelle')}
        />
      </div>
    </div>
  )
}

function ModusKachel({ titel, jp, text, badge, onClick }) {
  return (
    <button
      onClick={onClick}
      className="verlauf-panel border border-linie rounded-3xl p-4 text-left hover:border-akzent/60 active:scale-[0.98] transition"
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <div className="jp text-2xl text-akzent">{jp}</div>
        {badge && <span className="text-[10px] bg-akzent/20 text-akzent rounded-full px-2 py-0.5">{badge}</span>}
      </div>
      <div className="font-semibold">{titel}</div>
      <div className="text-xs text-matt mt-1 leading-snug">{text}</div>
    </button>
  )
}

// ── Lernkarten ────────────────────────────────────────────────────────────
function Lernkarten({ schrift, zeichen, onZurueck }) {
  const { karte, bewerteKarte, faellige } = useStore()

  // Reihenfolge einmal beim Öffnen festlegen: fällige zuerst, dann der Rest
  const [stapel] = useState(() => {
    const ids = zeichen.map((z) => idVon(schrift, z.k))
    const dranSet = new Set(faellige(ids))
    const dran = zeichen.filter((z) => dranSet.has(idVon(schrift, z.k)))
    const rest = zeichen.filter((z) => !dranSet.has(idVon(schrift, z.k)))
    return [...mischen(dran), ...mischen(rest)]
  })
  const [i, setI] = useState(0)
  const [offen, setOffen] = useState(false)

  const z = stapel[i]
  const fertig = i >= stapel.length

  function bewerten(w) {
    bewerteKarte(idVon(schrift, z.k), w)
    setOffen(false)
    setI((x) => x + 1)
  }

  if (fertig)
    return (
      <div>
        <BackBar titel="Durchgang geschafft" onZurueck={onZurueck} />
        <Panel className="text-center py-10">
          <div className="text-5xl mb-3 anim-stempel">🎴</div>
          <div className="text-xl font-bold mb-1">{stapel.length} Zeichen durch</div>
          <p className="text-sm text-matt mb-6">
            Die Wiederholungen sind eingeplant. Morgen kommen die dran, die noch wackeln.
          </p>
          <Knopf onClick={onZurueck}>Zurück zum Dōjō</Knopf>
        </Panel>
      </div>
    )

  const k = karte(idVon(schrift, z.k))
  const vorschau = intervallVorschau(k)

  return (
    <div>
      <BackBar titel="Lernkarten" unterTitel={`${i + 1} / ${stapel.length}`} onZurueck={onZurueck}
        rechts={<HoerKnopf klein onClick={() => sprich(z.k)} />} />
      <Fortschritt wert={i} max={stapel.length} className="mb-5" />

      <div className="flip-aussen mb-5" onClick={() => !offen && setOffen(true)}>
        <div className={`flip-innen ${offen ? 'offen' : ''}`} style={{ minHeight: 260 }}>
          {/* Vorderseite */}
          <div className={`flip-seite ${offen ? 'absolute inset-0' : ''}`}>
            <Panel className="flex flex-col items-center justify-center cursor-pointer" style={{ minHeight: 260 }}>
              <div className="jp text-[120px] leading-none">{z.k}</div>
              <div className="text-xs text-matt mt-4">Tippen zum Umdrehen</div>
            </Panel>
          </div>
          {/* Rückseite */}
          <div className={`flip-seite flip-rueck ${offen ? '' : 'absolute inset-0'}`}>
            <Panel style={{ minHeight: 260 }}>
              <div className="flex items-center gap-4 mb-4">
                <div className="jp text-6xl leading-none">{z.k}</div>
                <div>
                  <div className="text-3xl font-bold text-akzent">{z.r}</div>
                  <div className="text-xs text-matt">{z.s} {z.s === 1 ? 'Strich' : 'Striche'}</div>
                </div>
              </div>
              <Hinweis titel="Eselsbrücke">{z.m}</Hinweis>
            </Panel>
          </div>
        </div>
      </div>

      {offen && (
        <>
          <div className="flex justify-center mb-5">
            <Schreibfeld zeichen={z.k} groesse={180} />
          </div>
          <BewertungsLeiste onBewerten={bewerten} vorschau={vorschau} />
        </>
      )}
    </div>
  )
}

// ── Quiz ──────────────────────────────────────────────────────────────────
function Quiz({ schrift, zeichen, pool, onZurueck }) {
  const { bewerteKarte } = useStore()
  const [richtung, setRichtung] = useState('kana-ro') // kana-ro | ro-kana
  const [runde, setRunde] = useState(null)

  if (!runde)
    return (
      <div>
        <BackBar titel="Quiz" onZurueck={onZurueck} />
        <Panel className="mb-4">
          <div className="text-sm text-matt mb-3">Richtung</div>
          <div className="flex gap-2">
            <Chip aktiv={richtung === 'kana-ro'} onClick={() => setRichtung('kana-ro')} className="flex-1">
              Zeichen → Laut
            </Chip>
            <Chip aktiv={richtung === 'ro-kana'} onClick={() => setRichtung('ro-kana')} className="flex-1">
              Laut → Zeichen
            </Chip>
          </div>
          <p className="text-xs text-matt mt-3 leading-relaxed">
            „Laut → Zeichen“ ist deutlich schwerer und die eigentlich nützliche Richtung – erkennen kannst du
            ein Zeichen schon, wenn du es nur halb kennst.
          </p>
        </Panel>
        <Knopf className="w-full" onClick={() => setRunde(mischen(zeichen).slice(0, 10))}>
          10 Fragen starten
        </Knopf>
      </div>
    )

  return (
    <QuizLauf
      schrift={schrift}
      fragen={runde}
      pool={pool}
      richtung={richtung}
      onFertig={() => setRunde(null)}
      onZurueck={onZurueck}
      onBewerten={bewerteKarte}
    />
  )
}

function QuizLauf({ schrift, fragen, pool, richtung, onFertig, onZurueck, onBewerten }) {
  const [i, setI] = useState(0)
  const [gewaehlt, setGewaehlt] = useState(null)
  const [treffer, setTreffer] = useState(0)

  const z = fragen[i]
  const optionen = useMemo(() => {
    if (!z) return []
    return mischen([z, ...ablenker(pool, z, 3, 'r')])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, z])

  if (!z)
    return (
      <div>
        <BackBar titel="Quiz beendet" onZurueck={onZurueck} />
        <Panel className="text-center py-10">
          <div className="text-5xl font-bold mb-1 anim-pop">
            {treffer}
            <span className="text-matt text-2xl"> / {fragen.length}</span>
          </div>
          <p className="text-sm text-matt mb-6">
            {treffer === fragen.length
              ? 'Fehlerfrei. Nächstes Paket.'
              : treffer >= fragen.length * 0.7
              ? 'Solide. Die Wackelkandidaten sind auf Wiedervorlage.'
              : 'Noch nicht sicher – geh die Eselsbrücken nochmal durch.'}
          </p>
          <div className="flex gap-2 justify-center">
            <Knopf variante="sekundaer" onClick={onZurueck}>Zum Dōjō</Knopf>
            <Knopf onClick={onFertig}>Nochmal</Knopf>
          </div>
        </Panel>
      </div>
    )

  function waehlen(opt) {
    if (gewaehlt) return
    const korrekt = opt.r === z.r
    setGewaehlt(opt)
    if (korrekt) setTreffer((t) => t + 1)
    onBewerten(idVon(schrift, z.k), korrekt ? 'gut' : 'nochmal')
    setTimeout(() => {
      setGewaehlt(null)
      setI((x) => x + 1)
    }, korrekt ? 550 : 1300)
  }

  return (
    <div>
      <BackBar titel="Quiz" unterTitel={`${i + 1} / ${fragen.length} · ${treffer} richtig`} onZurueck={onZurueck} />
      <Fortschritt wert={i} max={fragen.length} className="mb-6" />

      <Panel className="flex items-center justify-center mb-6" style={{ minHeight: 170 }}>
        {richtung === 'kana-ro' ? (
          <div className="jp text-[100px] leading-none">{z.k}</div>
        ) : (
          <div className="text-6xl font-bold text-akzent">{z.r}</div>
        )}
      </Panel>

      <div className="grid grid-cols-2 gap-3">
        {optionen.map((opt) => {
          const istRichtig = opt.r === z.r
          const gewaehltDies = gewaehlt && (richtung === 'kana-ro' ? opt.r === gewaehlt.r : opt.k === gewaehlt.k)
          let stil = 'bg-panel2 border-linie'
          if (gewaehlt) {
            if (istRichtig) stil = 'bg-ok/20 border-ok text-ok anim-richtig-glow'
            else if (gewaehltDies) stil = 'bg-err/20 border-err text-err anim-wackeln'
            else stil = 'bg-panel border-linie opacity-40'
          }
          return (
            <button
              key={opt.k}
              onClick={() => waehlen(opt)}
              className={`rounded-2xl border py-6 transition active:scale-95 ${stil}`}
            >
              {richtung === 'kana-ro' ? (
                <span className="text-2xl font-bold">{opt.r}</span>
              ) : (
                <span className="jp text-5xl">{opt.k}</span>
              )}
            </button>
          )
        })}
      </div>

      {gewaehlt && gewaehlt.r !== z.r && (
        <Panel className="mt-4">
          <Hinweis titel="Eselsbrücke" ton="warnung">{z.m}</Hinweis>
        </Panel>
      )}
    </div>
  )
}

// ── Verwechsler ───────────────────────────────────────────────────────────
function VerwechslerTraining({ schrift, onZurueck }) {
  const [drill, setDrill] = useState(null)
  const alle = [...HIRAGANA, ...KATAKANA]

  if (drill) {
    const zeichen = drill.paar.map((k) => alle.find((z) => z.k === k)).filter(Boolean)
    return (
      <QuizLauf
        schrift={drill.paar[0] === drill.paar[0].normalize() && /[ぁ-ん]/.test(drill.paar[0]) ? 'hiragana' : 'katakana'}
        fragen={mischen([...zeichen, ...zeichen, ...zeichen]).slice(0, 9)}
        pool={zeichen.length >= 3 ? zeichen : [...zeichen, ...ablenker(alle, zeichen[0], 2, 'r')]}
        richtung="kana-ro"
        onFertig={() => setDrill(null)}
        onZurueck={() => setDrill(null)}
        onBewerten={() => {}}
      />
    )
  }

  return (
    <div>
      <BackBar titel="Verwechsler" unterTitel="Die Zeichen, an denen jeder scheitert" onZurueck={onZurueck} />
      <Panel className="mb-4">
        <Hinweis titel="Die eine Regel, die vier Zeichen rettet" ton="warnung">
          Bei <span className="jp">シ</span> und <span className="jp">ン</span> kommen die Striche{' '}
          <b>flach von links</b>. Bei <span className="jp">ツ</span> und <span className="jp">ソ</span> fallen sie{' '}
          <b>steil von oben</b>. Wenn du das einmal sitzen hast, ist der häufigste Katakana-Fehler erledigt.
        </Hinweis>
      </Panel>

      <div className="space-y-3">
        {VERWECHSLER.map((v) => (
          <Panel key={v.titel}>
            <div className="flex items-center gap-3 mb-2">
              <div className="jp text-4xl flex gap-2">
                {v.paar.map((p) => (
                  <span key={p}>{p}</span>
                ))}
              </div>
              <div className="font-semibold flex-1">{v.titel}</div>
            </div>
            <p className="text-sm text-matt leading-relaxed mb-3">{v.trick}</p>
            <Knopf variante="sekundaer" className="text-sm py-2 px-4" onClick={() => setDrill(v)}>
              Kurz drillen
            </Knopf>
          </Panel>
        ))}
      </div>
    </div>
  )
}

// ── Tabelle ───────────────────────────────────────────────────────────────
function Tabelle({ schrift, onZurueck }) {
  const [teil, setTeil] = useState('grund')
  const grund = schrift === 'katakana' ? KATAKANA : HIRAGANA
  const dak = schrift === 'katakana' ? DAKUTEN_KATA : DAKUTEN_HIRA
  const yoon = schrift === 'katakana' ? YOON_KATA : YOON_HIRA
  const liste = teil === 'grund' ? grund : teil === 'dakuten' ? dak : yoon

  return (
    <div>
      <BackBar
        titel="五十音 · Die Tabelle"
        unterTitel={schrift === 'katakana' ? 'カタカナ' : 'ひらがな'}
        onZurueck={onZurueck}
      />
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        <Chip aktiv={teil === 'grund'} onClick={() => setTeil('grund')}>Grundzeichen 46</Chip>
        <Chip aktiv={teil === 'dakuten'} onClick={() => setTeil('dakuten')}>Dakuten ゛゜</Chip>
        <Chip aktiv={teil === 'yoon'} onClick={() => setTeil('yoon')}>Kombis ゃゅょ</Chip>
      </div>

      {teil === 'dakuten' && (
        <Panel className="mb-4">
          <Hinweis titel="Kein neues Zeichen">
            Zwei Striche (゛) machen aus k→g, s→z, t→d, h→b. Der kleine Kreis (゜) macht aus h→p. Das sind keine
            neuen Zeichen, sondern nur Zusätze – 25 Silben praktisch geschenkt.
          </Hinweis>
        </Panel>
      )}
      {teil === 'yoon' && (
        <Panel className="mb-4">
          <Hinweis titel="Zwei Zeichen, eine Silbe">
            Ein KLEINES ゃ/ゅ/ょ hinter einem i-Zeichen verschmilzt zu einer einzigen Silbe: き + ゃ = きゃ (kya),
            nicht „kiya“. Achte auf die Größe – きや wären zwei Silben.
          </Hinweis>
        </Panel>
      )}

      <div className="grid grid-cols-5 gap-2">
        {liste.map((z) => (
          <button
            key={z.k}
            onClick={() => sprich(z.k)}
            className="verlauf-panel border border-linie rounded-2xl py-3 hover:border-akzent/60 active:scale-95 transition"
          >
            <div className="jp text-2xl leading-none">{z.k}</div>
            <div className="text-[11px] text-matt mt-1">{z.r}</div>
          </button>
        ))}
      </div>
      <p className="text-xs text-matt text-center mt-4">Zum Anhören antippen</p>
    </div>
  )
}
