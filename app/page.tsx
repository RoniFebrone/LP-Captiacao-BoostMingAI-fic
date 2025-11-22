import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Benefits from '@/components/Benefits'
import Content from '@/components/Content'
import Bonuses from '@/components/Bonuses'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import Comparison from '@/components/Comparison'
import FAQ from '@/components/FAQ'
import LeadCapture from '@/components/LeadCapture'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Benefits />
      <Content />
      <Bonuses />
      <Testimonials />
      <Pricing />
      <Comparison />
      <FAQ />
      <LeadCapture />
      <Footer />
    </main>
  )
}

