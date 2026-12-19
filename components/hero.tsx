import Image from 'next/image'
import { ArrowRight, Star, Tv } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/site'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="flex flex-col gap-6">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-background px-3 py-1 text-xs font-bold uppercase tracking-widest text-sky">
            Greater Phoenix Mobile RO
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-navy text-balance md:text-5xl lg:text-6xl">
            {"Don't Drain Your Arizona Pool. Recycle It in 24 Hours."}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Save 85% of your water, avoid Stage 2 drought surcharges, and swim in bottled-water quality without
            risking cracked plaster.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#pricing"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-sky px-8 text-base font-bold text-primary-foreground shadow-lg shadow-sky/25 transition-colors hover:bg-navy"
            >
              Get Instant Quote
              <ArrowRight className="size-5" aria-hidden="true" />
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex h-14 items-center justify-center rounded-full px-4 text-base font-bold text-navy underline-offset-4 hover:underline"
            >
              or call {PHONE_DISPLAY}
            </a>
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-md bg-navy text-primary-foreground">
                <Tv className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm leading-tight">
                <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  As Seen On
                </span>
                <span className="font-bold text-navy">ABC15 Arizona</span>
              </span>
            </div>
            <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <div className="flex" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-5 fill-sky text-sky" aria-hidden="true" />
                ))}
              </div>
              <span className="text-sm text-navy">
                <span className="font-bold">5.0 Stars</span>{' '}
                <span className="text-muted-foreground">(76+ Google Reviews)</span>
              </span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border-4 border-background shadow-2xl shadow-navy/15">
            <Image
              src="/images/hero-pool.png"
              alt="Crystal-clear backyard pool in Phoenix with a mobile reverse osmosis trailer filtering the water"
              width={1200}
              height={900}
              priority
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-background px-5 py-4 shadow-xl md:left-8">
            <span className="font-serif text-3xl font-bold text-sky">85%</span>
            <span className="text-sm font-semibold leading-snug text-navy">
              of your pool water
              <br />
              saved & reused
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
