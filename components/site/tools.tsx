import { Reveal, SectionHeading } from './reveal'

const tools = [
  { name: 'ChatGPT', mark: 'GPT', use: 'Ideas & scripts' },
  { name: 'Claude', mark: 'Cl', use: 'Story development' },
  { name: 'OpenAI Codex', mark: 'Cx', use: 'Automation' },
  { name: 'v0.dev', mark: 'v0', use: 'Web & interfaces' },
  { name: 'ElevenLabs', mark: 'EL', use: 'Voiceovers' },
  { name: 'Adobe Premiere Pro', mark: 'Pr', use: 'Editing' },
  { name: 'After Effects', mark: 'Ae', use: 'Motion graphics' },
  { name: 'Photoshop', mark: 'Ps', use: 'Thumbnails' },
  { name: 'Audition', mark: 'Au', use: 'Sound' },
]

export function Tools() {
  return (
    <section id="tools" className="border-b border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          label="My Creative Toolkit"
          title="Tools I Work With."
          description="The software I use day to day, from first idea to final export."
        />
        <Reveal>
          <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
            {tools.map((tool) => (
              <li key={tool.name} className="flex items-center gap-4 bg-background p-5 md:p-7">
                <span
                  className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-card font-mono text-sm font-medium"
                  aria-hidden="true"
                >
                  {tool.mark}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{tool.name}</p>
                  <p className="truncate text-sm text-muted-foreground">{tool.use}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mt-6 text-sm text-muted-foreground">
          Product names belong to their respective owners. Listed as tools I use, not as partnerships.
        </p>
      </div>
    </section>
  )
}
