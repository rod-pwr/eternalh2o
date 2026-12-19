import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { RoHero } from '@/components/how-ro-works/ro-hero'
import { ProcessSteps } from '@/components/how-ro-works/process-steps'
import { RemovalGrid } from '@/components/how-ro-works/removal-grid'
import { RoFaq, RO_FAQS } from '@/components/how-ro-works/ro-faq'
import { RoCtaBanner } from '@/components/how-ro-works/ro-cta-banner'

export const metadata: Metadata = {
  title: 'How Mobile RO Pool Water Recycling Works | Eternal H2O Phoenix',
  description:
    'See how our PuriPool™ mobile reverse osmosis trailer purifies your pool water to bottled-water quality in about 24 hours, saving 85% of your water with zero downtime.',
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: RO_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

export default function HowRoWorksPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <RoHero />
        <ProcessSteps />
        <RemovalGrid />
        <RoFaq />
        <RoCtaBanner />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
    </>
  )
}
