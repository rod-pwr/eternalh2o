import { Check, Clock, Droplets } from 'lucide-react'
import { cn } from '@/lib/utils'
import { QUOTE_HREF } from '@/lib/site'

type Tier = {
  name: string
  size: string
  price: string
  saved: string
  time: string
  popular?: boolean
}

const TIERS: Tier[] = [
  {
    name: 'Small / Play Pools',
    size: '10,000–12,000 gal',
    price: '$750–$1,250',
    saved: '8,500–10,200 gal',
    time: '~12–16 hrs on site',
  },
  {
    name: 'Standard Valley Pools',
    size: '13,000–18,000 gal',
    price: '$950–$1,550',
    saved: '11,050–15,300 gal',
    time: '~18–24 hrs on site',
    popular: true,
  },
  {
    name: 'Large / Custom Pools',
    size: '19,000–30,000+ gal',
    price: '$1,250–$2,550+',
    saved: '16,150–25,500+ gal',
    time: '~24–30 hrs on site',
  },
]

const INCLUDED = ['Equipment, labor & water testing', 'On-site chemistry balancing', 'No refill water bill']

export function PricingTiers() {
  return (
    <section aria-labelledby="tiers-heading" className="bg-background py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-sky">Priced by pool size</span>
          <h2 id="tiers-heading" className="font-serif text-3xl font-bold text-navy text-balance md:text-4xl">
            One all-in price. Nothing added later.
          </h2>
        </div>

        <ul className="grid gap-6 md:grid-cols-3 md:items-center">
          {TIERS.map((tier) => (
            <li
              key={tier.name}
              className={cn(
                'relative flex flex-col gap-6 rounded-3xl border p-7',
                tier.popular
                  ? 'border-navy bg-navy text-primary-foreground shadow-2xl shadow-navy/25 md:py-10'
                  : 'border-border bg-card text-card-foreground',
              )}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-aqua px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy">
                  Most Popular
                </span>
              )}
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold">{tier.name}</h3>
                <p className={cn('text-sm', tier.popular ? 'text-aqua' : 'text-muted-foreground')}>{tier.size}</p>
              </div>

              <p className="font-serif text-4xl font-bold">{tier.price}</p>

              <dl className={cn('flex flex-col gap-3 border-y py-5 text-sm', tier.popular ? 'border-primary-foreground/15' : 'border-border')}>
                <div className="flex items-center gap-3">
                  <Droplets className={cn('size-5 shrink-0', tier.popular ? 'text-aqua' : 'text-sky')} aria-hidden="true" />
                  <dt className="sr-only">Water saved</dt>
                  <dd>
                    Saves <span className="font-bold">{tier.saved}</span>
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className={cn('size-5 shrink-0', tier.popular ? 'text-aqua' : 'text-sky')} aria-hidden="true" />
                  <dt className="sr-only">Time on site</dt>
                  <dd>{tier.time}</dd>
                </div>
              </dl>

              <ul className="flex flex-col gap-2.5 text-sm">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className={cn('size-4 shrink-0', tier.popular ? 'text-aqua' : 'text-sky')} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={QUOTE_HREF}
                className={cn(
                  'mt-auto inline-flex h-12 items-center justify-center rounded-full text-sm font-bold transition-colors',
                  tier.popular
                    ? 'bg-sky text-primary-foreground hover:bg-aqua hover:text-navy'
                    : 'border-2 border-navy text-navy hover:bg-navy hover:text-primary-foreground',
                )}
              >
                Get My Exact Quote
              </a>
            </li>
          ))}
        </ul>

        <p className="text-center text-sm text-muted-foreground">
          Final price confirmed after a quick on-site water test. Water saved is based on ~85% recovery.
        </p>
      </div>
    </section>
  )
}
