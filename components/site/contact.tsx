import { ArrowDown, Mail } from 'lucide-react'
import { siteConfig } from '@/lib/site'
import { InquiryForm } from './inquiry-form'
import { Reveal } from './reveal'

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">/</span> Contact
          </p>
          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
            Have Something in <span className="text-primary">Mind?</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            {
              "Whether you need a creative video editor, engaging short-form content or cinematic storytelling, I'd love to hear about your project."
            }
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-10 block w-fit text-xl font-semibold underline decoration-border underline-offset-8 transition-colors hover:decoration-primary md:text-2xl"
          >
            {siteConfig.email}
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={siteConfig.mailto}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email Me Directly
            </a>
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 font-semibold transition-colors hover:border-foreground/40"
            >
              Send Project Inquiry
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <InquiryForm />
        </Reveal>
      </div>
    </section>
  )
}
