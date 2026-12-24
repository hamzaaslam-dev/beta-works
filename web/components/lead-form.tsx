'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { services, site } from '@/lib/content'

const websiteOptions = ['No, starting fresh', 'Yes, but it needs a rebuild', 'Yes, and I want to add to it']
const budgetOptions = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
  'Not sure yet, please guide me',
]
const timeOptions = ['As soon as possible', 'Within 1–2 months', 'Within 3–6 months', 'Flexible']

// Web3Forms public access key (safe in the browser; it only allows sending to our inbox).
const WEB3FORMS_KEY = 'f1df3500-1809-4673-9587-a6eb1b15d6cd'

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
// 10–15 digits once spaces, dashes and brackets are stripped: covers 03xx… and +92… numbers.
const phoneOk = (v: string) => /^\+?\d{10,15}$/.test(v.replace(/[\s\-()]/g, ''))

/** mode "quote" asks the five project questions; "contact" is name, email, message. */
export function LeadForm({ mode }: { mode: 'quote' | 'contact' }) {
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const router = useRouter()
  const quote = mode === 'quote'

  // /quote?service=3d-virtual-tours preselects the service the visitor came from.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const match = services.find((s) => s.slug === params.get('service'))
    const select = form.current?.elements.namedItem('service')
    if (match && select instanceof HTMLSelectElement) select.value = match.name
    // /pricing passes the visitor's estimate along so it arrives with the request.
    const estimate = params.get('estimate')
    const message = form.current?.elements.namedItem('message')
    if (estimate && message instanceof HTMLTextAreaElement && !message.value) message.value = estimate
  }, [])

  // Warm the thank-you page so the jump after sending is instant.
  useEffect(() => {
    router.prefetch('/thanks')
  }, [router])

  function validate(needEmail: boolean) {
    const data = new FormData(form.current!)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const e: Record<string, string> = {}
    if (quote && !get('service')) e.service = 'Choose what you need, or pick "Not sure yet".'
    if (get('name').length < 2) e.name = 'Enter your name.'
    if (needEmail && !emailOk(get('email'))) e.email = 'Enter a valid email so we can reply.'
    if (needEmail && !phoneOk(get('phone'))) e.phone = 'Enter your phone or WhatsApp number, e.g. 0300 1234567.'
    if (!quote && get('message').length < 5) e.message = 'Write a short message.'
    setErrors(e)
    if (Object.keys(e).length) {
      const first = form.current!.elements.namedItem(Object.keys(e)[0])
      if (first instanceof HTMLElement) first.focus()
      return null
    }
    return get
  }

  // The visitor goes to /thanks at once; the request finishes in the background
  // (keepalive lets it complete even if the tab closes).
  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    if (sending || !validate(true)) return
    setSending(true)
    sessionStorage.removeItem('lead-failed')
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form.current!),
      keepalive: true,
    })
      .then((r) => r.json())
      .then((j) => {
        if (j.success !== true) throw new Error(j.message)
      })
      .catch(() => {
        // The thank-you page shows a WhatsApp fallback when this flag appears.
        sessionStorage.setItem('lead-failed', '1')
        window.dispatchEvent(new Event('lead-failed'))
      })
    router.push('/thanks')
  }

  function onWhatsApp() {
    const get = validate(false)
    if (!get) return
    const lines = [
      `Hi Beta Works, I'd like a quote.`,
      `Name: ${get('name')}`,
      get('phone') && `Phone: ${get('phone')}`,
      `Service: ${get('service')}`,
      `Existing website/app: ${get('existing_website')}`,
      `Budget: ${get('budget')}`,
      `Timeline: ${get('timeline')}`,
      get('message') && `Details: ${get('message')}`,
    ].filter(Boolean)
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
  }

  const err = (k: string) =>
    errors[k] && (
      <span id={`${k}-error`} className="mt-2 block text-[0.95rem] text-alert">
        {errors[k]}
      </span>
    )
  const aria = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined })
  const label = 'mb-2 block font-semibold text-chrome'

  return (
    <form
      ref={form}
      action="https://api.web3forms.com/submit"
      method="POST"
      noValidate
      onSubmit={onSubmit}
      className="grid gap-6"
    >
      <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
      <input type="hidden" name="subject" value={quote ? 'New quote request from the website' : 'New message from the website'} />
      <input type="hidden" name="from_name" value="Beta Works website" />
      <input type="hidden" name="redirect" value={`${site.url}/thanks`} />
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {quote && (
        <>
          <label>
            <span className={label}>What can we build for you?</span>
            <select name="service" defaultValue="" className="field" {...aria('service')}>
              <option value="" disabled>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s.slug}>{s.name}</option>
              ))}
              <option>More than one of these</option>
              <option>Not sure yet</option>
            </select>
            {err('service')}
          </label>

          <label>
            <span className={label}>Do you have a website or app today?</span>
            <select name="existing_website" className="field">
              {websiteOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>

          <div className="grid gap-6 sm:grid-cols-2">
            <label>
              <span className={label}>What budget range are you working with?</span>
              <select name="budget" defaultValue={budgetOptions[5]} className="field">
                {budgetOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <span className="mt-2 block text-[0.95rem] text-dim">Shown in US dollars. Quotes in PKR are available.</span>
            </label>
            <label>
              <span className={label}>When do you need it live?</span>
              <select name="timeline" defaultValue={timeOptions[3]} className="field">
                {timeOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
          </div>
        </>
      )}

      <label>
        <span className={label}>
          {quote ? 'Tell us about the project' : 'Your message'}
          {quote && <span className="font-normal text-dim"> (optional)</span>}
        </span>
        <textarea
          name="message"
          rows={5}
          placeholder={quote ? 'What it should do, sites you like, anything already in progress.' : 'How can we help?'}
          className="field resize-y"
          {...aria('message')}
        />
        {err('message')}
      </label>

      <div className="grid gap-6 sm:grid-cols-2">
        <label>
          <span className={label}>Your name</span>
          <input name="name" autoComplete="name" className="field" {...aria('name')} />
          {err('name')}
        </label>
        <label>
          <span className={label}>Email</span>
          <input name="email" type="email" inputMode="email" autoComplete="email" className="field" {...aria('email')} />
          {err('email')}
        </label>
      </div>

      <label>
        <span className={label}>Phone or WhatsApp number</span>
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0300 1234567" required className="field" {...aria('phone')} />
        {err('phone')}
      </label>


      <div className="grid gap-3 sm:flex">
        <button type="submit" disabled={sending} className="btn btn-volt disabled:opacity-70">
          {sending ? 'Sending…' : quote ? 'Send my quote request' : 'Send message'}
          <ArrowRight className="h-5 w-5" aria-hidden />
        </button>
        {quote && (
          <button type="button" onClick={onWhatsApp} className="btn btn-line">
            <MessageCircle className="h-5 w-5" aria-hidden />
            Send on WhatsApp instead
          </button>
        )}
      </div>
      <p className="text-[0.95rem] text-dim">
        We use these details only to reply to you. See our{' '}
        <a href="/privacy" className="underline hover:text-chrome">
          privacy policy
        </a>
        .
      </p>
    </form>
  )
}
