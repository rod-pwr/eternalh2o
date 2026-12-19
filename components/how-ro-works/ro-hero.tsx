import { ArrowRight, Phone } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_HREF, QUOTE_HREF } from '@/lib/site'

export function RoHero() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 pt-16 pb-14 text-center md:px-6 md:pt-24 md:pb-20">
        <span className="rounded-full bg-background px-3 py-1 text-xs font-bold uppercase tracking-widest text-sky">
          The PuriPool™ Mobile RO Process
        </span>
        <h1 className="font-serif text-4xl font-bold leading-tight text-navy text-balance md:text-6xl">
          Clean Water In, Hard Water Out. Your Pool Never Empties.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Our self-contained mobile Reverse Osmosis trailer purifies your existing pool water to bottled-water quality
          in about 24 hours, saving <span className="font-semibold text-navy">85% of your water</span> with zero
          downtime and zero risk to your plaster.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <a
            href={QUOTE_HREF}
            className="inline-flex h-13 items-center gap-2 rounded-full bg-sky px-7 text-base font-bold text-primary-foreground shadow-lg shadow-sky/25 transition-colors hover:bg-navy"
          >
            Get Instant Quote
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href={PHONE_HREF}
            className="inline-flex h-13 items-center gap-2 rounded-full border-2 border-navy px-6 text-base font-bold text-navy transition-colors hover:bg-navy hover:text-primary-foreground"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  )
}
