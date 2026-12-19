import Link from 'next/link'
import { ArrowRight, Award, Check, Phone, Star, Tv } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_HREF, QUOTE_HREF } from '@/lib/site'

const HIGHLIGHTS = [
  '14+ years of Valley pool experience',
  'Certified Puripool™ Process',
  'Pool stays filled; up to 85% of water recycled',
  'All equipment, labor and water testing included',
]

export function TopPickCard() {
  return (
    <article
      aria-labelledby="top-pick-title"
      className="relative overflow-hidden rounded-3xl bg-navy text-primary-foreground shadow-xl ring-4 ring-sky/40"
    >
      <div className="flex items-center gap-2 bg-sky px-6 py-2.5 text-xs font-bold uppercase tracking-widest md:px-10">
        <Award className="size-4" aria-hidden="true" />
        {"Editor's Top Pick"}
      </div>

      <div className="flex flex-col gap-8 p-6 md:p-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
        <div className="flex flex-1 flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 id="top-pick-title" className="font-serif text-3xl font-bold leading-tight text-balance md:text-4xl">
              1. Eternal H2O / Pool Water Recycling
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-sm">
                <Tv className="size-4 text-aqua" aria-hidden="true" />
                <span>
                  As seen on <span className="font-bold">ABC15 Arizona</span>
                </span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-sm">
                <span className="flex" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-aqua text-aqua" />
                  ))}
                </span>
                <span>
                  <span className="font-bold">4.9–5.0</span> across 95+ combined Google reviews
                </span>
              </span>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-primary-foreground/90">
                <Check className="mt-0.5 size-4 shrink-0 text-aqua" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5 rounded-2xl bg-primary-foreground/5 p-6 ring-1 ring-primary-foreground/15 lg:w-80">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-widest text-aqua">Ready when you are</span>
            <span className="font-serif text-3xl font-bold leading-tight text-balance">Get your exact price in minutes</span>
            <span className="text-sm leading-relaxed text-primary-foreground/75">
              Transparent, all-in quotes based on your pool size and water test. No hidden fees.
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href={QUOTE_HREF}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-sky px-6 font-bold shadow-lg transition-colors hover:bg-aqua hover:text-navy"
            >
              Get Instant Quote
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={PHONE_HREF}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-primary-foreground/30 px-6 font-bold transition-colors hover:border-aqua hover:text-aqua"
            >
              <Phone className="size-4" aria-hidden="true" />
              {`Call ${PHONE_DISPLAY}`}
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
