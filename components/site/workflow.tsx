import { Reveal, SectionHeading } from './reveal'

const steps = [
  {
    title: 'Understanding the Idea',
    description: 'We talk through your goal, audience and the feeling the video should leave behind.',
  },
  {
    title: 'Script & Visual Planning',
    description: 'I shape the story, write or refine the script and plan the visuals scene by scene.',
  },
  {
    title: 'Editing & Sound Design',
    description: 'Footage, AI visuals, voice and music come together with careful pacing.',
  },
  {
    title: 'Final Video Delivery',
    description: 'You review, I refine, and the final video is delivered in the formats you need.',
  },
]

export function Workflow() {
  return (
    <section id="process" className="border-b border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading label="My Process" title="From Idea To Final Frame." />

        <ol className="relative mt-14 flex flex-col gap-10 md:mt-16 lg:flex-row lg:gap-8">
          <span
            className="absolute bottom-2 left-[5px] top-2 w-px bg-border lg:bottom-auto lg:left-0 lg:right-0 lg:top-[5px] lg:h-px lg:w-auto"
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex-1 pl-10 lg:pl-0 lg:pt-12">
              <span
                className="absolute left-0 top-1.5 size-[11px] rounded-full border-2 border-primary bg-background lg:top-0"
                aria-hidden="true"
              />
              <Reveal delay={i * 0.08}>
                <p className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
