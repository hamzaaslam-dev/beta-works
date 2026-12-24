'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import { inPkr, pricing, usd } from '@/lib/content'

type Site = 'none' | 'standard' | '3d'
type Crm = 'none' | 'sub' | 'once'

const MAX_FLOORS = 50

function Option({
  name,
  checked,
  onChange,
  title,
  note,
  price,
}: {
  name: string
  checked: boolean
  onChange: () => void
  title: string
  note?: string
  price?: string
}) {
  return (
    <label className="flex min-h-16 cursor-pointer items-center gap-4 rounded-xl border border-line bg-plate px-4 py-3 transition-colors has-[:checked]:border-volt has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-volt-hi">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="h-5 w-5 shrink-0 accent-volt" />
      <span className="flex-1">
        <span className="block font-semibold text-chrome">{title}</span>
        {note && <span className="block text-[0.95rem] text-dim">{note}</span>}
      </span>
      {price && <span className="text-right font-semibold whitespace-nowrap text-chrome">{price}</span>}
    </label>
  )
}

export function Estimator() {
  const [site, setSite] = useState<Site>('standard')
  const [floors, setFloors] = useState(0)
  const [crm, setCrm] = useState<Crm>('none')

  const lines: [label: string, amount: number][] = []
  if (site === 'standard') lines.push(['Website, up to 5 pages', pricing.website])
  if (site === '3d') lines.push(['3D animated website', pricing.website3d])
  if (floors > 0) lines.push([`3D virtual tour, ${floors} floor${floors > 1 ? 's' : ''}`, floors * pricing.tourPerFloor])
  if (crm === 'once') lines.push(['CRM, one-time payment', pricing.crmOneTime])
  const total = lines.reduce((sum, [, amount]) => sum + amount, 0)
  const subscription = crm === 'sub'
  const empty = lines.length === 0 && !subscription

  // The quote form opens with the right service picked and the estimate already in the message box.
  const service =
    site === 'standard' ? 'web-development' : site === '3d' ? '3d-animated-websites' : floors > 0 ? '3d-virtual-tours' : crm !== 'none' ? 'crm-development' : ''
  const summary = [
    'Estimate from the pricing page:',
    ...lines.map(([label, amount]) => `- ${label}: ${usd(amount)}`),
    ...(lines.length ? [`Total: ${usd(total)} (about ${inPkr(total)})`] : []),
    ...(subscription ? [`- CRM subscription: ${usd(pricing.crmSubscription)} every 6 months`] : []),
  ].join('\n')
  const quoteHref = empty ? '/quote' : `/quote?${new URLSearchParams({ service, estimate: summary })}`

  const step = 'grid h-11 w-11 place-items-center rounded-full border border-line text-chrome transition-colors hover:border-chrome disabled:opacity-40 disabled:hover:border-line'
  const legend = 'display h3 mb-4'

  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="space-y-12">
        <fieldset>
          <legend className={legend}>Website</legend>
          <div className="space-y-3">
            <Option
              name="site"
              checked={site === 'standard'}
              onChange={() => setSite('standard')}
              title="Website, up to 5 pages"
              note="Designed, built and launched"
              price={usd(pricing.website)}
            />
            <Option
              name="site"
              checked={site === '3d'}
              onChange={() => setSite('3d')}
              title="3D animated website"
              note="Scroll-driven 3D scenes in the browser"
              price={usd(pricing.website3d)}
            />
            <Option name="site" checked={site === 'none'} onChange={() => setSite('none')} title="No website needed" />
          </div>
        </fieldset>

        <fieldset>
          <legend className={legend}>3D virtual tour</legend>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-plate px-4 py-3">
            <span>
              <span id="floors-label" className="block font-semibold text-chrome">
                Floors to tour
              </span>
              <span className="block text-[0.95rem] text-dim">{usd(pricing.tourPerFloor)} per floor</span>
            </span>
            <span className="flex items-center gap-3">
              <button type="button" className={step} aria-label="Remove a floor" disabled={floors === 0} onClick={() => setFloors((n) => Math.max(0, n - 1))}>
                <Minus className="h-5 w-5" aria-hidden />
              </button>
              <output aria-labelledby="floors-label" className="display w-10 text-center text-2xl text-chrome">
                {floors}
              </output>
              <button
                type="button"
                className={step}
                aria-label="Add a floor"
                disabled={floors === MAX_FLOORS}
                onClick={() => setFloors((n) => Math.min(MAX_FLOORS, n + 1))}
              >
                <Plus className="h-5 w-5" aria-hidden />
              </button>
            </span>
          </div>
        </fieldset>

        <fieldset>
          <legend className={legend}>CRM</legend>
          <div className="space-y-3">
            <Option name="crm" checked={crm === 'none'} onChange={() => setCrm('none')} title="No CRM needed" />
            <Option
              name="crm"
              checked={crm === 'sub'}
              onChange={() => setCrm('sub')}
              title="CRM subscription"
              note="Billed every 6 months"
              price={`${usd(pricing.crmSubscription)} / 6 months`}
            />
            <Option
              name="crm"
              checked={crm === 'once'}
              onChange={() => setCrm('once')}
              title="CRM, one-time payment"
              note="Pay once, no subscription"
              price={usd(pricing.crmOneTime)}
            />
          </div>
        </fieldset>
      </div>

      <aside className="h-fit rounded-2xl border border-line bg-plate p-6 md:p-8 lg:sticky lg:top-28" aria-labelledby="estimate-title">
        <h2 id="estimate-title" className="label">
          Your estimate
        </h2>
        <div aria-live="polite">
          {empty ? (
            <p className="mt-4 text-lg text-steel">Pick a service to see a price.</p>
          ) : (
            <>
              {lines.length > 0 && (
                <>
                  <p className="display mt-3 text-[clamp(2.5rem,6vw,3.5rem)] leading-none text-chrome">{usd(total)}</p>
                  <p className="mt-2 text-lg text-steel">about {inPkr(total)}</p>
                </>
              )}
              <ul className="mt-6">
                {lines.map(([label, amount]) => (
                  <li key={label} className="rule flex justify-between gap-4 py-3">
                    <span>{label}</span>
                    <span className="whitespace-nowrap text-chrome">{usd(amount)}</span>
                  </li>
                ))}
                {subscription && (
                  <li className="rule flex justify-between gap-4 py-3">
                    <span>CRM subscription{lines.length > 0 && ', billed separately'}</span>
                    <span className="text-right whitespace-nowrap text-chrome">
                      {usd(pricing.crmSubscription)} / 6 months
                      <span className="block text-[0.95rem] text-dim">about {inPkr(pricing.crmSubscription)}</span>
                    </span>
                  </li>
                )}
              </ul>
            </>
          )}
        </div>
        <Link href={quoteHref} className="btn btn-volt mt-6 w-full">
          Get this as a written quote
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
        <p className="mt-4 text-[0.95rem] text-dim">
          An estimate, not an invoice. Rupee amounts use Rs {pricing.usdToPkr} per US dollar and will move with the exchange rate.
        </p>
      </aside>
    </div>
  )
}
