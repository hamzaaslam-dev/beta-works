'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const worlds = [
  { name: 'Moon', g: 1.62 },
  { name: 'Earth', g: 9.81 },
  { name: 'Jupiter', g: 24.79 },
]
const START_ANGLE = 0.6 // radians, about 34°

/** A real pendulum simulation: the learner changes length and gravity and watches the period change. */
export function Pendulum() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [length, setLength] = useState(1.5)
  const [world, setWorld] = useState(1)
  const [running, setRunning] = useState(true)
  const g = worlds[world].g
  const period = 2 * Math.PI * Math.sqrt(length / g)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setRunning(false)
  }, [])

  useEffect(() => {
    const c = canvas.current!
    const ctx = c.getContext('2d')!
    const css = getComputedStyle(c)
    const volt = css.getPropertyValue('--color-volt')
    const steel = css.getPropertyValue('--color-steel')
    const line = css.getPropertyValue('--color-line')
    let angle = START_ANGLE
    let velocity = 0
    let raf = 0
    let last = performance.now()

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      const w = c.clientWidth
      const h = c.clientHeight
      if (c.width !== w * dpr) {
        c.width = w * dpr
        c.height = h * dpr
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const px = w / 2
      const py = 28
      const rod = (length / 3) * (h - 80) // 3 m fills the frame
      const bx = px + Math.sin(angle) * rod
      const by = py + Math.cos(angle) * rod

      ctx.strokeStyle = line
      ctx.lineWidth = 1
      ctx.setLineDash([4, 6])
      ctx.beginPath()
      ctx.arc(px, py, rod, Math.PI / 2 - START_ANGLE, Math.PI / 2 + START_ANGLE)
      ctx.moveTo(px, py)
      ctx.lineTo(px, py + rod + 20)
      ctx.stroke()
      ctx.setLineDash([])

      ctx.strokeStyle = steel
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(px - 40, py)
      ctx.lineTo(px + 40, py)
      ctx.moveTo(px, py)
      ctx.lineTo(bx, by)
      ctx.stroke()

      ctx.fillStyle = volt
      ctx.beginPath()
      ctx.arc(bx, by, 16, 0, Math.PI * 2)
      ctx.fill()
    }

    const tick = (now: number) => {
      // Fixed small steps keep the motion accurate even if a frame is slow.
      let dt = Math.min((now - last) / 1000, 0.05)
      last = now
      while (dt > 0) {
        const step = Math.min(dt, 0.004)
        velocity += (-g / length) * Math.sin(angle) * step
        angle += velocity * step
        dt -= step
      }
      draw()
      raf = requestAnimationFrame(tick)
    }

    draw()
    if (running) raf = requestAnimationFrame(tick)
    const ro = new ResizeObserver(draw)
    ro.observe(c)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [length, g, running])

  return (
    <div className="grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <canvas ref={canvas} role="img" aria-label="A swinging pendulum" className="h-72 w-full md:h-full md:min-h-96" />
      <div className="flex flex-col gap-6 border-t border-line p-5 md:border-t-0 md:border-l md:p-8">
        <label className="block">
          <span className="flex justify-between font-semibold text-chrome">
            String length <span className="tabular-nums">{length.toFixed(1)} m</span>
          </span>
          <input
            type="range"
            min={0.5}
            max={3}
            step={0.1}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="mt-3 h-11 w-full accent-volt"
          />
        </label>
        <fieldset>
          <legend className="font-semibold text-chrome">Gravity</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {worlds.map((w, i) => (
              <button
                key={w.name}
                type="button"
                aria-pressed={world === i}
                onClick={() => setWorld(i)}
                className="min-h-12 rounded-[4px] border border-line text-[0.95rem] font-semibold text-chrome aria-pressed:border-volt aria-pressed:bg-volt aria-pressed:text-volt-ink"
              >
                {w.name}
              </button>
            ))}
          </div>
        </fieldset>
        <p aria-live="polite" className="text-steel">
          One full swing takes about <strong className="text-2xl text-chrome tabular-nums">{period.toFixed(2)} s</strong>
          <span className="mt-1 block text-[0.95rem] text-dim">Longer string, slower swing. Stronger gravity, faster swing.</span>
        </p>
        <button type="button" onClick={() => setRunning((r) => !r)} className="btn btn-line mt-auto">
          {running ? <Pause className="h-5 w-5" aria-hidden /> : <Play className="h-5 w-5" aria-hidden />}
          {running ? 'Pause' : 'Play'}
        </button>
      </div>
    </div>
  )
}
