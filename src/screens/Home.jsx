// Startseite: Wo stehe ich, was ist heute dran, und was kommt als Nächstes.

import React from 'react'
import { Panel, Fortschritt, Hinweis } from '../components/UI'
import { HIRAGANA, KATAKANA } from '../data/kana'
import { PHRASEN } from '../data/smalltalk'
import { KULTUR } from '../data/kultur'
import { KANJI } from '../data/kanji'
import { useStore } from '../store'
import { tagesIndex } from '../lib/utils'

// Der Fahrplan aus der Lernstrategie – hier als sichtbarer Weg, nicht als Text im Kopf.
const ETAPPEN = [
  { id: 'hira', titel: 'Hiragana', dauer: 'Woche 1–2', text: '46 Zeichen. Danach kannst du alles lesen, was in dieser App steht.' },
  { id: 'kata', titel: 'Katakana', dauer: 'Woche 3', text: 'Nochmal 46 – und mit ihnen schlagartig hunderte Lehnwörter aus dem Englischen.' },
  { id: 'phrasen', titel: 'Small Talk', dauer: 'Woche 4–10', text: 'Vorstellen, bestellen, fragen. Parallel die ersten Kanji über die Brücke.' },
  { id: 'kanji', titel: 'Kanji-Lesungen', dauer: 'ab Monat 3', text: 'Systematisch, immer im Wort – nie ein Zeichen isoliert.' },
]

