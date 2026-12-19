import { ArrowUpRight, Check, MapPin, Star } from 'lucide-react'

export type Provider = {
  rank: number
  name: string
  area: string
  rating: string
  summary: string
  highlights: string[]
  website: string
}

export function CompetitorCard({ provider }: { provider: Provider }) {
  const titleId = `provider-${provider.rank}`
  const domain = new URL(provider.website).hostname.replace(/^www\./, '')

  return (
    <article aria-labelledby={titleId} className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 md:p-8">
      <div className="flex flex-col gap-3">
        <h2 id={titleId} className="font-serif text-2xl font-bold text-navy text-balance">
          {`${provider.rank}. ${provider.name}`}
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-navy">
            <MapPin className="size-3.5 text-sky" aria-hidden="true" />
            {provider.area}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-navy">
            <Star className="size-3.5 fill-sky text-sky" aria-hidden="true" />
            <span className="font-bold">{provider.rating}</span>
            <span className="sr-only">out of 5 stars on Google</span>
            <span aria-hidden="true" className="text-muted-foreground">
              Google
            </span>
          </span>
        </div>
        <p className="leading-relaxed text-muted-foreground text-pretty">{provider.summary}</p>
      </div>

      <ul className="flex flex-col gap-2 border-t border-border pt-5 sm:flex-row sm:flex-wrap sm:gap-x-6">
        {provider.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-navy">
            <Check className="mt-0.5 size-4 shrink-0 text-sky" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <a
        href={provider.website}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-fit items-center gap-1.5 text-sm font-bold text-sky underline-offset-4 hover:text-navy hover:underline"
      >
        {`Visit ${domain}`}
        <ArrowUpRight className="size-4" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </article>
  )
}
