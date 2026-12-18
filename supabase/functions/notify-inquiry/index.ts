import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ accepted: false }, 405)

  const payload = await req.json().catch(() => null)
  if (!payload || payload.companyWebsite) return json({ accepted: false }, 400)
  if (payload.consent !== true) return json({ accepted: false, error: 'Consent is required.' }, 422)

  const supabase = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '')
  const reference = typeof payload.reference === 'string' ? payload.reference : crypto.randomUUID()

  if (payload.kind === 'message') {
    const { error } = await supabase.from('kapongo_messages').insert({
      reference,
      full_name: payload.fullName,
      organization: payload.organization || null,
      email: payload.email,
      phone: payload.phone,
      message: payload.message,
      consent: true,
    })
    if (error && error.code !== '23505') return json({ accepted: false, error: error.message }, 422)
  } else {
    const { error } = await supabase.from('kapongo_inquiries').insert({
      reference,
      service: payload.service,
      project_name: payload.projectName,
      project_location: payload.projectLocation,
      project_description: payload.projectDescription,
      project_type: payload.projectType,
      commencement_date: payload.commencementDate || null,
      budget_range: payload.budgetRange || null,
      full_name: payload.fullName,
      organization: payload.organization,
      email: payload.email,
      phone: payload.phone,
      contact_method: payload.contactMethod,
      consent: true,
    })
    if (error && error.code !== '23505') return json({ accepted: false, error: error.message }, 422)
  }

  let attachmentStored = false
  const file = payload.attachment
  if (file?.base64 && file?.filename && payload.kind !== 'message') {
    const bytes = Uint8Array.from(atob(file.base64), (char) => char.charCodeAt(0))
    if (bytes.byteLength <= 4 * 1024 * 1024) {
      const safeName = String(file.filename).replace(/[^a-zA-Z0-9._-]/g, '_')
      const path = `${reference}/${safeName}`
      const upload = await supabase.storage.from('kapongo-private').upload(path, bytes, {
        contentType: file.contentType || 'application/octet-stream',
        upsert: true,
      })
      if (!upload.error) {
        attachmentStored = true
        await supabase.from('kapongo_inquiries').update({ attachment_path: path }).eq('reference', reference)
      }
    }
  }

  let emailed = false
  const resendKey = Deno.env.get('RESEND_API_KEY')
  const from = Deno.env.get('INQUIRY_FROM_EMAIL')
  const to = Deno.env.get('INQUIRY_TO_EMAIL') || 'kapongoenergcorp@gmail.com'
  if (resendKey && from) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Kapongo inquiry ${reference}`,
        text: `A website inquiry was stored with reference ${reference}. Sign in to the staff page to read it.`,
      }),
    })
    emailed = response.ok
  }

  return json({ accepted: true, reference, emailed, attachmentStored })
})
