import { ArrowUpRight, Mail, MonitorPlay } from 'lucide-react'
import { siteConfig } from '@/lib/site'
import { InquiryForm } from './inquiry-form'
import { Reveal } from './reveal'

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-[radial-gradient(ellipse_at_bottom,rgb(255_107_53/0.16),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              Contact
            </p>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl">
              {"Let's Create Something "}
              <span className="text-primary text-glow">Extraordinary.</span>
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground text-pretty md:text-lg">
              Have a story, a product or a channel that needs cinematic video? Share a few details and I&apos;ll get
              back to you.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 flex flex-col gap-4">
            <a
              href={siteConfig.mailto}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/60"
            >
              <span className="flex items-center gap-4">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">Email me directly</span>
                  <span className="block font-display font-semibold break-all">{siteConfig.email}</span>
                </span>
              </span>
              <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/60"
            >
              <span className="flex items-center gap-4">
                <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-background text-primary">
                  <MonitorPlay className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">Watch on YouTube</span>
                  <span className="block font-display font-semibold">{siteConfig.youtubeHandle}</span>
                </span>
              </span>
              <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <InquiryForm />
        </Reveal>
      </div>
    </section>
  )
}
