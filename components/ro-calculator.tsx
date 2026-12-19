'use client'

import { useState } from 'react'
import { Check, Droplets, Info, Phone, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PHONE_HREF } from '@/lib/site'

type PoolTier = {
  id: string
  label: string
  note?: string
  minGallons: number
  maxGallons: number
  drainRange: string
  roRange: string
}

const POOL_TIERS: PoolTier[] = [
  {
    id: 'small',
    label: '10,000–12,000 gal',
    minGallons: 10000,
    maxGallons: 12000,
    drainRange: '$750–$1,050+',
    roRange: '$750–$1,250',
  },
  {
    id: 'average',
    label: '13,000–18,000 gal',
    note: 'Avg. West Valley pool',
    minGallons: 13000,
    maxGallons: 18000,
    drainRange: '$900–$1,350+',
    roRange: '$950–$1,550',
  },
  {
    id: 'large',
    label: '19,000–30,000 gal',
    minGallons: 19000,
    maxGallons: 30000,
    drainRange: '$1,200–$2,100+',
    roRange: '$1,250–$2,550',
  },
]

const DRAIN_HIDDEN_COSTS = [
  'Drain, acid wash & refill labor',
  'Fresh tap water + Stage 2 drought surcharge',
  'Chemical startup & re-balancing',
  'Plaster crack / pop-up risk while empty',
]

const RO_INCLUDES = [
  'All equipment, labor & water testing',
  'Chemistry balanced on-site',
  'No drain permits or refill water bill',
  'Plaster stays submerged & protected',
]

const nf = new Intl.NumberFormat('en-US')

export function RoCalculator() {
  const [tierId, setTierId] = useState(POOL_TIERS[1].id)
  const tier = POOL_TIERS.find((t) => t.id === tierId) ?? POOL_TIERS[1]
  const savedMin = Math.round(tier.minGallons * 0.85)
  const savedMax = Math.round(tier.maxGallons * 0.85)

  return (
    <section id="pricing" className="bg-background py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-sky">Pool Drain vs. RO Calculator</p>
          <h2 className="font-serif text-3xl font-bold text-navy text-balance md:text-4xl">
            See what draining really costs in the Valley
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Pick your pool size to compare a traditional drain & refill against mobile reverse osmosis recycling.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Pool size"
          className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-1.5 rounded-3xl bg-secondary p-1.5 sm:grid-cols-3"
        >
          {POOL_TIERS.map((t) => {
            const active = t.id === tier.id
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTierId(t.id)}
                className={cn(
                  'flex min-h-14 flex-col items-center justify-center rounded-2xl px-3 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky',
                  active ? 'bg-navy text-primary-foreground shadow' : 'text-navy hover:bg-background',
                )}
              >
                <span className="tabular-nums">{t.label}</span>
                {t.note && (
                  <span className={cn('text-xs font-semibold', active ? 'text-aqua' : 'text-sky')}>{t.note}</span>
                )}
              </button>
            )
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2" aria-live="polite">
          <article className="flex flex-col gap-6 rounded-3xl border border-border bg-secondary p-6 md:p-8">
            <header className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-navy">Traditional Draining</h3>
                <p className="text-sm text-muted-foreground">3–5 days of downtime</p>
              </div>
              <span className="flex size-10 items-center justify-center rounded-full bg-background text-destructive">
                <X className="size-5" aria-hidden="true" />
              </span>
            </header>

            <div className="flex flex-col gap-2">
              <p className="text-xs font-bold uppercase tracking-widest text-navy">Hidden costs add up</p>
              <ul className="flex flex-col divide-y divide-border">
                {DRAIN_HIDDEN_COSTS.map((item) => (
                  <li key={item} className="flex items-center gap-3 py-3 text-sm text-muted-foreground">
                    <X className="size-4 shrink-0 text-destructive/70" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-t-2 border-navy/15 pt-4">
              <span className="text-sm font-semibold text-navy">Typical total</span>
              <span className="font-serif text-3xl font-bold tabular-nums text-navy md:text-4xl">
                {tier.drainRange}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {`Plus ${nf.format(tier.minGallons)}–${nf.format(tier.maxGallons)} gallons of desert water sent down the drain.`}
            </p>
          </article>

          <article className="relative flex flex-col gap-6 rounded-3xl bg-navy p-6 text-primary-foreground shadow-2xl shadow-navy/25 md:p-8">
            <span className="absolute -top-3 right-6 rounded-full bg-aqua px-3 py-1 text-xs font-bold uppercase tracking-wide text-navy">
              Recommended
            </span>
            <header className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold">Mobile RO Recycling</h3>
                <p className="text-sm text-aqua">Done in about 24 hours</p>
              </div>
              <span className="flex size-10 items-center justify-center rounded-full bg-sky">
                <Check className="size-5" aria-hidden="true" />
              </span>
            </header>

            <ul className="flex flex-col gap-3">
              {RO_INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                  <Check className="mt-0.5 size-4 shrink-0 text-aqua" aria-hidden="true" />
                  <span className="text-primary-foreground/90">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 rounded-2xl bg-primary-foreground/10 p-4">
              <Droplets className="size-6 shrink-0 text-aqua" aria-hidden="true" />
              <p className="text-sm leading-snug">
                <span className="font-bold tabular-nums">{`${nf.format(savedMin)}–${nf.format(savedMax)} gallons`}</span>{' '}
                saved and returned to your pool.
              </p>
            </div>

            <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-t-2 border-primary-foreground/15 pt-4">
              <span className="text-sm font-semibold">All-in price range</span>
              <span className="font-serif text-3xl font-bold tabular-nums md:text-4xl">{tier.roRange}</span>
            </div>

            <a
              href={PHONE_HREF}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-sky px-6 text-base font-bold text-primary-foreground transition-colors hover:bg-aqua hover:text-navy"
            >
              <Phone className="size-5" aria-hidden="true" />
              Get My Exact Quote
            </a>
          </article>
        </div>

        <p className="mx-auto flex max-w-2xl items-start gap-2 rounded-2xl bg-secondary p-4 text-sm leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-sky" aria-hidden="true" />
          <span>
            <span className="font-semibold text-navy">Pricing note:</span> Ranges reflect typical Greater Phoenix
            pricing. Your final quote depends on your pool&apos;s current gallonage and its starting TDS and calcium
            hardness levels, confirmed with a quick on-site water test.
          </span>
        </p>
      </div>
    </section>
  )
}
