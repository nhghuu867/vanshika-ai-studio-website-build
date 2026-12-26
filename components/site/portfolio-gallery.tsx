'use client'

import { ArrowUpRight, Play } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { type Project, projectCategories } from '@/lib/projects'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

const filters = ['All Work', ...projectCategories] as const
type Filter = (typeof filters)[number]

export function PortfolioGallery({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>('All Work')
  const featured = projects.find((p) => p.featured)
  const visible = projects.filter((p) => !p.featured && (active === 'All Work' || p.category === active))
  const showFeatured = featured && (active === 'All Work' || featured.category === active)

  return (
    <div className="mt-14">
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <div role="group" aria-label="Filter projects by category" className="flex w-max gap-2 md:w-auto md:flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={active === filter}
              className={cn(
                'whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors',
                active === filter
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground',
              )}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {showFeatured ? <FeaturedChannel project={featured} /> : null}

      {visible.length > 0 ? (
        <ul className="mt-6 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {visible.map((project, i) => (
            <li key={project.id}>
              <Reveal delay={(i % 2) * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

function FeaturedChannel({ project }: { project: Project }) {
  return (
    <Reveal className="mt-10">
      <article className="grid overflow-hidden rounded-xl border border-border bg-card lg:grid-cols-5">
        <div className="relative aspect-video lg:col-span-3 lg:aspect-auto lg:min-h-96">
          <Image
            src={project.thumbnail}
            alt={`Thumbnail for ${project.title}`}
            fill
            sizes="(min-width: 1024px) 760px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-5 p-6 md:p-10 lg:col-span-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">My YouTube Channel</p>
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{project.title}</h3>
          <p className="leading-relaxed text-muted-foreground text-pretty">{project.description}</p>
          <p className="font-mono text-sm text-muted-foreground">{siteConfig.youtubeHandle}</p>
          <a
            href={project.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Play className="size-4" aria-hidden="true" />
            Visit the Channel
          </a>
        </div>
      </article>
    </Reveal>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col">
      <a
        href={project.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-video overflow-hidden rounded-xl border border-border bg-card"
        aria-label={`Watch ${project.title}`}
      >
        <Image
          src={project.thumbnail}
          alt=""
          fill
          sizes="(min-width: 768px) 600px, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {project.isSample ? (
          <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground backdrop-blur">
            Sample
          </span>
        ) : null}
      </a>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">{project.category}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">{project.title}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground text-pretty">{project.description}</p>
        </div>
      </div>
      <a
        href={project.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:text-primary hover:underline"
      >
        Watch Project
        <ArrowUpRight className="size-4" aria-hidden="true" />
        <span className="sr-only">: {project.title}</span>
      </a>
    </article>
  )
}
