import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/site/hero'
import { Navbar } from '@/components/site/navbar'
import { Portfolio } from '@/components/site/portfolio'
import { Services } from '@/components/site/services'
import { Tools } from '@/components/site/tools'
import { Workflow } from '@/components/site/workflow'

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <Tools />
        <Workflow />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
