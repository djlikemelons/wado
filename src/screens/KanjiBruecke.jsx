// 漢字ブリッジ – die Kanji-Brücke.
// Der Teil der App, den es nur für Chinesisch-Sprecher gibt: Regeln zum Ableiten
// der On-Lesung aus dem Pinyin, ein Kern-Kanji-Set mit Doppellesung und das
// Falsche-Freunde-Duell.

import React, { useMemo, useState } from 'react'
import { BackBar, Panel, Knopf, Chip, Hinweis, Fortschritt, HoerKnopf } from '../components/UI'
import { REGELN, KANJI, KANJI_GRUPPEN, FALSCHE_FREUNDE } from '../data/kanji'
import { mischen, ablenker } from '../lib/utils'
import { sprich } from '../lib/sprache'
import { useStore } from '../store'

export default function KanjiBruecke({ onZurueck }) {
  const [ansicht, setAnsicht] = useState('start')

  if (ansicht === 'regeln') return <Regeln onZurueck={() => setAnsicht('start')} />
  if (ansicht === 'lesungen') return <LesungsQuiz onZurueck={() => setAnsicht('start')} />
  if (ansicht === 'kanji') return <KanjiListe onZurueck={() => setAnsicht('start')} />
  if (ansicht === 'ff') return <FalscheFreunde onZurueck={() => setAnsicht('start')} />

  return (
    <div>
      <BackBar
        titel="漢字ブリッジ · Kanji-Brücke"
        unterTitel="Dein Chinesisch als Startkapital – und die Fallen darin"
        onZurueck={onZurueck}
      />

      <Panel className="mb-4">
        <Hinweis titel="Worum es hier geht" ton="chinesisch">
          Als Chinesisch-Sprecher bekommst du die <b>Bedeutung</b> der meisten Kanji geschenkt und kannst die{' '}
          <b>On-Lesung</b> oft aus dem Pinyin herleiten. Nicht geschenkt bekommst du die <b>Kun-Lesung</b> – das
          japanische Ur-Wort – und alle Wörter, deren Bedeutung auseinandergedriftet ist. Genau diese drei Dinge
          trainiert dieser Bereich.
        </Hinweis>
      </Panel>

      <div className="space-y-3">
        <Kachel
          jp="法則"
          titel="Die Lautregeln"
          text="Sechs Faustregeln, mit denen du die On-Lesung aus dem Pinyin ableitest. shān → san, guó → koku, jīn → kin."
          onClick={() => setAnsicht('regeln')}
        />
        <Kachel
          jp="読み"
          titel="Lesungs-Quiz"
          text="Pinyin steht da, die japanische Lesung ist gesucht. Trainiert genau den Transfer."
          onClick={() => setAnsicht('lesungen')}
        />
        <Kachel
          jp="漢字"
          titel={`Kern-Kanji (${KANJI.length})`}
          text="Jedes Zeichen mit On- und Kun-Lesung, Beispielwörtern und dem Vergleich zum Chinesischen."
          onClick={() => setAnsicht('kanji')}
        />
        <Kachel
          jp="偽友"
          titel={`Falsche Freunde (${FALSCHE_FREUNDE.length})`}
          text="手紙 ist kein Klopapier und 愛人 nicht deine Frau. Als Duell: Welche Bedeutung ist die japanische?"
          akzent
          onClick={() => setAnsicht('ff')}
        />
      </div>
    </div>
  )
}

function Kachel({ jp, titel, text, onClick, akzent = false }) {
  return (
    <button
      onClick={onClick}
      className={`w-full verlauf-panel border rounded-3xl p-4 text-left hover:border-akzent/60 active:scale-[0.99] transition flex gap-4 items-start ${
        akzent ? 'border-akzent/40' : 'border-linie'
      }`}
    >
      <div className="jp text-3xl text-akzent shrink-0 w-[4.5rem] whitespace-nowrap">{jp}</div>
      <div className="min-w-0">
        <div className="font-semibold">{titel}</div>
        <div className="text-xs text-matt mt-1 leading-snug">{text}</div>
      </div>
    </button>
  )
}

