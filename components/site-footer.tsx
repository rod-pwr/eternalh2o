import Image from 'next/image'
import { ArrowUpRight, BookOpen, MapPin, Phone } from 'lucide-react'
import { GUIDE_HREF, PHONE_DISPLAY, PHONE_HREF, SERVICE_AREAS, SISTER_SITE } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:px-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-3">
          <Image
            src="/images/logo-combined.webp"
            alt="Eternal H2O and Pool Water Recycling"
            width={1960}
            height={430}
            className="h-14 w-auto self-start"
          />
          <a href={PHONE_HREF} className="inline-flex items-center gap-2 font-bold text-navy hover:text-sky">
            <Phone className="size-4" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <a
            href={SISTER_SITE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-border px-4 py-2 text-sm text-navy transition-colors hover:border-sky hover:text-sky"
          >
            <span>
              Sister Company: <span className="font-bold">Visit PoolWaterRecycling.net</span>
            </span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div id="service-areas" className="flex flex-col gap-4 md:col-span-2 md:row-start-2 lg:col-span-6 lg:row-start-auto">
          <div className="flex flex-col gap-1">
            <h2 className="text-sm font-bold uppercase tracking-widest text-navy">Service Areas</h2>
            <p className="text-sm text-muted-foreground">
              {`Proudly serving ${SERVICE_AREAS.length} communities across the Valley, AZ`}
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
            {SERVICE_AREAS.map((city) => (
              <li key={city} className="flex items-start gap-2 text-sm leading-snug text-muted-foreground">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-aqua" aria-hidden="true" />
                {city}
              </li>
            ))}
          </ul>
        </div>

        <div id="guide" className="flex flex-col gap-4 lg:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-widest text-navy">Resources</h2>
          <a
            href={GUIDE_HREF}
            className="group flex items-start gap-3 rounded-2xl bg-secondary p-4 transition-colors hover:bg-aqua/20"
          >
            <BookOpen className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
            <span className="font-semibold leading-snug text-navy group-hover:text-sky">
              2026 Guide: Best Mobile RO Pool Companies in Phoenix
            </span>
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted-foreground md:px-6">
          {`© ${new Date().getFullYear()} Eternal H2O. Two great companies to serve you Valley wide.`}
        </p>
      </div>
    </footer>
  )
}
