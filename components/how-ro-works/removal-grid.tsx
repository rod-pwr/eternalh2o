import { Bug, Cloud, FlaskConical, Gem, Leaf, Wrench } from 'lucide-react'

const ITEMS = [
  { icon: Gem, title: 'Calcium Hardness', body: 'Stops white waterline scale and protects salt cells.' },
  { icon: Cloud, title: 'Total Dissolved Solids (TDS)', body: 'Eliminates dull, cloudy, “tired” water.' },
  { icon: FlaskConical, title: 'Cyanuric Acid (CYA)', body: 'Fixes chlorine lock without draining.' },
  { icon: Leaf, title: 'Phosphates & Nitrates', body: 'Starves algae before it starts.' },
  { icon: Wrench, title: 'Salts & Metals', body: 'Extends heater and equipment life.' },
  { icon: Bug, title: 'Bacteria & Viruses', body: 'Hospital-grade membrane filtration.' },
]

export function RemovalGrid() {
  return (
    <section aria-labelledby="removes-heading" className="bg-navy py-20 text-primary-foreground md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-aqua">Membrane rejection</span>
          <h2 id="removes-heading" className="font-serif text-3xl font-bold text-balance md:text-4xl">
            What our membranes remove
          </h2>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <li
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-5"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-primary-foreground/75">{item.body}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
