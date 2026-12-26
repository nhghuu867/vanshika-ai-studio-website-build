'use client'

import { Check, Send } from 'lucide-react'
import { type FormEvent, useState, useTransition } from 'react'
import { submitInquiry } from '@/app/actions/submit-inquiry'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { type InquiryErrors, inquiryMailto, projectTypes } from '@/lib/inquiries'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

const fieldClass =
  'h-12 rounded-lg border-border bg-background px-4 text-base placeholder:text-muted-foreground/60 focus-visible:border-primary focus-visible:ring-primary/30'

export function InquiryForm() {
  const [projectType, setProjectType] = useState<string>(projectTypes[0])
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [notice, setNotice] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    data.set('projectType', projectType)

    startTransition(async () => {
      const result = await submitInquiry(data)
      if (result.status === 'invalid') {
        setErrors(result.errors)
        setNotice(null)
        return
      }
      setErrors({})
      if (result.status === 'saved') {
        form.reset()
        setNotice("Thank you! Your inquiry has been received. I'll get back to you soon.")
      } else {
        window.location.href = inquiryMailto(siteConfig.email, result.inquiry)
        setNotice('Your email app should open with your inquiry ready to send.')
      }
    })
  }

  return (
    <form
      id="inquiry"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-border bg-card p-6 md:p-10"
      aria-labelledby="inquiry-title"
    >
      <h3 id="inquiry-title" className="text-xl font-semibold">
        Project inquiry
      </h3>
      <p className="mt-1 text-muted-foreground">Tell me a little about your video.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <Input id="name" name="name" autoComplete="name" placeholder="Jane Doe" className={fieldClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} required />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="jane@example.com" className={fieldClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} required />
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {projectTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setProjectType(type)}
              aria-pressed={projectType === type}
              className={cn(
                'rounded-full border px-4 py-2 text-sm transition-colors',
                projectType === type
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:text-foreground',
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <Field id="message" label="Project details" error={errors.message}>
          <Textarea
            id="message"
            name="message"
            rows={5}
            placeholder="What's the story, where will it be published, and when do you need it?"
            className="min-h-32 rounded-lg border-border bg-background px-4 py-3 text-base placeholder:text-muted-foreground/60 focus-visible:border-primary focus-visible:ring-primary/30"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
            required
          />
        </Field>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending ? 'Sending…' : 'Send Inquiry'}
          <Send className="size-4" aria-hidden="true" />
        </button>
        <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
          {notice ? (
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-primary" aria-hidden="true" />
              {notice}
            </span>
          ) : null}
        </p>
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
