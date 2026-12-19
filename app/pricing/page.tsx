import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PricingHero } from '@/components/pricing/pricing-hero'
import { PricingTiers } from '@/components/pricing/pricing-tiers'
import { ComparisonTable } from '@/components/pricing/comparison-table'
import { PricingFaq } from '@/components/pricing/pricing-faq'

export const metadata: Metadata = {
  title: 'Mobile RO Pool Recycling Pricing in Phoenix, AZ | Eternal H2O',
  description:
    'Transparent mobile reverse osmosis pricing for Greater Phoenix pools. Most homeowners pay $950–$1,550 all-in, save 85% of their water and avoid Stage 2 drought surcharges.',
}

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PricingHero />
        <PricingTiers />
        <ComparisonTable />
        <PricingFaq />
      </main>
      <SiteFooter />
    </>
  )
}
