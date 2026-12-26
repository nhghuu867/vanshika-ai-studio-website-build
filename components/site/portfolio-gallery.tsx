'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Play, MonitorPlay } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { type Project, type ProjectCategory, projectCategories } from '@/lib/projects'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type Filter = 'All' | ProjectCategory

export function PortfolioGallery({ featured, projects }: { featured?: Project; projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('All')
  const filters: Filter[] = ['All', ...projectCategories]
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <div className="mt-14">
      {featured ? <FeaturedProject project={featured} /> : null}

      <Reveal className="mt-16">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0"
        >
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-sm transition-colors',
                filter === f
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
          New projects in this category are coming soon.
        </p>
      ) : null}
    </div>
  )
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="group relative grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-5">
        <div className="relative aspect-video lg:col-span-3 lg:aspect-auto lg:min-h-[420px]">
          <Image
            src={project.thumbnail}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-card/90 max-lg:bg-gradient-to-t"
            aria-hidden="true"
          />
          <span className="absolute left-5 top-5 rounded-full bg-primary px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground">
            Featured
          </span>
        </div>
        <div className="flex flex-col justify-center gap-5 p-7 md:p-10 lg:col-span-2">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-primary">
            <MonitorPlay className="size-4" aria-hidden="true" />
            {project.category}
          </p>
          <h3 className="font-display text-3xl font-semibold tracking-tight text-balance md:text-4xl">{project.title}</h3>
          <p className="leading-relaxed text-muted-foreground text-pretty">{project.description}</p>
          <a
            href={project.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:glow-primary"
          >
            Watch on YouTube
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </article>
    </Reveal>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const portrait = project.orientation === 'portrait'
  return (
    <a
      href={project.videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/50"
    >
      <div className="relative aspect-video overflow-hidden bg-secondary">
        {portrait ? (
          <Image src={project.thumbnail} alt="" fill sizes="33vw" className="scale-125 object-cover opacity-30 blur-2xl" />
        ) : null}
        <Image
          src={project.thumbnail}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={cn(
            'transition-transform duration-700 group-hover:scale-110',
            portrait ? 'object-contain' : 'object-cover',
          )}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-background/30 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Play className="size-5 fill-current" aria-hidden="true" />
          </span>
        </div>
        {project.isPlaceholder ? (
          <span className="absolute right-3 top-3 rounded-full border border-border bg-background/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground backdrop-blur">
            Sample
          </span>
        ) : null}
      </div>
      <div className="p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">{project.category}</p>
        <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-lg font-semibold">
          {project.title}
          <ArrowUpRight
            className="mt-1 size-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <span className="sr-only">(opens in a new tab)</span>
      </div>
    </a>
  )
}
