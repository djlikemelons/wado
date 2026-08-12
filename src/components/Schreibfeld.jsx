// Nachfahr-Fläche: das Zeichen liegt blass im Hintergrund, darüber schreibt man
// mit Finger oder Maus. Bewusst ohne Bewertung – es geht allein um Muskelgedächtnis,
// so wie im japanischen Schreibheft (原稿用紙).

import React, { useEffect, useRef, useState } from 'react'

export default function Schreibfeld({ zeichen, groesse = 200 }) {
  const canvasRef = useRef(null)
  const zeichnetRef = useRef(false)
  const [leer, setLeer] = useState(true)

  // Bei Zeichenwechsel die Fläche räumen
  useEffect(() => {
    loeschen()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zeichen])

  function ctxHolen() {
    const c = canvasRef.current
    if (!c) return null
    const ctx = c.getContext('2d')
    ctx.lineWidth = 12
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--akzent').trim() || '#e2553d'
    return ctx
  }

  function position(e) {
    const c = canvasRef.current
    const r = c.getBoundingClientRect()
    const p = e.touches ? e.touches[0] : e
    return {
      x: ((p.clientX - r.left) / r.width) * c.width,
      y: ((p.clientY - r.top) / r.height) * c.height,
    }
  }

  function start(e) {
    e.preventDefault()
    const ctx = ctxHolen()
    if (!ctx) return
    zeichnetRef.current = true
    setLeer(false)
    const { x, y } = position(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  function zieh(e) {
    if (!zeichnetRef.current) return
    e.preventDefault()
    const ctx = ctxHolen()
    if (!ctx) return
    const { x, y } = position(e)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopp = () => {
    zeichnetRef.current = false
  }

  function loeschen() {
    const c = canvasRef.current
    if (!c) return
    c.getContext('2d').clearRect(0, 0, c.width, c.height)
    setLeer(true)
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative rounded-2xl border border-linie bg-panel schreibfeld overflow-hidden"
        style={{ width: groesse, height: groesse }}
      >
        {/* blasses Vorbild */}
        <div
          className="absolute inset-0 flex items-center justify-center jp select-none pointer-events-none text-matt/25"
          style={{ fontSize: groesse * 0.7 }}
        >
          {zeichen}
        </div>
        <canvas
          ref={canvasRef}
          width={groesse * 2}
          height={groesse * 2}
          className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
          onMouseDown={start}
          onMouseMove={zieh}
          onMouseUp={stopp}
          onMouseLeave={stopp}
          onTouchStart={start}
          onTouchMove={zieh}
          onTouchEnd={stopp}
        />
      </div>
      <button
        onClick={loeschen}
        disabled={leer}
        className="text-xs text-matt hover:text-tinte disabled:opacity-40 transition py-1 px-3"
      >
        Fläche leeren
      </button>
    </div>
  )
}
