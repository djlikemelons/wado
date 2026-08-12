// 文化 – Kultur-Häppchen zum Durchblättern.

import React, { useState } from 'react'
import { BackBar, Panel, Hinweis } from '../components/UI'
import { KULTUR } from '../data/kultur'

export default function Kultur({ onZurueck, startId = null }) {
  const [offen, setOffen] = useState(startId)

  return (
    <div>
      <BackBar titel="文化 · Kultur" unterTitel={`${KULTUR.length} Häppchen`} onZurueck={onZurueck} />
      <div className="space-y-3">
        {KULTUR.map((k) => {
          const auf = offen === k.id
          return (
            <Panel key={k.id} className="cursor-pointer" onClick={() => setOffen(auf ? null : k.id)}>
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold leading-snug">{k.titel}</div>
                  <div className="text-xs text-matt mt-1 leading-snug">{k.kern}</div>
                </div>
                <span className="text-matt text-sm shrink-0">{auf ? '−' : '+'}</span>
              </div>
              {auf && (
                <div className="mt-4 space-y-3">
                  {k.text.split('\n\n').map((absatz, n) => (
                    <p key={n} className="text-sm leading-relaxed text-tinte/90">{absatz}</p>
                  ))}
                  {k.anime && k.anime !== '–' && (
                    <Hinweis titel="Im Anime" ton="anime">{k.anime}</Hinweis>
                  )}
                </div>
              )}
            </Panel>
          )
        })}
      </div>
    </div>
  )
}
