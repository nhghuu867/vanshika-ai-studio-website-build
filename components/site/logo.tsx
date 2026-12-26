import { siteConfig } from '@/lib/site'

export function Logo() {
  return (
    <a href="#home" className="flex flex-col leading-none" aria-label={`${siteConfig.name}, back to top`}>
      <span className="text-base font-bold tracking-[0.18em]">
        VANSHIKA<span className="text-primary">.</span>
      </span>
      <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        Video Editor & Creative Storyteller
      </span>
    </a>
  )
}
