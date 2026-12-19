import { Clock, FlaskConical, RefreshCw, ShieldCheck, Waves } from 'lucide-react'

const STEPS = [
  {
    icon: FlaskConical,
    title: 'On-Site Water Test & Hose Setup',
    duration: '15 mins',
    body: 'We test your exact Calcium Hardness, TDS (Total Dissolved Solids), CYA (stabilizer) and salt levels, then run clean, non-marking hoses from our driveway trailer to your pool.',
  },
  {
    icon: RefreshCw,
    title: 'Closed-Loop Mobile Filtration',
    duration: '12–24 hours',
    body: 'Water circulates through multi-stage sediment pre-filters and commercial RO membranes inside our trailer and returns directly to your pool. The water level stays full, so your plaster, pebble or quartz finish never dries out.',
  },
  {
    icon: ShieldCheck,
    title: '95%+ Minerals & Toxins Stripped Away',
    duration: 'During filtration',
    body: 'Our membranes reject calcium, hard minerals, excess stabilizer (CYA), phosphates, nitrates and waterborne bacteria, sending only a small concentrated brine stream safely into your sewer cleanout.',
  },
  {
    icon: Waves,
    title: 'Balanced & Ready to Swim Immediately',
    duration: 'Final visit',
    body: 'Once your water hits bottled-water softness, we balance pH, alkalinity and sanitizer on-site and pack up.',
  },
]

export function ProcessSteps() {
  return (
    <section aria-labelledby="process-heading" className="bg-background py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-sky">The 4-step process</span>
          <h2 id="process-heading" className="font-serif text-3xl font-bold text-navy text-balance md:text-4xl">
            From hard water to silky water in a single day
          </h2>
        </div>

        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="relative flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy font-serif text-lg font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  {i < STEPS.length - 1 && (
                    <span aria-hidden="true" className="hidden h-0.5 flex-1 bg-aqua/50 lg:block" />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-3 rounded-3xl border border-border bg-card p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-sky">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-navy">
                      <Clock className="size-3.5 text-sky" aria-hidden="true" />
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-navy text-balance">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