export default function Home({ onNavigieren }) {
  const { statistik, gemeistert, faellige, neue } = useStore()

  const hiraIds = HIRAGANA.map((z) => `hira:${z.k}`)
  const kataIds = KATAKANA.map((z) => `kata:${z.k}`)
  const phraseIds = PHRASEN.map((p) => `phrase:${p.id}`)

  const hira = gemeistert(hiraIds, 3)
  const kata = gemeistert(kataIds, 3)
  const phrasen = gemeistert(phraseIds, 3)
  const alleIds = [...hiraIds, ...kataIds, ...phraseIds]
  const dran = faellige(alleIds, true).length
  const nochNie = neue(alleIds).length

  // Aktuelle Etappe aus dem Fortschritt ableiten
  const etappeAktiv = hira < HIRAGANA.length * 0.8 ? 'hira' : kata < KATAKANA.length * 0.8 ? 'kata' : phrasen < PHRASEN.length * 0.6 ? 'phrasen' : 'kanji'

  const stunde = new Date().getHours()
  const gruss =
    stunde < 10
      ? { jp: 'おはようございます', de: 'Guten Morgen' }
      : stunde < 18
      ? { jp: 'こんにちは', de: 'Guten Tag' }
      : { jp: 'こんばんは', de: 'Guten Abend' }

  const haeppchen = KULTUR[tagesIndex(KULTUR.length)]

  return (
    <div>
      <header className="mb-6 pt-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="jp text-3xl leading-tight">{gruss.jp}</div>
            <div className="text-sm text-matt mt-1">{gruss.de}</div>
          </div>
          <button
            onClick={() => onNavigieren('einstellungen')}
            aria-label="Einstellungen"
            className="w-11 h-11 shrink-0 rounded-2xl bg-panel2 border border-linie flex items-center justify-center hover:border-akzent/60 transition"
          >
            ⚙︎
          </button>
        </div>
      </header>

      <Panel className="mb-4">
        <div className="grid grid-cols-3 gap-3 text-center mb-4">
          <div>
            <div className="text-2xl font-bold text-gold">{statistik.streak}</div>
            <div className="text-[11px] text-matt">Tage am Stück</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-akzent">{dran}</div>
            <div className="text-[11px] text-matt">zu wiederholen</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{statistik.geuebtHeute}</div>
            <div className="text-[11px] text-matt">heute geübt</div>
          </div>
        </div>

        <div className="space-y-2.5">
          <Balken label="ひらがな Hiragana" wert={hira} max={HIRAGANA.length} />
          <Balken label="カタカナ Katakana" wert={kata} max={KATAKANA.length} />
          <Balken label="雑談 Phrasen" wert={phrasen} max={PHRASEN.length} />
        </div>
      </Panel>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <Kachel
          jp="仮名"
          titel="Kana-Dōjō"
          text="Die Grundschrift"
          badge={faellige([...hiraIds, ...kataIds], true).length}
          onClick={() => onNavigieren('kana')}
        />
        <Kachel jp="漢字" titel="Kanji-Brücke" text="Chinesisch nutzen" onClick={() => onNavigieren('kanji')} />
        <Kachel
          jp="雑談"
          titel="Small Talk"
          text={`${PHRASEN.length} Phrasen`}
          badge={faellige(phraseIds, true).length}
          onClick={() => onNavigieren('smalltalk')}
        />
        <Kachel jp="文化" titel="Kultur" text={`${KULTUR.length} Häppchen`} onClick={() => onNavigieren('kultur')} />
      </div>

      <Panel className="mb-4">
        <div className="text-xs text-matt uppercase tracking-wide mb-3">Dein Weg</div>
        <div className="space-y-3">
          {ETAPPEN.map((e, n) => {
            const aktiv = e.id === etappeAktiv
            const erledigt = ETAPPEN.findIndex((x) => x.id === etappeAktiv) > n
            return (
              <div key={e.id} className="flex gap-3">
                <div className="flex flex-col items-center shrink-0">
                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center text-[11px] ${
                      erledigt
                        ? 'bg-ok/20 border-ok text-ok'
                        : aktiv
                        ? 'bg-akzent border-akzent text-white'
                        : 'bg-panel2 border-linie text-matt'
                    }`}
                  >
                    {erledigt ? '✓' : n + 1}
                  </div>
                  {n < ETAPPEN.length - 1 && <div className="w-px flex-1 bg-linie mt-1" />}
                </div>
                <div className={`pb-2 ${aktiv ? '' : 'opacity-60'}`}>
                  <div className="flex items-baseline gap-2">
                    <span className="font-semibold text-sm">{e.titel}</span>
                    <span className="text-[11px] text-matt">{e.dauer}</span>
                  </div>
                  <div className="text-xs text-matt mt-0.5 leading-snug">{e.text}</div>
                </div>
              </div>
            )
          })}
        </div>
      </Panel>

      <Panel
        className="cursor-pointer hover:border-akzent/50 transition"
        onClick={() => onNavigieren('kultur', haeppchen.id)}
      >
        <div className="text-xs text-matt uppercase tracking-wide mb-2">Kultur-Häppchen des Tages</div>
        <div className="font-semibold leading-snug mb-1">{haeppchen.titel}</div>
        <div className="text-sm text-matt leading-snug">{haeppchen.kern}</div>
        <div className="text-xs text-akzent mt-3">Weiterlesen →</div>
      </Panel>

      <div className="mt-6">
        {statistik.antworten === 0 ? (
          <Hinweis titel="Zum Start" ton="chinesisch">
            Fang mit dem Kana-Dōjō an und lass alles andere links liegen. Zwei Wochen konsequent Hiragana schlagen
            zwei Monate Herumprobieren – und danach kannst du die {KANJI.length} Kanji hier ohne Rōmaji-Krücke lesen.
          </Hinweis>
        ) : (
          <Hinweis titel="Noch vor dir" ton="chinesisch">
            {nochNie} Karten hast du noch nie gesehen. Lieber täglich fünf neue als einmal pro Woche fünfzig – der
            Wiederholungsplan rechnet mit kurzen, regelmäßigen Einheiten.
          </Hinweis>
        )}
      </div>
    </div>
  )
}

function Balken({ label, wert, max }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-xs mb-1">
        <span className="text-matt">{label}</span>
        <span>
          <span className="font-semibold">{wert}</span>
          <span className="text-matt"> / {max}</span>
        </span>
      </div>
      <Fortschritt wert={wert} max={max} />
    </div>
  )
}

function Kachel({ jp, titel, text, badge, onClick }) {
  return (
    <button
      onClick={onClick}
      className="verlauf-panel border border-linie rounded-3xl p-4 text-left hover:border-akzent/60 active:scale-[0.98] transition relative"
    >
      {badge > 0 && (
        <span className="absolute top-3 right-3 text-[10px] bg-akzent text-white rounded-full px-2 py-0.5">
          {badge}
        </span>
      )}
      <div className="jp text-3xl text-akzent mb-2">{jp}</div>
      <div className="font-semibold text-sm">{titel}</div>
      <div className="text-xs text-matt mt-0.5">{text}</div>
    </button>
  )
}
