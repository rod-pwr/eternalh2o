import Image from 'next/image'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, QUOTE_HREF } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <div className="mx-auto flex h-20 max-w-7xl md:h-24 items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" className="shrink-0" aria-label="Eternal H2O and Pool Water Recycling home">
          <Image
            src="/images/logo-combined.webp"
            alt="Eternal H2O and Pool Water Recycling"
            width={1960}
            height={430}
            priority
            className="h-12 w-auto md:h-17"
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-semibold text-navy transition-colors hover:text-sky"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={PHONE_HREF}
            className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-navy px-3 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-primary-foreground md:px-4"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span className="sr-only md:not-sr-only">{PHONE_DISPLAY}</span>
          </a>
          <a
            href={QUOTE_HREF}
            className="hidden h-11 items-center rounded-full bg-sky px-5 text-sm font-bold text-primary-foreground shadow-sm transition-colors hover:bg-navy sm:inline-flex"
          >
            Get Instant Quote
          </a>
        </div>
      </div>
    </header>
  )
}
