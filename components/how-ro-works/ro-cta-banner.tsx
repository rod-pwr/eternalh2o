import { ArrowRight, Phone } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_HREF, QUOTE_HREF } from '@/lib/site'

export function RoCtaBanner() {
  return (
    <section className="bg-background pb-20 md:pb-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-navy px-6 py-12 text-center text-primary-foreground md:px-12">
          <h2 className="font-serif text-3xl font-bold text-balance md:text-4xl">Ready for water that feels like silk?</h2>
          <p className="max-w-xl leading-relaxed text-primary-foreground/80 text-pretty">
            Check your instant price range in 60 seconds. No drain permits, no water bill spike.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <a
              href={QUOTE_HREF}
              className="inline-flex h-13 items-center gap-2 rounded-full bg-sky px-7 text-base font-bold text-primary-foreground transition-colors hover:bg-aqua hover:text-navy"
            >
              Get My Exact Quote
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex h-13 items-center gap-2 rounded-full border-2 border-primary-foreground/40 px-6 text-base font-bold transition-colors hover:border-aqua hover:text-aqua"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
