import { siteConfig } from '@/lib/site'
import { Reveal } from './reveal'

const profile = [
  { label: 'Name', value: siteConfig.name },
  { label: 'Role', value: siteConfig.title },
  { label: 'Studio', value: siteConfig.brand },
  { label: 'Channel', value: siteConfig.youtubeName, href: siteConfig.youtube },
  { label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
]

const interests = ['Storytelling', 'Visual creativity', 'AI-powered tools', 'Short-form video', 'Cinematic edits']

export function About() {
  return (
    <section id="about" className="border-b border-border py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">/</span> About
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">A little about me.</h2>
          <p className="mt-8 text-xl leading-relaxed text-pretty md:text-2xl md:leading-relaxed">
            {"I'm Vanshika, a creative video editor who loves combining "}
            <span className="text-primary">storytelling</span>
            {', visual creativity and AI-powered tools.'}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            From short-form videos to cinematic storytelling, I enjoy transforming ideas into engaging visual
            experiences.
          </p>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="What I love working on">
            {interests.map((item) => (
              <li key={item} className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center gap-4 border-b border-border p-6">
              <span
                className="flex size-14 items-center justify-center rounded-full border border-border text-xl font-bold text-primary"
                aria-hidden="true"
              >
                V
              </span>
              <div>
                <p className="text-lg font-semibold">{siteConfig.name}</p>
                <p className="text-sm text-muted-foreground">{siteConfig.title}</p>
              </div>
            </div>
            <dl className="flex flex-col">
              {profile.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-border px-6 py-4 last:border-0"
                >
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{row.label}</dt>
                  <dd className="truncate text-right text-sm">
                    {row.href ? (
                      <a
                        href={row.href}
                        target={row.href.startsWith('http') ? '_blank' : undefined}
                        rel={row.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="underline-offset-4 hover:text-primary hover:underline"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
