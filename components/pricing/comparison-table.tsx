import { Check, X } from 'lucide-react'

const ROWS = [
  { label: 'Typical all-in cost (13k–18k gal)', drain: '$900–$1,350+', ro: '$950–$1,550' },
  { label: 'Water sent down the drain', drain: '100% of your pool', ro: 'About 15%' },
  { label: 'Stage 2 surcharges & refill water bill', drain: 'You pay them', ro: 'None' },
  { label: 'Time your pool is out of service', drain: '3–5 days', ro: 'Swim the same day' },
  { label: 'Plaster cracking or pop-up risk', drain: 'Real risk while empty', ro: 'Stays submerged' },
  { label: 'Chemical startup & re-balancing', drain: 'Extra cost', ro: 'Included' },
  { label: 'City drain rules & permits', drain: 'Your responsibility', ro: 'Not required' },
  { label: 'Finished water quality', drain: 'Hard Valley tap water', ro: 'Low TDS, bottled-water feel' },
]

export function ComparisonTable() {
  return (
    <section aria-labelledby="compare-heading" className="bg-secondary py-20 md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 md:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-sky">Cost & risk comparison</span>
          <h2 id="compare-heading" className="font-serif text-3xl font-bold text-navy text-balance md:text-4xl">
            Drain & Refill vs. Mobile RO
          </h2>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-border bg-card">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <caption className="sr-only">Cost and risk of traditional draining compared with mobile RO recycling</caption>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="p-5 font-semibold text-muted-foreground">
                  What you&apos;re comparing
                </th>
                <th scope="col" className="p-5 font-bold text-navy">
                  Drain & Refill
                </th>
                <th scope="col" className="bg-navy p-5 font-bold text-primary-foreground">
                  Mobile RO Recycling
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr key={row.label} className={i < ROWS.length - 1 ? 'border-b border-border' : undefined}>
                  <th scope="row" className="p-5 font-semibold text-navy">
                    {row.label}
                  </th>
                  <td className="p-5 text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <X className="size-4 shrink-0 text-destructive" aria-hidden="true" />
                      {row.drain}
                    </span>
                  </td>
                  <td className="bg-sky/5 p-5 font-semibold text-navy">
                    <span className="flex items-center gap-2">
                      <Check className="size-4 shrink-0 text-sky" aria-hidden="true" />
                      {row.ro}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
