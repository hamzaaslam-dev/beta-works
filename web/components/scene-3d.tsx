'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import type { SceneVariant } from './scene'

const STEEL = 0x9aa7b8
const VOLT = 0x2ea3f2
const DARK = 0x1a2434

const metal = (color = STEEL) => new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.38 })
const lines = (color = VOLT, opacity = 1) =>
  new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity })

function edged(geo: THREE.BufferGeometry, mat: THREE.Material, lineMat = lines()) {
  const mesh = new THREE.Mesh(geo, mat)
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), lineMat))
  return mesh
}

type Built = {
  /** Called every frame. t = seconds, scroll = 0..1 through the viewport, px/py = pointer -1..1. */
  frame: (t: number, scroll: number, px: number, py: number) => void
}

function buildStack(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Built {
  camera.position.set(0, 0, 11)
  const group = new THREE.Group()
  group.rotation.set(0.55, -0.7, 0)
  scene.add(group)

  const plate = new THREE.BoxGeometry(4, 0.14, 2.6)
  const plates = [DARK, STEEL, VOLT, STEEL, DARK].map((c) => {
    const p = edged(plate, metal(c), lines(c === VOLT ? 0xffffff : VOLT, c === VOLT ? 0.9 : 0.7))
    group.add(p)
    return p
  })

  // Bottom plate carries a drafting grid; top plate carries blocks like a page layout.
  const grid = new THREE.GridHelper(2.4, 8, VOLT, VOLT)
  grid.scale.x = 4 / 2.6
  grid.position.y = 0.08
  plates[0].add(grid)
  const blocks: [number, number, number, number][] = [
    [-0.9, -0.55, 1.8, 0.9],
    [1.15, -0.55, 1.1, 0.9],
    [-1.2, 0.6, 1.2, 0.7],
    [0.55, 0.6, 2.3, 0.7],
  ]
  for (const [x, z, w, d] of blocks) {
    const b = edged(new THREE.BoxGeometry(w, 0.1, d), metal(0xc7d2e0))
    b.position.set(x, 0.12, z)
    plates[4].add(b)
  }

  return {
    frame(t, scroll, px, py) {
      const gap = 0.42 + Math.sin(Math.min(Math.max(scroll, 0), 1) * Math.PI) * 0.75
      plates.forEach((p, i) => (p.position.y = (i - 2) * gap))
      group.rotation.y = -0.7 + Math.sin(t * 0.25) * 0.12 + px * 0.25
      group.rotation.x = 0.55 + py * 0.12
    },
  }
}

function buildKnot(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Built {
  camera.position.set(0, 0, 10)
  const geo = new THREE.TorusKnotGeometry(1.45, 0.46, 160, 20, 2, 3)
  const solid = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: STEEL, metalness: 0.7, roughness: 0.28, flatShading: true }))
  const wire = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.45, 0.5, 64, 8, 2, 3),
    new THREE.MeshBasicMaterial({ color: VOLT, wireframe: true, transparent: true, opacity: 0.55 })
  )
  const group = new THREE.Group().add(solid, wire)
  scene.add(group)
  const glow = new THREE.PointLight(VOLT, 30, 12)
  glow.position.set(-3, -1, 3)
  scene.add(glow)

  return {
    frame(t, scroll, px, py) {
      group.rotation.y = t * 0.18 + scroll * Math.PI * 1.5 + px * 0.5
      group.rotation.x = 0.3 + py * 0.35 + scroll * 0.8
      // The blueprint wireframe peels away from the finished surface as you scroll.
      wire.scale.setScalar(1 + Math.sin(Math.min(Math.max(scroll, 0), 1) * Math.PI) * 0.16)
    },
  }
}

const viewpoints = [
  { label: 'Living area', pos: [-2.4, 0, 1.4], yaw: -0.9 },
  { label: 'Window side', pos: [2.6, 0, -1.2], yaw: 2.3 },
] as const

function buildRoom(scene: THREE.Scene, camera: THREE.PerspectiveCamera, look: { yaw: number; pitch: number; spot: number }): Built {
  camera.fov = 72
  camera.updateProjectionMatrix()
  camera.position.fromArray(viewpoints[0].pos)

  const wall = new THREE.MeshStandardMaterial({ color: 0x243145, roughness: 0.9, side: THREE.BackSide })
  scene.add(edged(new THREE.BoxGeometry(12, 4, 9), wall, lines(VOLT, 0.9)))
  const floor = new THREE.GridHelper(12, 12, VOLT, 0x33455f)
  floor.scale.z = 0.75
  floor.position.y = -1.99
  scene.add(floor)

  const box = (w: number, h: number, d: number, x: number, z: number, color = 0x5d6b80) => {
    const m = edged(new THREE.BoxGeometry(w, h, d), metal(color), lines(0xc7d2e0, 0.6))
    m.position.set(x, -2 + h / 2, z)
    scene.add(m)
    return m
  }
  box(3.2, 0.8, 1.2, -3.6, -3.6) // sofa
  box(3.2, 0.7, 0.3, -3.6, -4.15) // sofa back (raised below)
    .position.setY(-0.95)
  box(1.6, 0.45, 0.9, -3.6, -1.9, 0x7d8ba0) // coffee table
  box(2.6, 1.0, 1.0, 3.6, 3.2) // counter
  box(0.5, 2.4, 0.5, 5.4, -3.9, 0x7d8ba0) // floor lamp column
  box(1.2, 1.5, 0.5, -5.5, 2.5) // sideboard

  // Glowing windows on the far wall and a door frame on the side.
  const pane = new THREE.MeshBasicMaterial({ color: VOLT, transparent: true, opacity: 0.85 })
  for (const x of [-1.2, 1.4, 4]) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(2, 2.2), pane)
    w.position.set(x, 0.2, -4.48)
    scene.add(w)
  }
  const door = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1.4, 3)), lines(0xffffff))
  door.position.set(-5.98, -0.5, -1)
  door.rotation.y = Math.PI / 2
  scene.add(door)

  const lamp = new THREE.PointLight(0xbfe1ff, 60, 20)
  lamp.position.set(0, 1.4, -1)
  scene.add(lamp)

  const target = new THREE.Vector3()
  return {
    frame() {
      target.fromArray(viewpoints[look.spot].pos)
      camera.position.lerp(target, 0.06)
      camera.rotation.set(look.pitch, look.yaw, 0, 'YXZ')
    },
  }
}

