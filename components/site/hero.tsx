import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { siteConfig } from '@/lib/site'
import { Reveal } from './reveal'

const reel = [
  { src: '/images/mythology.png', label: 'Mythology' },
  { src: '/images/mystery.png', label: 'Suspense' },
  { src: '/images/facts.png', label: 'Facts' },
  { src: '/images/promo.png', label: 'Promo' },
]

export function Hero() {
  return (
    <section id="home" className="border-b border-border">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-14 md:px-8 md:pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-28">
        <div className="flex flex-col justify-center lg:col-span-6">
          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              Available for Freelance Projects
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-8 text-5xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl xl:text-7xl">
              {"Hi, I'm Vanshika."}
              <span className="mt-2 block text-muted-foreground">
                I turn ideas into <span className="text-primary">stories.</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty">
              {siteConfig.description}
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore My Work
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-border px-6 py-3.5 font-semibold transition-colors hover:border-foreground/40"
            >
              {"Let's Collaborate"}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6">
          <figure className="flex flex-col gap-3">
            <a
              href={siteConfig.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-video overflow-hidden rounded-xl border border-border bg-card"
            >
              <Image
                src="/images/featured.png"
                alt="Still from Frames Tales AI Story: a glowing film reel rising out of an open book"
                fill
                priority
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </a>
            <div className="grid grid-cols-4 gap-3" aria-hidden="true">
              {reel.map((clip) => (
                <div key={clip.src} className="flex flex-col gap-2">
                  <div className="relative aspect-video overflow-hidden rounded-md border border-border">
                    <Image src={clip.src} alt="" fill sizes="150px" className="object-cover" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {clip.label}
                  </span>
                </div>
              ))}
            </div>
            <figcaption className="flex items-center justify-between border-t border-border pt-3 text-sm text-muted-foreground">
              <span>
                From <span className="text-foreground">{siteConfig.youtubeName}</span>
              </span>
              <span className="font-mono text-xs">{siteConfig.youtubeHandle}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
