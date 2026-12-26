import { Clapperboard, Film, Megaphone, Mic, Share2, Smartphone } from 'lucide-react'
import { Reveal, SectionHeading } from './reveal'

const services = [
  {
    icon: Film,
    title: 'AI Video Editing',
    text: 'Polished edits that combine AI-generated footage with precise cuts, color and motion.',
  },
  {
    icon: Smartphone,
    title: 'YouTube Shorts & Reels',
    text: 'Vertical videos with strong hooks, captions and pacing built for the scroll.',
  },
  {
    icon: Clapperboard,
    title: 'Cinematic AI Storytelling',
    text: 'Narrative videos from script to screen, with scenes crafted around the story.',
  },
  {
    icon: Megaphone,
    title: 'AI Promotional Videos',
    text: 'Product and brand promos that look premium without a traditional shoot.',
  },
  {
    icon: Mic,
    title: 'AI Voiceovers',
    text: 'Natural narration and character voices, mixed cleanly with music and effects.',
  },
  {
    icon: Share2,
    title: 'Social Media Video Production',
    text: 'Consistent, on-brand video content tailored to each platform you publish on.',
  },
]

export function Services() {
  return (
    <section id="services" className="relative border-y border-border bg-card/30 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Everything your story needs to reach the screen."
          description="From a single short to a full narrative piece, each service can stand alone or combine into one end-to-end production."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.title} className="bg-background">
              <Reveal delay={i * 0.06} className="h-full">
                <article className="group relative h-full p-8 transition-colors hover:bg-card md:p-10">
                  <div className="flex size-12 items-center justify-center rounded-xl border border-border bg-card text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <s.icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