export default function Scene3D({ variant }: { variant: SceneVariant }) {
  const holder = useRef<HTMLDivElement>(null)
  const look = useRef({ yaw: viewpoints[0].yaw as number, pitch: 0, spot: 0, touched: false })
  const [spot, setSpot] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = holder.current!
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      setFailed(true) // No WebGL: the frame keeps its blueprint background.
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    scene.add(new THREE.HemisphereLight(0xd6e8ff, 0x0b1220, 1.6))
    const sun = new THREE.DirectionalLight(0xffffff, 2.6)
    sun.position.set(4, 6, 5)
    scene.add(sun)

    const built =
      variant === 'stack' ? buildStack(scene, camera) : variant === 'knot' ? buildKnot(scene, camera) : buildRoom(scene, camera, look.current)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let px = 0
    let py = 0
    let visible = false
    let raf = 0
    const start = performance.now()

    const render = () => {
      const r = el.getBoundingClientRect()
      const scroll = 1 - (r.top + r.height) / (window.innerHeight + r.height)
      const t = reduced ? 0 : (performance.now() - start) / 1000
      if (variant === 'room' && !reduced && !look.current.touched) look.current.yaw += 0.0015
      built.frame(t, scroll, px, py)
      renderer.render(scene, camera)
    }
    const loop = () => {
      render()
      raf = requestAnimationFrame(loop)
    }
    const play = () => {
      cancelAnimationFrame(raf)
      // With reduced motion, draw only in response to the visitor (scroll, drag, resize).
      if (visible && !reduced) loop()
      else render()
    }

    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = el
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      // Pull the camera back on narrow screens so the model is never cropped.
      if (variant !== 'room') camera.zoom = Math.min(1, (w / h) * 0.85)
      camera.updateProjectionMatrix()
      render()
    })
    resize.observe(el)

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      play()
    })
    io.observe(el)

    let drag: { x: number; y: number } | null = null
    const down = (e: PointerEvent) => {
      if (variant === 'room') {
        drag = { x: e.clientX, y: e.clientY }
        look.current.touched = true
      }
    }
    const move = (e: PointerEvent) => {
      if (drag) {
        look.current.yaw += (e.clientX - drag.x) * 0.006
        look.current.pitch = Math.max(-0.6, Math.min(0.6, look.current.pitch + (e.clientY - drag.y) * 0.004))
        drag = { x: e.clientX, y: e.clientY }
      } else {
        const r = el.getBoundingClientRect()
        px = ((e.clientX - r.left) / r.width) * 2 - 1
        py = ((e.clientY - r.top) / r.height) * 2 - 1
      }
      if (reduced) render()
    }
    const up = () => (drag = null)
    const onScroll = () => reduced && visible && render()
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      resize.disconnect()
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      window.removeEventListener('scroll', onScroll)
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        m.geometry?.dispose()
        ;([] as THREE.Material[]).concat(m.material ?? []).forEach((x) => x.dispose())
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [variant])

  return (
    <div className="relative h-full w-full">
      <div
        ref={holder}
        // pan-y keeps vertical page scrolling working on phones while sideways drags turn the room.
        className={`h-full w-full [&>canvas]:block [&>canvas]:h-full [&>canvas]:w-full ${variant === 'room' ? 'cursor-grab touch-pan-y active:cursor-grabbing' : ''}`}
      />
      {failed && <p className="absolute inset-0 grid place-items-center p-6 text-center text-dim">3D preview is not available on this device.</p>}
      {variant === 'room' && !failed && (
        <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-2">
          {viewpoints.map((v, i) => (
            <button
              key={v.label}
              type="button"
              aria-pressed={spot === i}
              onClick={() => {
                look.current.spot = i
                look.current.yaw = v.yaw
                look.current.pitch = 0
                look.current.touched = true
                setSpot(i)
              }}
              className="min-h-11 rounded-[4px] border border-line bg-ink px-4 text-sm font-semibold text-chrome aria-pressed:border-volt aria-pressed:bg-volt aria-pressed:text-volt-ink"
            >
              {v.label}
            </button>
          ))}
          <span className="ml-auto bg-ink px-2 py-1 text-sm text-steel">Drag to look around</span>
        </div>
      )}
    </div>
  )
}
