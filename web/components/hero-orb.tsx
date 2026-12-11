'use client'

import dynamic from 'next/dynamic'

// three.js loads after the page is interactive, so the headline paints first.
export const HeroOrb = dynamic(() => import('./chrome-orb').then((m) => m.ChromeOrb), { ssr: false })
