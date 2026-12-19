import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { RoCalculator } from '@/components/ro-calculator'
import { Benefits } from '@/components/benefits'
import { SiteFooter } from '@/components/site-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <RoCalculator />
        <Benefits />
      </main>
      <SiteFooter />
    </>
  )
}
