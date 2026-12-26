'use server'

import { type Inquiry, type InquiryErrors, parseInquiry } from '@/lib/inquiries'

export type InquiryResult =
  | { status: 'saved' }
  | { status: 'invalid'; errors: InquiryErrors }
  | { status: 'fallback'; inquiry: Inquiry }

// Storage seam for Neon PostgreSQL + Drizzle. Once Neon is connected, insert into
// the `inquiries` table (scripts/001_create_tables.sql) here and return true.
async function saveInquiry(_inquiry: Inquiry): Promise<boolean> {
  return false
}

export async function submitInquiry(formData: FormData): Promise<InquiryResult> {
  const { inquiry, errors } = parseInquiry(formData)
  if (!inquiry) return { status: 'invalid', errors }

  const saved = await saveInquiry(inquiry)
  return saved ? { status: 'saved' } : { status: 'fallback', inquiry }
}
