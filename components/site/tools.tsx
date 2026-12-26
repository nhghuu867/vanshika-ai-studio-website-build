import { Reveal, SectionHeading } from './reveal'

const tools = [
  { name: 'ChatGPT', mark: 'GPT', role: 'Ideation & scripts' },
  { name: 'OpenAI Codex', mark: 'Cx', role: 'Creative automation' },
  { name: 'Claude', mark: 'Cl', role: 'Story development' },
  { name: 'v0.dev', mark: 'v0', role: 'Web & interfaces' },
  { name: 'ElevenLabs', mark: 'II', role: 'AI voiceovers' },
  { name: 'Adobe Premiere Pro', mark: 'Pr', role: 'Editing' },
  { name: 'After Effects', mark: 'Ae', role: 'Motion & VFX' },
  { name: 'Photoshop', mark: 'Ps', role: 'Thumbnails & frames' },
  { name: 'Audition', mark: 'Au', role: 'Sound design' },
]

export function Tools() {
  return (
    <section id="tools" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          align="center"
          eyebrow="Creative Tools"
          title="The toolkit behind every frame."
          description="A blend of AI models and industry-standard software, each chosen for a specific stage of production."
        />

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
          {tools.map((tool, i) => (
            <li key={tool.name}>
              <Reveal delay={i * 0.04} className="h-full">
                <div className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:border-primary/50 md:p-5">
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-background font-display text-sm font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground md:size-14 md:text-base"
                    aria-hidden="true"
                  >
                    {tool.mark}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display font-semibold">{tool.name}</p>
                    <p className="mt-0.5 truncate text-sm text-muted-foreground">{tool.role}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
