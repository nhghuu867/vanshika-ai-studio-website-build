'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Play } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'

const headline = ['I Turn Ideas', 'Into Cinematic', 'Experiences.']

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08])

  return (
    <section ref={ref} id="home" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_at_top,rgb(255_107_53/0.18),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/70 px-4 py-2 text-xs text-muted-foreground backdrop-blur"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Available for new projects
        </motion.div>

        <h1 className="mt-8 font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          {headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-2">
              <motion.span
                className={i === 1 ? 'block text-primary text-glow' : 'block'}
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            AI-powered storytelling, cinematic video editing and creative visual production that makes every frame
            count.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#portfolio"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-all hover:glow-primary"
            >
              Explore My Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-7 py-4 text-sm font-medium text-foreground backdrop-blur transition-colors hover:border-primary/60"
            >
              {"Let's Collaborate"}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, clipPath: 'inset(10% 10% 10% 10% round 24px)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-14 aspect-[4/5] overflow-hidden rounded-3xl border border-border sm:aspect-video md:mt-20"
        >
          <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
            <Image
              src="/images/hero.png"
              alt="Cinematic scene of a lone figure facing a glowing orange portal in a misty valley"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
          </motion.div>
          <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/10 to-background/30"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/80 md:p-6 md:text-xs">
            <span className="flex items-center gap-2">
              <span className="size-2 animate-pulse rounded-full bg-primary" aria-hidden="true" />
              REC
            </span>
            <span>Scene 01 / Take 01</span>
            <span className="hidden sm:inline">4K · 24FPS</span>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary md:text-xs">Now Showing</p>
              <p className="mt-2 font-display text-xl font-semibold md:text-3xl">Frames Tales AI Story</p>
            </div>
            <a
              href="#portfolio"
              className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110 md:size-20"
              aria-label="Jump to featured project"
            >
              <Play className="size-5 fill-current md:size-7" aria-hidden="true" />
            </a>
          </div>

          <div className="absolute bottom-0 left-0 h-0.5 w-full bg-foreground/10" aria-hidden="true">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: '0%' }}
              animate={{ width: '38%' }}
              transition={{ duration: 2.4, delay: 1.2, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        <a
          href="#about"
          className="mx-auto mt-10 flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground"
        >
          Scroll
          <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
