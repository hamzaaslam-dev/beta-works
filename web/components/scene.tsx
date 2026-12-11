'use client'

import dynamic from 'next/dynamic'

// three.js is only downloaded when a scene is actually on the page, and never on the server.
const Scene3D = dynamic(() => import('./scene-3d'), { ssr: false })

export type SceneVariant = 'stack' | 'knot' | 'room'

const labels: Record<SceneVariant, string> = {
  stack: 'Interactive 3D model: the layers of a website separating as you scroll',
  knot: 'Interactive 3D object that turns as you scroll and follows your pointer',
  room: 'Interactive 3D room. Drag sideways to look around.',
}

export function Scene({ variant, className = '' }: { variant: SceneVariant; className?: string }) {
  return (
    <div role="img" aria-label={labels[variant]} className={className}>
      <Scene3D variant={variant} />
    </div>
  )
}
