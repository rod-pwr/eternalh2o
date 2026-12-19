import { Clock, MapPin, Sparkles } from 'lucide-react'

const BENEFITS = [
  {
    icon: Clock,
    title: 'Zero Downtime',
    subtitle: 'Swim While Filtering',
    body: 'Our mobile RO trailer cycles your water through commercial-grade membranes while it stays in the pool. Your plaster never dries out and your family can keep swimming.',
  },
  {
    icon: Sparkles,
    title: 'Softer Skin & Zero Calcium Buildup',
    subtitle: 'Bottled-water quality',
    body: "Reverse osmosis strips out the hard calcium, dissolved solids and cyanuric acid Arizona tap water leaves behind, so there's no crusty tile line and no itchy, dry skin.",
  },
  {
    icon: MapPin,
    title: '14+ Years Local Experience',
    subtitle: 'Valley owned & operated',
    body: "We've been recycling pools across Greater Phoenix for over 14 years. We know Valley water, city drought rules, and how to protect every plaster, pebble and quartz finish.",
  },
]

export function Benefits() {
  return (
    <section id="how-it-works" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-xs font-bold uppercase tracking-widest text-sky">How RO Works</p>
          <h2 className="font-serif text-3xl font-bold text-navy text-balance md:text-4xl">
            Clean water in, hard water out. Your pool never empties.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, subtitle, body }) => (
            <article
              key={title}
              className="flex flex-col gap-4 rounded-3xl border border-border bg-background p-6 transition-shadow hover:shadow-xl hover:shadow-navy/10 md:p-8"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-aqua/20 text-sky">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold text-navy text-balance">{title}</h3>
                <p className="text-sm font-semibold text-sky">{subtitle}</p>
              </div>
              <p className="leading-relaxed text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy p-8 text-primary-foreground md:flex-row md:items-center md:p-10">
          <div className="flex flex-col gap-2">
            <h3 className="font-serif text-2xl font-bold text-balance">Ready for water you can actually feel?</h3>
            <p className="text-primary-foreground/80">Get your instant price in under a minute.</p>
          </div>
          <a
            href="#pricing"
            className="inline-flex h-14 shrink-0 items-center justify-center rounded-full bg-sky px-8 text-base font-bold text-primary-foreground transition-colors hover:bg-aqua hover:text-navy"
          >
            Get Instant Quote
          </a>
        </div>
      </div>
    </section>
  )
}
