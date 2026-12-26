import { FileText, ImagePlus, Rocket, SlidersHorizontal } from 'lucide-react'
import { Reveal, SectionHeading } from './reveal'

const steps = [
  { icon: FileText, title: 'Idea & Script', text: 'We shape the concept, tone and script so the story has a clear direction.' },
  { icon: ImagePlus, title: 'AI Visuals', text: 'Scenes, characters and worlds are generated and refined to match the vision.' },
  { icon: SlidersHorizontal, title: 'Editing & Sound', text: 'Cuts, color, music, voice and effects bring every frame to life.' },
  { icon: Rocket, title: 'Final Delivery', text: 'You receive export-ready files, formatted for every platform you need.' },
]

export function Workflow() {
  return (
    <section id="workflow" className="relative border-y border-border bg-card/30 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Workflow" title="From a spark of an idea to the final cut." />

        <div className="relative mt-16">
        <div
          className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent md:left-6 md:right-6 md:top-6 md:bottom-auto md:h-px md:w-auto md:bg-gradient-to-r"
          aria-hidden="true"
        />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <Reveal delay={i * 0.12} className="flex gap-5 md:flex-col">
                <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-primary bg-background text-primary">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Step {i + 1}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}
