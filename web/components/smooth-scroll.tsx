'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

/** Inertial scrolling for mouse and trackpad. Touch devices and reduced-motion users keep native scroll. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    const lenis = new Lenis({ lerp: 0.1, anchors: true })
    let raf = requestAnimationFrame(function frame(t) {
      lenis.raf(t)
      raf = requestAnimationFrame(frame)
    })
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])
  return null
}
