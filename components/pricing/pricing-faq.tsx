import { ChevronDown, Phone } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/site'

const FAQS = [
  {
    q: 'Does my starting TDS or calcium level change the price?',
    a: 'It can. Most Valley pools fall within our standard ranges, but very high TDS (above roughly 3,000 ppm) or calcium hardness (above roughly 800 ppm) takes longer to bring down, which can move you toward the top of your tier. We test your water before starting and confirm the exact price, so there are no surprises.',
  },
  {
    q: 'Can you recycle a salt water pool?',
    a: 'Yes. Reverse osmosis removes salt along with calcium and other dissolved solids, so salt pools are recycled the same way. We bring the water to a clean, low-TDS baseline and you add salt back to your chlorinator’s recommended level afterward. Let us know it’s a salt pool when you book.',
  },
  {
    q: 'How do payment and scheduling work?',
    a: 'There’s no deposit to get on the calendar. You pay once the job is complete and your water has been tested and balanced. Most Valley appointments are available within one to two weeks, and the trailer runs quietly in your driveway or along the curb while you go about your day.',
  },
  {
    q: 'What’s included in the all-in price?',
    a: 'All equipment, labor, before-and-after water testing and on-site chemistry balancing. There’s no refill water bill, no drain permit and no Stage 2 drought surcharge because about 85% of your water goes right back into the pool.',
  },
]

export function PricingFaq() {
  return (
    <section aria-labelledby="faq-heading" className="bg-background py-20 md:py-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 md:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-sky">Pricing FAQ</span>
          <h2 id="faq-heading" className="font-serif text-3xl font-bold text-navy text-balance md:text-4xl">
            Questions before you book
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq) => (
            <details key={faq.q} className="group rounded-2xl border border-border bg-card open:bg-secondary">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-bold text-navy [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronDown
                  className="size-5 shrink-0 text-sky transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 rounded-3xl bg-navy p-8 text-center text-primary-foreground md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col gap-1">
            <p className="font-serif text-2xl font-bold">Still have a question?</p>
            <p className="text-sm text-primary-foreground/80">Talk to a local RO tech, not a call center.</p>
          </div>
          <a
            href={PHONE_HREF}
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-sky px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-aqua hover:text-navy"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  )
}
