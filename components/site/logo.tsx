import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#home" className={cn('group flex items-center gap-3', className)} aria-label="Vanshika AI Studio home">
      <span
        className="relative flex size-9 items-center justify-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground transition-transform group-hover:rotate-6"
        aria-hidden="true"
      >
        V
        <span className="absolute -right-1 -top-1 size-2.5 rounded-full border-2 border-background bg-foreground" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-sm font-semibold tracking-wide">VANSHIKA</span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">AI Studio</span>
      </span>
    </a>
  )
}
