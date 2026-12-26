import { Clapperboard, Film, Megaphone, Mic, Share2, Smartphone } from 'lucide-react'
import { Reveal, SectionHeading } from './reveal'

const services = [
  {
    icon: Film,
    title: 'AI Video Editing',
    description: 'Clean, well-paced edits that blend AI-generated visuals with traditional editing craft.',
  },
  {
    icon: Smartphone,
    title: 'YouTube Shorts & Reels',
    description: 'Vertical videos built to hook viewers in the first second and keep them watching.',
  },
  {
    icon: Clapperboard,
    title: 'Cinematic Storytelling',
    description: 'Narrative-driven videos with mood, rhythm and a clear beginning, middle and end.',
  },
  {
    icon: Megaphone,
    title: 'AI Promotional Videos',
    description: 'Short promos for products, launches and brands, shaped around one clear message.',
  },
  {
    icon: Mic,
    title: 'AI Voiceovers',
    description: 'Natural-sounding narration matched to the tone and timing of your video.',
  },
  {
    icon: Share2,
    title: 'Social Media Content',
    description: 'Consistent, platform-ready videos and visuals for your social channels.',
  },
]

export function Services() {
  return (
    <section id="services" className="border-b border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          label="What I Do"
          title="How I Can Help."
          description="Whether it's a single short or an ongoing series, here's where I can contribute."
        />
        <ul className="mt-14 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <li key={service.title} className="border-b border-border sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0">
              <Reveal delay={(i % 3) * 0.05} className="flex h-full flex-col gap-4 p-6 md:p-8">
                <service.icon className="size-6 text-primary" aria-hidden="true" />
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="leading-relaxed text-muted-foreground text-pretty">{service.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
