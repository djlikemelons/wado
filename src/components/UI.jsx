// Wiederverwendbare UI-Bausteine. Tap-Flächen mindestens 48 px – die App
// wird hauptsächlich am Handy benutzt.

import React from 'react'

export function Knopf({ children, variante = 'primaer', className = '', ...p }) {
  const stile = {
    primaer: 'bg-akzent text-white glow hover:brightness-110',
    sekundaer: 'bg-panel2 border border-linie text-tinte hover:border-akzent/60',
    geist: 'text-matt hover:text-tinte',
    gefahr: 'bg-err/10 text-err border border-err/40 hover:bg-err/20',
  }
  return (
    <button
      className={`rounded-2xl px-5 py-3 font-semibold transition active:scale-95 min-h-[48px] ${stile[variante]} ${className}`}
      {...p}
    >
      {children}
    </button>
  )
}

export function Panel({ children, className = '', ...p }) {
  return (
    <div className={`verlauf-panel border border-linie rounded-3xl p-5 ${className}`} {...p}>
      {children}
    </div>
  )
}

export function Chip({ children, aktiv = false, className = '', ...p }) {
  return (
    <button
      className={`rounded-full px-4 py-2 text-sm font-medium border transition min-h-[40px] whitespace-nowrap ${
        aktiv ? 'bg-akzent/20 border-akzent text-tinte' : 'bg-panel border-linie text-matt hover:text-tinte'
      } ${className}`}
      {...p}
    >
      {children}
    </button>
  )
}

export function BackBar({ titel, unterTitel = null, onZurueck, rechts = null }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <button
        onClick={onZurueck}
        aria-label="Zurück"
        className="w-11 h-11 shrink-0 rounded-2xl bg-panel2 border border-linie flex items-center justify-center text-lg hover:border-akzent/60 transition"
      >
        ←
      </button>
      <div className="flex-1 min-w-0">
        <h1 className="text-xl font-bold truncate">{titel}</h1>
        {unterTitel && <p className="text-xs text-matt truncate">{unterTitel}</p>}
      </div>
      {rechts}
    </div>
  )
}

export function Fortschritt({ wert, max, className = '', farbe = 'bg-akzent' }) {
  const p = max > 0 ? Math.min(100, Math.round((wert / max) * 100)) : 0
  return (
    <div className={`h-2.5 rounded-full bg-panel2 border border-linie overflow-hidden ${className}`}>
      <div className={`h-full ${farbe} transition-all duration-500`} style={{ width: `${p}%` }} />
    </div>
  )
}

export function Statistik({ wert, label, farbe = '' }) {
  return (
    <div className="text-center">
      <div className={`text-2xl font-bold ${farbe}`}>{wert}</div>
      <div className="text-xs text-matt mt-0.5">{label}</div>
    </div>
  )
}

// Lautsprecher-Knopf für die Sprachausgabe
export function HoerKnopf({ onClick, klein = false }) {
  return (
    <button
      onClick={onClick}
      aria-label="Vorlesen"
      className={`${
        klein ? 'w-9 h-9 text-sm' : 'w-12 h-12 text-lg'
      } shrink-0 rounded-2xl bg-panel2 border border-linie flex items-center justify-center hover:border-akzent/60 active:scale-95 transition`}
    >
      🔊
    </button>
  )
}

// Bewertungsleiste im Anki-Stil
export function BewertungsLeiste({ onBewerten, vorschau }) {
  const knoepfe = [
    { w: 'nochmal', text: 'Nochmal', farbe: 'bg-err/15 border-err/50 text-err' },
    { w: 'schwer', text: 'Schwer', farbe: 'bg-panel2 border-linie text-matt' },
    { w: 'gut', text: 'Gut', farbe: 'bg-ok/15 border-ok/50 text-ok' },
    { w: 'leicht', text: 'Leicht', farbe: 'bg-akzent/15 border-akzent/50 text-akzent' },
  ]
  return (
    <div className="grid grid-cols-4 gap-2">
      {knoepfe.map((k) => (
        <button
          key={k.w}
          onClick={() => onBewerten(k.w)}
          className={`rounded-2xl border py-3 px-1 transition active:scale-95 min-h-[60px] ${k.farbe}`}
        >
          <div className="text-sm font-semibold">{k.text}</div>
          {vorschau && <div className="text-[10px] opacity-70 mt-0.5">{vorschau[k.w]}</div>}
        </button>
      ))}
    </div>
  )
}

// Hinweiskasten mit Farbakzent links
export function Hinweis({ titel, children, ton = 'neutral', className = '' }) {
  const toene = {
    neutral: 'border-linie',
    warnung: 'border-err/60',
    chinesisch: 'border-ai',
    anime: 'border-gold/70',
  }
  return (
    <div className={`border-l-2 pl-3 py-1 ${toene[ton]} ${className}`}>
      {titel && <div className="text-xs font-semibold text-matt uppercase tracking-wide mb-1">{titel}</div>}
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  )
}
