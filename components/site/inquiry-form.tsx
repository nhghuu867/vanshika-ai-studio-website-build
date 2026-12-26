'use client'

import { Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

const projectTypes = ['AI Storytelling', 'Shorts & Reels', 'Promo Video', 'Voiceover', 'Other']

const fieldClass =
  'h-12 rounded-xl border-border bg-background px-4 text-base placeholder:text-muted-foreground/60 focus-visible:border-primary focus-visible:ring-primary/30'

// Phase 1: the form composes an email in the visitor's mail app.
// Phase 2: swap `handleSubmit` for a Server Action that stores inquiries in Neon.
export function InquiryForm() {
  const [type, setType] = useState(projectTypes[0])
  const [opened, setOpened] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Project type: ${type}`,
      `Budget: ${data.get('budget') || 'Not specified'}`,
      '',
      String(data.get('message') ?? ''),
    ].join('\n')
    const subject = `New Video Production Project — ${type}`
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-6 md:p-8"
      aria-labelledby="inquiry-title"
    >
      <h3 id="inquiry-title" className="font-display text-xl font-semibold">
        Project inquiry
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">Tell me about your video and timeline.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required autoComplete="name" placeholder="Your name" className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium">Project type</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {projectTypes.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              aria-pressed={type === t}
              className={cn(
                'rounded-full border px-4 py-2 text-sm transition-colors',
                type === t
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-muted-foreground hover:text-foreground',
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 flex flex-col gap-2">
        <Label htmlFor="budget">
          Budget <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input id="budget" name="budget" placeholder="e.g. $500 – $1,000" className={fieldClass} />
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <Label htmlFor="message">Project details</Label>
        <Textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={5}
          placeholder="What's the story, the format and the deadline?"
          className="min-h-32 rounded-xl border-border bg-background px-4 py-3 text-base placeholder:text-muted-foreground/60 focus-visible:border-primary focus-visible:ring-primary/30"
        />
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground transition-all hover:glow-primary"
      >
        Send Inquiry
        <Send className="size-4" aria-hidden="true" />
      </button>
      <p className="mt-4 text-center text-xs text-muted-foreground" role="status" aria-live="polite">
        {opened
          ? 'Your email app should now be open with your message ready to send.'
          : 'Submitting opens your email app with your details filled in.'}
      </p>
    </form>
  )
}
