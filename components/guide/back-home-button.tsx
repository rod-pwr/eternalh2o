import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export function BackHomeButton() {
  return (
    <div className="sticky top-20 z-40 md:top-24 border-b border-border bg-secondary/95 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center px-4 py-2.5 md:px-6">
        <Link
          href="/"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-navy px-4 text-sm font-bold text-primary-foreground shadow-md transition-colors hover:bg-sky"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Homepage
        </Link>
      </div>
    </div>
  )
}
