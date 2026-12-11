'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/content'

/** Shows a WhatsApp fallback on /thanks if the background form send failed. */
export function SendStatus() {
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const check = () => setFailed(sessionStorage.getItem('lead-failed') === '1')
    check()
    window.addEventListener('lead-failed', check)
    return () => window.removeEventListener('lead-failed', check)
  }, [])
  if (!failed) return null
  return (
    <p role="alert" className="mt-8 max-w-[60ch] rounded-xl border border-alert/50 px-4 py-3 text-alert">
      Sorry, your message didn&rsquo;t reach us. Please send it on{' '}
      <a href={`https://wa.me/${site.whatsapp}`} className="font-semibold underline">
        WhatsApp
      </a>{' '}
      or email{' '}
      <a href={`mailto:${site.email}`} className="font-semibold underline">
        {site.email}
      </a>
      .
    </p>
  )
}
