// Router light: ein Zustand, fünf Screens. Kein react-router nötig.

import React, { useState } from 'react'
import Home from './screens/Home'
import KanaDojo from './screens/KanaDojo'
import KanjiBruecke from './screens/KanjiBruecke'
import SmallTalk from './screens/SmallTalk'
import Kultur from './screens/Kultur'
import Einstellungen from './screens/Einstellungen'

export default function App() {
  const [screen, setScreen] = useState('home')
  const [param, setParam] = useState(null)

  const navigieren = (ziel, p = null) => {
    setParam(p)
    setScreen(ziel)
    window.scrollTo({ top: 0 })
  }
  const heim = () => navigieren('home')

  return (
    <div className="hintergrund-glow min-h-[100dvh]">
      <div className="max-w-2xl mx-auto px-4 pb-16">
        {screen === 'home' && <Home onNavigieren={navigieren} />}
        {screen === 'kana' && <KanaDojo onZurueck={heim} />}
        {screen === 'kanji' && <KanjiBruecke onZurueck={heim} />}
        {screen === 'smalltalk' && <SmallTalk onZurueck={heim} />}
        {screen === 'kultur' && <Kultur onZurueck={heim} startId={param} />}
        {screen === 'einstellungen' && <Einstellungen onZurueck={heim} />}
      </div>
    </div>
  )
}
