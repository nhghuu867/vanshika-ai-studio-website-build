export const projectTypes = [
  'AI Video Editing',
  'YouTube Shorts & Reels',
  'Cinematic Storytelling',
  'AI Promotional Video',
  'AI Voiceover',
  'Social Media Content',
  'Something else',
] as const

export type Inquiry = {
  name: string
  email: string
  projectType: (typeof projectTypes)[number]
  message: string
}

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function parseInquiry(data: FormData): { inquiry?: Inquiry; errors: InquiryErrors } {
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const projectType = String(data.get('projectType') ?? '')
  const message = String(data.get('message') ?? '').trim()
  const errors: InquiryErrors = {}

  if (name.length < 2 || name.length > 100) errors.name = 'Please enter your name.'
  if (!EMAIL_PATTERN.test(email) || email.length > 200) errors.email = 'Please enter a valid email address.'
  if (!projectTypes.includes(projectType as Inquiry['projectType'])) errors.projectType = 'Please choose a project type.'
  if (message.length < 10 || message.length > 3000)
    errors.message = 'Please share a few details (10 to 3000 characters).'

  if (Object.keys(errors).length > 0) return { errors }
  return { inquiry: { name, email, projectType: projectType as Inquiry['projectType'], message }, errors }
}

export function inquiryMailto(to: string, inquiry: Inquiry) {
  const subject = `Project inquiry: ${inquiry.projectType}`
  const body = [`Name: ${inquiry.name}`, `Email: ${inquiry.email}`, `Project: ${inquiry.projectType}`, '', inquiry.message].join(
    '\n',
  )
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
