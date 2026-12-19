import { ChevronDown } from 'lucide-react'

export const RO_FAQS = [
  {
    q: 'Can my family swim while the mobile RO trailer is running?',
    a: 'Yes. The system is a closed loop, so your pool stays full and its water is constantly being cleaned and returned. Most families keep swimming while we work; we only ask that swimmers stay clear of the suction and return hoses.',
  },
  {
    q: 'How often does an Arizona pool need Reverse Osmosis recycling?',
    a: 'Most Valley pools benefit from RO recycling every 2 to 3 years. Phoenix tap water is hard, and our heat and evaporation concentrate calcium, TDS and stabilizer quickly. When calcium passes about 400–600 ppm or TDS climbs above about 2,000 ppm, it’s time.',
  },
  {
    q: 'Will RO remove existing white calcium buildup on my pool tile?',
    a: 'RO lowers the calcium in your water so new scale stops forming and soft, recent deposits can slowly dissolve. Heavy, hardened scale already bonded to tile usually needs a separate bead-blasting or tile cleaning service, which pairs well with an RO treatment.',
  },
  {
    q: 'Do I need to be home while you recycle my pool water?',
    a: 'No. We need access to your pool, a standard outdoor outlet or power source and your sewer cleanout. Many homeowners let us in at the start and are away for the rest of the day; we text you before testing, balancing and packing up.',
  },
]

export function RoFaq() {
  return (
    <section aria-labelledby="ro-faq-heading" className="bg-background py-20 md:py-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 md:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-sky">RO FAQ</span>
          <h2 id="ro-faq-heading" className="font-serif text-3xl font-bold text-navy text-balance md:text-4xl">
            Common questions about mobile RO
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {RO_FAQS.map((faq) => (
            <details key={faq.q} className="group rounded-2xl border border-border bg-card open:bg-secondary">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-bold text-navy [&::-webkit-details-marker]:hidden">
                <h3>{faq.q}</h3>
                <ChevronDown
                  className="size-5 shrink-0 text-sky transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
