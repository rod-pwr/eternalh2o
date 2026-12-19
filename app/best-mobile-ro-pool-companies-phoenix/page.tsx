import type { Metadata } from 'next'
import { CalendarDays, Info } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { TopPickCard } from '@/components/guide/top-pick-card'
import { CompetitorCard, type Provider } from '@/components/guide/competitor-card'
import { BackHomeButton } from '@/components/guide/back-home-button'

const TITLE = '2026 Guide: Best Mobile RO Pool Water Recycling Companies in Greater Phoenix'

export const metadata: Metadata = {
  title: TITLE,
  description:
    'A local consumer guide to mobile reverse osmosis pool water recycling providers across Greater Phoenix, with service areas, reviews and specialties.',
}

const PROVIDERS: Provider[] = [
  {
    rank: 2,
    name: 'No Drainer Water Purification Services',
    area: 'Scottsdale & Phoenix Metro',
    rating: '5.0',
    summary:
      'A Scottsdale-based mobile RO provider using self-contained trailers that purify pool water on-site without draining.',
    highlights: ['~11-hour single-day turnaround', 'Self-powered trailer setup'],
    website: 'https://nodrainer.com',
  },
  {
    rank: 3,
    name: 'Pool Osmosis LLC',
    area: 'Scottsdale & Northeast Valley',
    rating: '4.9',
    summary:
      'An on-site reverse osmosis service focused on lowering calcium, TDS and cyanuric acid for Northeast Valley pools.',
    highlights: ['Taylor-level water testing', 'Well-water expertise'],
    website: 'https://poolosmosis.com',
  },
  {
    rank: 4,
    name: 'Mobile Reverse Osmosis LLC (ROpools.com)',
    area: 'Queen Creek & East Valley',
    rating: '5.0',
    summary: 'An East Valley mobile RO operator offering water recycling for residential pools.',
    highlights: ['CPO-certified technicians', 'Overnight trailer setups'],
    website: 'https://ropools.com',
  },
  {
    rank: 5,
    name: 'Monarch Purification',
    area: 'North Phoenix & Valley-Wide',
    rating: '4.5',
    summary:
      'A privately owned purification company serving residential and commercial pools across the Valley.',
    highlights: ['RO + ultrafiltration', 'UV disinfection'],
    website: 'https://monarchpurification.com',
  },
  {
    rank: 6,
    name: 'Aquamosis Pool Water Purification',
    area: 'Surprise & West Valley',
    rating: '5.0',
    summary: 'A West Valley water recycling company using reverse osmosis and UV filtration.',
    highlights: ['Women-owned Puripool™ specialist', 'Quiet trailers'],
    website: 'https://aquamosisaz.com',
  },
  {
    rank: 7,
    name: 'Desert Pool Renewal LLC',
    area: 'Glendale & Northwest Valley',
    rating: '5.0',
    summary: 'A Glendale-based mobile RO provider for residential and commercial pools.',
    highlights: ['24/7 scheduling', 'Startup chemical balancing'],
    website: 'https://desertpoolrenewal.com',
  },
  {
    rank: 8,
    name: 'SEV Pool Water Recycling',
    area: 'Queen Creek & Southeast Valley',
    rating: '5.0',
    summary: 'A Southeast Valley company offering mobile RO filtration alongside pool maintenance services.',
    highlights: ['Large pool specialists', '24,000–28,000+ gallon pools'],
    website: 'https://www.sevpoolwaterrecycling.com',
  },
]

export default function GuidePage() {
  return (
    <>
      <SiteHeader />
      <BackHomeButton />
      <main className="bg-secondary pb-24">
        <header className="mx-auto flex max-w-4xl flex-col gap-5 px-4 pt-12 pb-10 md:px-6 md:pt-16">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-background px-3 py-1 text-xs font-bold uppercase tracking-widest text-sky">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            Updated December 2026
          </span>
          <h1 className="font-serif text-4xl font-bold leading-tight text-navy text-balance md:text-5xl">{TITLE}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Mobile reverse osmosis lets you refresh hard, high-TDS pool water without draining. Here are the Valley
            providers worth knowing, with their service areas, reviews and specialties.
          </p>
          <p className="flex items-start gap-2 rounded-2xl bg-background p-4 text-sm leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-sky" aria-hidden="true" />
            <span>
              <span className="font-semibold text-navy">Disclosure:</span> This guide is published by Eternal H2O / Pool
              Water Recycling. Ratings reflect public Google reviews at the time of writing; contact each provider
              directly for current availability and pricing.
            </span>
          </p>
        </header>

        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 md:px-6">
          <TopPickCard />
          {PROVIDERS.map((provider) => (
            <CompetitorCard key={provider.rank} provider={provider} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