// ── Regeln ────────────────────────────────────────────────────────────────
function Regeln({ onZurueck }) {
  const [offen, setOffen] = useState(REGELN[0].id)
  return (
    <div>
      <BackBar titel="Die Lautregeln" unterTitel="Pinyin → On-Lesung" onZurueck={onZurueck} />
      <Panel className="mb-4">
        <Hinweis titel="Vorher einmal lesen" ton="chinesisch">
          Diese Regeln treffen grob drei von vier Fällen – sie sind Wahrscheinlichkeiten, keine Gesetze. Ihr Wert
          liegt darin, dass du bei einem unbekannten Wort <i>raten</i> kannst statt zu raten. Und dass dir auffällt,
          wenn eine Lesung eine Ausnahme ist.
        </Hinweis>
      </Panel>

      <div className="space-y-3">
        {REGELN.map((r) => {
          const auf = offen === r.id
          return (
            <Panel key={r.id} className="cursor-pointer" onClick={() => setOffen(auf ? null : r.id)}>
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <div className="font-semibold">{r.titel}</div>
                  <div className="text-xs text-akzent mt-0.5">{r.kurz}</div>
                </div>
                <span className="text-matt text-sm">{auf ? '−' : '+'}</span>
              </div>
              {auf && (
                <>
                  <p className="text-sm text-matt leading-relaxed mt-3">{r.erklaerung}</p>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {r.beispiele.map((b) => (
                      <div key={b.z} className="bg-panel border border-linie rounded-2xl px-3 py-2">
                        <div className="flex items-baseline gap-2">
                          <span className="jp text-2xl">{b.z}</span>
                          <span className="cn text-xs text-ai">{b.py}</span>
                        </div>
                        <div className="text-sm text-akzent mt-0.5">{b.on}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </Panel>
          )
        })}
      </div>
    </div>
  )
}

// ── Lesungs-Quiz ──────────────────────────────────────────────────────────
// Aufgabe: Zeichen + Pinyin sind gegeben, gesucht ist die On-Lesung.
function LesungsQuiz({ onZurueck }) {
  const alle = useMemo(() => REGELN.flatMap((r) => r.beispiele.map((b) => ({ ...b, regel: r }))), [])
  const [fragen] = useState(() => mischen(alle).slice(0, 10))
  const [i, setI] = useState(0)
  const [gewaehlt, setGewaehlt] = useState(null)
  const [treffer, setTreffer] = useState(0)

  const f = fragen[i]
  const optionen = useMemo(() => (f ? mischen([f, ...ablenker(alle, f, 3, 'on')]) : []), [i, f, alle])

  if (!f)
    return (
      <div>
        <BackBar titel="Quiz beendet" onZurueck={onZurueck} />
        <Panel className="text-center py-10">
          <div className="text-5xl font-bold mb-1 anim-pop">
            {treffer}
            <span className="text-matt text-2xl"> / {fragen.length}</span>
          </div>
          <p className="text-sm text-matt mb-6">
            Genau dieser Transfer ist dein Vorsprung. Kein Lerner ohne Chinesisch kann so raten.
          </p>
          <Knopf onClick={onZurueck}>Zurück</Knopf>
        </Panel>
      </div>
    )

  function waehlen(o) {
    if (gewaehlt) return
    setGewaehlt(o)
    if (o.on === f.on) setTreffer((t) => t + 1)
    setTimeout(() => {
      setGewaehlt(null)
      setI((x) => x + 1)
    }, o.on === f.on ? 700 : 1800)
  }

  return (
    <div>
      <BackBar titel="Lesungs-Quiz" unterTitel={`${i + 1} / ${fragen.length} · ${treffer} richtig`} onZurueck={onZurueck} />
      <Fortschritt wert={i} max={fragen.length} className="mb-6" />

      <Panel className="text-center mb-6 py-8">
        <div className="jp text-[90px] leading-none">{f.z}</div>
        <div className="cn text-lg text-ai mt-2">{f.py}</div>
        <div className="text-xs text-matt mt-3">Wie lautet die japanische On-Lesung?</div>
      </Panel>

      <div className="grid grid-cols-2 gap-3">
        {optionen.map((o) => {
          const richtig = o.on === f.on
          let stil = 'bg-panel2 border-linie'
          if (gewaehlt) {
            if (richtig) stil = 'bg-ok/20 border-ok text-ok anim-richtig-glow'
            else if (o.on === gewaehlt.on) stil = 'bg-err/20 border-err text-err anim-wackeln'
            else stil = 'bg-panel border-linie opacity-40'
          }
          return (
            <button
              key={o.on + o.z}
              onClick={() => waehlen(o)}
              className={`rounded-2xl border py-4 px-2 text-base font-semibold transition active:scale-95 ${stil}`}
            >
              {o.on}
            </button>
          )
        })}
      </div>

      {gewaehlt && (
        <Panel className="mt-4">
          <Hinweis titel={f.regel.kurz} ton={gewaehlt.on === f.on ? 'chinesisch' : 'warnung'}>
            {f.regel.erklaerung}
          </Hinweis>
        </Panel>
      )}
    </div>
  )
}

// ── Kanji-Liste ───────────────────────────────────────────────────────────
function KanjiListe({ onZurueck }) {
  const [gruppe, setGruppe] = useState(KANJI_GRUPPEN[0])
  const [detail, setDetail] = useState(null)

  if (detail) return <KanjiDetail k={detail} onZurueck={() => setDetail(null)} />

  const liste = KANJI.filter((k) => k.gruppe === gruppe)

  return (
    <div>
      <BackBar titel="Kern-Kanji" unterTitel={`${KANJI.length} Zeichen für den Anfang`} onZurueck={onZurueck} />
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 -mx-1 px-1">
        {KANJI_GRUPPEN.map((g) => (
          <Chip key={g} aktiv={gruppe === g} onClick={() => setGruppe(g)}>
            {g}
          </Chip>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {liste.map((k) => (
          <button
            key={k.z}
            onClick={() => setDetail(k)}
            className="verlauf-panel border border-linie rounded-2xl p-3 hover:border-akzent/60 active:scale-95 transition"
          >
            <div className="jp text-4xl leading-none">{k.z}</div>
            <div className="text-[11px] text-akzent mt-1.5 truncate">{k.on}</div>
            <div className="text-[10px] text-matt truncate">{k.bed}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

function KanjiDetail({ k, onZurueck }) {
  return (
    <div>
      <BackBar titel={k.bed} unterTitel={k.gruppe} onZurueck={onZurueck} />

      <Panel className="text-center mb-4 py-6">
        <div className="jp text-[110px] leading-none">{k.z}</div>
        <div className="cn text-base text-ai mt-2">Chinesisch: {k.py}</div>
      </Panel>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <Panel>
          <div className="text-xs text-matt uppercase tracking-wide mb-1">On-Lesung</div>
          <div className="jp text-xl text-akzent">{k.on}</div>
          <div className="text-[11px] text-matt mt-1.5 leading-snug">
            Aus dem Chinesischen entlehnt – hier hilft dir dein Pinyin.
          </div>
        </Panel>
        <Panel>
          <div className="text-xs text-matt uppercase tracking-wide mb-1">Kun-Lesung</div>
          <div className="jp text-xl">{k.kun}</div>
          <div className="text-[11px] text-matt mt-1.5 leading-snug">
            Japanisches Ur-Wort – komplett neu, kein Transfer möglich.
          </div>
        </Panel>
      </div>

      <Panel className="mb-4">
        <div className="text-xs text-matt uppercase tracking-wide mb-3">Im Wort</div>
        <div className="space-y-2">
          {k.woerter.map((w) => (
            <div key={w.w} className="flex items-center gap-3">
              <HoerKnopf klein onClick={() => sprich(w.w)} />
              <div className="min-w-0">
                <div className="jp text-lg">
                  {w.w} <span className="text-matt text-sm">{w.l}</span>
                </div>
                <div className="text-xs text-matt">{w.d}</div>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {k.hinweis && (
        <Panel>
          <Hinweis titel="Achtung, Unterschied zum Chinesischen" ton="warnung">
            {k.hinweis}
          </Hinweis>
        </Panel>
      )}
    </div>
  )
}

// ── Falsche-Freunde-Duell ─────────────────────────────────────────────────
function FalscheFreunde({ onZurueck }) {
  const [modus, setModus] = useState('liste')

  if (modus === 'duell') return <Duell onZurueck={() => setModus('liste')} />

  return (
    <div>
      <BackBar titel="Falsche Freunde" unterTitel="Wo dich dein Chinesisch reinlegt" onZurueck={onZurueck} />
      <Knopf className="w-full mb-4" onClick={() => setModus('duell')}>
        Duell starten – welche Bedeutung ist die japanische?
      </Knopf>

      <div className="space-y-3">
        {FALSCHE_FREUNDE.map((f) => (
          <Panel key={f.z}>
            <div className="flex items-start gap-3 mb-3">
              <div className="jp text-4xl leading-none shrink-0">{f.z}</div>
              <div className="min-w-0 flex-1">
                <div className="text-xs text-matt">{f.jl}</div>
                <div className="flex gap-1 mt-1">
                  {Array.from({ length: f.gefahr }).map((_, n) => (
                    <span key={n} className="text-xs">🔥</span>
                  ))}
                </div>
              </div>
              <HoerKnopf klein onClick={() => sprich(f.z)} />
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-akzent/10 border border-akzent/40 rounded-2xl px-3 py-2">
                <div className="text-[10px] text-akzent uppercase tracking-wide">Japanisch</div>
                <div className="text-sm mt-0.5">{f.jp}</div>
              </div>
              <div className="bg-ai/10 border border-ai/40 rounded-2xl px-3 py-2">
                <div className="text-[10px] text-ai tracking-wide">
                  <span className="uppercase">Chinesisch</span> <span className="cn">{f.py}</span>
                </div>
                <div className="text-sm mt-0.5">{f.cn}</div>
              </div>
            </div>
            <Hinweis>{f.eselsbruecke}</Hinweis>
          </Panel>
        ))}
      </div>
    </div>
  )
}

function Duell({ onZurueck }) {
  const [fragen] = useState(() => mischen(FALSCHE_FREUNDE).slice(0, 10))
  const [i, setI] = useState(0)
  const [gewaehlt, setGewaehlt] = useState(null)
  const [treffer, setTreffer] = useState(0)

  const f = fragen[i]
  // Seite der japanischen Bedeutung pro Frage festlegen, damit man nicht auf
  // die Position tippen kann – abhängig vom Index, also stabil beim Rerender.
  const jpLinks = useMemo(() => i % 2 === 0, [i])

  if (!f)
    return (
      <div>
        <BackBar titel="Duell beendet" onZurueck={onZurueck} />
        <Panel className="text-center py-10">
          <div className="text-5xl font-bold mb-1 anim-pop">
            {treffer}
            <span className="text-matt text-2xl"> / {fragen.length}</span>
          </div>
          <p className="text-sm text-matt mb-6">
            {treffer >= 8
              ? 'Die Fallen kennst du. Das ist die halbe Miete.'
              : 'Genau deshalb gibt es diesen Modus – die Fallen sind hartnäckig.'}
          </p>
          <Knopf onClick={onZurueck}>Zurück</Knopf>
        </Panel>
      </div>
    )

  function waehlen(istJapanisch) {
    if (gewaehlt !== null) return
    setGewaehlt(istJapanisch)
    if (istJapanisch) setTreffer((t) => t + 1)
    setTimeout(() => {
      setGewaehlt(null)
      setI((x) => x + 1)
    }, 2200)
  }

  // key="jp"/"cn" ist wichtig: ohne sie recycelt React beim Seitenwechsel denselben
  // DOM-Knoten, und die Grün-Animation der letzten Antwort blitzt kurz auf der
  // falschen Karte auf.
  const KarteJP = (
    <button
      key="jp"
      onClick={() => waehlen(true)}
      disabled={gewaehlt !== null}
      className={`rounded-2xl border p-4 text-left transition active:scale-95 min-h-[110px] ${
        gewaehlt !== null ? 'bg-ok/20 border-ok anim-richtig-glow' : 'bg-panel2 border-linie hover:border-akzent/60'
      }`}
    >
      <div className="text-sm leading-snug">{f.jp}</div>
      {gewaehlt !== null && <div className="text-[10px] text-ok mt-2 uppercase tracking-wide">japanisch ✓</div>}
    </button>
  )

  const KarteCN = (
    <button
      key="cn"
      onClick={() => waehlen(false)}
      disabled={gewaehlt !== null}
      className={`rounded-2xl border p-4 text-left transition active:scale-95 min-h-[110px] ${
        gewaehlt === false
          ? 'bg-err/20 border-err anim-wackeln'
          : gewaehlt !== null
          ? 'bg-panel border-linie opacity-50'
          : 'bg-panel2 border-linie hover:border-akzent/60'
      }`}
    >
      <div className="text-sm leading-snug">{f.cn}</div>
      {gewaehlt !== null && (
        <div className="text-[10px] text-ai mt-2 tracking-wide">
          <span className="uppercase">chinesisch</span> · <span className="cn">{f.py}</span>
        </div>
      )}
    </button>
  )

  return (
    <div>
      <BackBar titel="Duell" unterTitel={`${i + 1} / ${fragen.length} · ${treffer} richtig`} onZurueck={onZurueck} />
      <Fortschritt wert={i} max={fragen.length} className="mb-6" />

      <Panel className="text-center mb-5 py-7">
        <div className="jp text-[80px] leading-none">{f.z}</div>
        <div className="text-xs text-matt mt-3">Welche Bedeutung ist die japanische?</div>
      </Panel>

      {/* Als Array gerendert, damit die keys greifen – bei zwei getrennten
          JSX-Slots würde React weiterhin nach Position abgleichen. */}
      <div className="grid grid-cols-2 gap-3">{jpLinks ? [KarteJP, KarteCN] : [KarteCN, KarteJP]}</div>

      {gewaehlt !== null && (
        <Panel className="mt-4">
          <div className="text-sm text-matt mb-2">{f.jl}</div>
          <Hinweis titel="Merkhilfe" ton="anime">{f.eselsbruecke}</Hinweis>
        </Panel>
      )}
    </div>
  )
}
