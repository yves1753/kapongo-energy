import { supabase } from './supabase'

export type InquiryInput = {
  service: string
  projectName: string
  projectLocation: string
  projectDescription: string
  projectType: string
  commencementDate: string
  budgetRange: string
  fullName: string
  organization: string
  email: string
  phone: string
  contactMethod: 'email' | 'phone' | 'either'
  consent: boolean
  companyWebsite: string
  attachment?: { filename: string; contentType: string; base64: string }
}

export type MessageInput = {
  fullName: string
  organization: string
  email: string
  phone: string
  message: string
  consent: boolean
  companyWebsite: string
}

export type SubmitResult = {
  ok: boolean
  reference?: string
  emailed?: boolean
  attachmentStored?: boolean
  message: string
}

function reference() {
  const now = new Date()
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`
  const suffix = crypto.randomUUID().slice(0, 4).toUpperCase()
  return `KEC-${stamp}-${suffix}`
}

function unavailable(kind: 'inquiry' | 'message'): SubmitResult {
  return {
    ok: false,
    message:
      kind === 'inquiry'
        ? 'This inquiry was not submitted. The secure inquiry service is not configured yet. Please call or email the company, and keep a copy of what you entered.'
        : 'This message was not submitted. The secure contact service is not configured yet. Please call or email the company.',
  }
}

export async function submitInquiry(input: InquiryInput): Promise<SubmitResult> {
  if (input.companyWebsite) return { ok: false, message: 'The inquiry could not be submitted.' }
  if (!supabase) return unavailable('inquiry')

  const ref = reference()
  const { data, error } = await supabase.functions.invoke('notify-inquiry', {
    body: { kind: 'inquiry', reference: ref, ...input },
  })

  if (!error && data && typeof data === 'object' && 'reference' in data && data.accepted !== false) {
    const payload = data as { reference: string; emailed?: boolean; attachmentStored?: boolean }
    return {
      ok: true,
      reference: payload.reference,
      emailed: Boolean(payload.emailed),
      attachmentStored: Boolean(payload.attachmentStored),
      message: payload.emailed
        ? `Your inquiry is recorded as ${payload.reference}. A notification was sent to Kapongo Energy.`
        : `Your inquiry is recorded as ${payload.reference}. Email delivery was not confirmed. Please keep this reference and call the company if the matter is urgent.`,
    }
  }

  const status = error && 'context' in error ? (error.context as Response | undefined)?.status : undefined
  if (status && status < 500 && status !== 404) {
    return { ok: false, message: 'The inquiry was not accepted. Check the details and try again.' }
  }

  const { error: insertError } = await supabase.from('kapongo_inquiries').insert({
    reference: ref,
    service: input.service,
    project_name: input.projectName,
    project_location: input.projectLocation,
    project_description: input.projectDescription,
    project_type: input.projectType,
    commencement_date: input.commencementDate || null,
    budget_range: input.budgetRange || null,
    full_name: input.fullName,
    organization: input.organization,
    email: input.email,
    phone: input.phone,
    contact_method: input.contactMethod,
    consent: input.consent,
  })

  if (insertError && insertError.code !== '23505') {
    return { ok: false, message: 'The inquiry was not accepted by the server. Nothing was confirmed as stored. Please call or email the company.' }
  }

  return {
    ok: true,
    reference: ref,
    emailed: false,
    attachmentStored: false,
    message: input.attachment
      ? `Your inquiry is recorded as ${ref}. The attachment was not stored and email delivery was not confirmed. Please email the document to the company and quote this reference.`
      : `Your inquiry is recorded as ${ref}. Email delivery was not confirmed. Please keep this reference.`,
  }
}

export async function submitMessage(input: MessageInput): Promise<SubmitResult> {
  if (input.companyWebsite) return { ok: false, message: 'The message could not be submitted.' }
  if (!supabase) return unavailable('message')
  const ref = reference()
  const { data, error } = await supabase.functions.invoke('notify-inquiry', {
    body: { kind: 'message', reference: ref, ...input },
  })
  if (!error && data && typeof data === 'object' && 'reference' in data && data.accepted !== false) {
    const payload = data as { reference: string; emailed?: boolean }
    return {
      ok: true,
      reference: payload.reference,
      emailed: Boolean(payload.emailed),
      message: `Your message is recorded as ${payload.reference}.`,
    }
  }
  const { error: insertError } = await supabase.from('kapongo_messages').insert({
    reference: ref,
    full_name: input.fullName,
    organization: input.organization || null,
    email: input.email,
    phone: input.phone,
    message: input.message,
    consent: input.consent,
  })
  if (insertError && insertError.code !== '23505') {
    return { ok: false, message: 'The message was not accepted by the server. Please call or email the company.' }
  }
  return {
    ok: true,
    reference: ref,
    emailed: false,
    message: `Your message is recorded as ${ref}. Email delivery was not confirmed.`,
  }
}

export function readFileAsBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const value = String(reader.result ?? '')
      resolve(value.includes(',') ? value.split(',')[1] : value)
    }
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}
