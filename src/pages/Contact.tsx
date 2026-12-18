import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSiteData } from '@/context/SiteData'
import { submitMessage, type SubmitResult } from '@/lib/inquiries'
import { track } from '@/lib/analytics'
import { breadcrumbLd, Seo } from '@/lib/seo'
import { company } from '@/lib/site'
import { Crumbs } from '@/components/layout/Crumbs'

export function Contact() {
  const site = useSiteData()
  const [form, setForm] = useState({ fullName: '', organization: '', email: '', phone: '', message: '', consent: false, companyWebsite: '' })
  const [error, setError] = useState('')
  const [result, setResult] = useState<SubmitResult | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (form.fullName.trim().length < 2 || !form.email.includes('@') || form.phone.replace(/\D/g, '').length < 6 || form.message.trim().length < 10 || !form.consent) {
      setError('Enter your name, email, telephone, a short message, and consent.')
      return
    }
    setError('')
    setPending(true)
    const response = await submitMessage(form)
    setPending(false)
    setResult(response)
    if (response.ok) track('contact_form')
  }

  return (
    <section className="bg-white pt-28">
      <Seo
        title="Contact Kapongo Energy Corporation Limited"
        description="Call, email or write to Kapongo Energy Corporation Limited about an electrical engineering project in Tanzania."
        path="/contact"
        jsonLd={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]) }}
      />
      <div className="wrap grid gap-14 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <h1 className="display mt-8 text-[clamp(2.6rem,5vw,4.6rem)] text-navy">Great Projects Begin With a Conversation.</h1>
          <dl className="mt-8 space-y-5">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">Company</dt>
              <dd>{company.legalName}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">Telephone</dt>
              <dd><a href={site.phoneLink} onClick={() => track('telephone_click')}>{site.phone}</a></dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">Email</dt>
              <dd><a href={site.emailLink} onClick={() => track('email_click')}>{site.email}</a></dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">Website</dt>
              <dd>{company.website}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={site.phoneLink} onClick={() => track('telephone_click')}>Call Now</a>
            <a className="btn btn-line" href={site.emailLink} onClick={() => track('email_click')}>Send Email</a>
            <Link className="btn btn-line" to="/quote">Request a Quote</Link>
            {site.profileUrl ? (
              <a className="btn btn-line" href={site.profileUrl} onClick={() => track('profile_download')}>Download Company Profile</a>
            ) : (
              <Link className="btn btn-line" to="/company-profile" onClick={() => track('profile_download')}>Download Company Profile</Link>
            )}
          </div>
        </div>
        <form className="lg:col-span-6 lg:col-start-7" onSubmit={(event) => void onSubmit(event)} noValidate>
          <h2 className="font-display text-3xl text-navy">Write to us</h2>
          {result?.ok ? (
            <p className="mt-6" role="status">{result.message}</p>
          ) : (
            <div className="mt-6 grid gap-5">
              <label className="field"><span>Full name</span><input value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} /></label>
              <label className="field"><span>Organisation, optional</span><input value={form.organization} onChange={(event) => setForm({ ...form, organization: event.target.value })} /></label>
              <label className="field"><span>Email</span><input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
              <label className="field"><span>Telephone</span><input type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label>
              <label className="field"><span>Message</span><textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} /></label>
              <label className="flex gap-3 text-sm">
                <input type="checkbox" checked={form.consent} onChange={(event) => setForm({ ...form, consent: event.target.checked })} />
                I agree that Kapongo Energy may store this message and reply to it.
              </label>
              <label className="absolute left-[-9999px]" aria-hidden="true">
                Website
                <input tabIndex={-1} value={form.companyWebsite} onChange={(event) => setForm({ ...form, companyWebsite: event.target.value })} />
              </label>
              {error && <p role="alert" className="text-[#7a2e2e]">{error}</p>}
              {result && !result.ok && <p role="alert" className="text-[#7a2e2e]">{result.message}</p>}
              <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? 'Sending' : 'Send message'}</button>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
