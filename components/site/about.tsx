import { Clapperboard, Sparkles, Wand2 } from 'lucide-react'
import Image from 'next/image'
import { Reveal, SectionHeading } from './reveal'

const pillars = [
  {
    icon: Sparkles,
    title: 'AI-first visuals',
    text: 'Generative tools used with intent, shaping scenes that serve the story.',
  },
  {
    icon: Clapperboard,
    title: 'Cinematic editing',
    text: 'Pacing, cuts, color and sound designed to hold attention frame by frame.',
  },
  {
    icon: Wand2,
    title: 'Story at the core',
    text: 'Every project starts with a narrative idea, not just a set of clips.',
  },
]

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
            <Image
              src="/images/studio.png"
              alt="A dark video editing workstation glowing with orange light"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-border bg-card/90 p-5 backdrop-blur-xl md:left-auto md:right-[-1.5rem] md:w-72">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">Creator</p>
            <p className="mt-2 font-display text-lg font-semibold">Vanshika Tyagi</p>
            <p className="mt-1 text-sm text-muted-foreground">AI Video Editor & Storyteller</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="About"
            title="The Creative Mind Behind The Frames"
            description="I'm Vanshika, an AI video editor and creative storyteller. I blend AI-generated visuals, voice and sound with hands-on cinematic editing to turn raw ideas into videos that feel like films."
          />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground text-pretty">
              Through my channel, Frames Tales AI Story, I explore how far a single idea can travel with the right
              mix of imagination and technology. I bring that same curiosity and care to every creator, brand and
              storyteller I collaborate with.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.15 + i * 0.08}>
                <li className="h-full rounded-2xl border border-border bg-card p-5">
                  <p.icon className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-display font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
