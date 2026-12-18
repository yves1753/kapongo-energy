import { useRef, useState } from 'react'
import { services } from '@/data/content'
import { Crumbs } from '@/components/layout/Crumbs'
import { readFileAsBase64, submitInquiry, type SubmitResult } from '@/lib/inquiries'
import { breadcrumbLd, Seo } from '@/lib/seo'
import { track } from '@/lib/analytics'

const serviceOptions = [
  ...services.map((service) => service.title),
  'General Engineering Inquiry',
]
const projectTypes = [
  'Rural electrification',
  'Power distribution',
  'Building electrical installation',
  'Industrial electrical installation',
  'Maintenance or repair',
  'Other',
]

type Draft = {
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
}

const empty: Draft = {
  service: '',
  projectName: '',
  projectLocation: '',
  projectDescription: '',
  projectType: '',
  commencementDate: '',
  budgetRange: '',
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  contactMethod: 'email',
  consent: false,
  companyWebsite: '',
}

export function Quote() {
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<Draft>(empty)
  const [errors, setErrors] = useState<string[]>([])
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<SubmitResult | null>(null)
  const [pending, setPending] = useState(false)
  const started = useRef(Date.now())

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  function validate(index: number) {
    const next: string[] = []
    if (index === 0 && !draft.service) next.push('Select a service.')
    if (index === 1) {
      if (draft.projectName.trim().length < 2) next.push('Enter the project name.')
      if (draft.projectLocation.trim().length < 2) next.push('Enter the project location.')
      if (draft.projectDescription.trim().length < 10) next.push('Describe the project in at least a short paragraph.')
      if (!draft.projectType) next.push('Select a project type.')
      if (!draft.commencementDate) next.push('Enter an expected commencement date. An approximate date is enough.')
      if (file && file.size > 4 * 1024 * 1024) next.push('The attachment must be 4 MB or smaller.')
      if (file && !['application/pdf', 'image/png', 'image/jpeg', 'image/webp'].includes(file.type)) next.push('Attach a PDF, PNG, JPEG or WebP file, or email another format.')
    }
    if (index === 2) {
      if (draft.fullName.trim().length < 2) next.push('Enter your name.')
      if (draft.organization.trim().length < 2) next.push('Enter your organisation, or your own name if you are a private client.')
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) next.push('Enter a valid email address.')
      if (draft.phone.replace(/\D/g, '').length < 6) next.push('Enter a telephone number.')
      if (!draft.consent) next.push('Consent is required before the inquiry can be stored.')
    }
    setErrors(next)
    return next.length === 0
  }

  async function submit() {
    if (pending) return
    if (Date.now() - started.current < 1500) {
      setErrors(['The form was submitted too quickly to be accepted.'])
      return
    }
    if (!validate(0) || !validate(1) || !validate(2)) return
    setPending(true)
    setResult(null)
    let attachment: { filename: string; contentType: string; base64: string } | undefined
    if (file) {
      attachment = { filename: file.name, contentType: file.type, base64: await readFileAsBase64(file) }
    }
    const response = await submitInquiry({ ...draft, attachment })
    setPending(false)
    setResult(response)
    if (response.ok) track('quote_request')
  }

  if (result?.ok) {
    return (
      <section className="wrap py-32">
        <Seo title="Request a Quote | Kapongo Energy" description="Submit a project inquiry to Kapongo Energy Corporation Limited." path="/quote" />
        <p className="eyebrow text-eng">Inquiry received</p>
        <h1 className="display mt-4 text-5xl text-navy">Reference {result.reference}</h1>
        <p className="mt-4 max-w-2xl" role="status">{result.message}</p>
        <button type="button" className="btn btn-line mt-8" onClick={() => { setResult(null); setDraft(empty); setFile(null); setStep(0) }}>
          Start another inquiry
        </button>
      </section>
    )
  }

  return (
    <section className="bg-paper pt-28">
      <Seo
        title="Request a Quote | Kapongo Energy"
        description="Tell Kapongo Energy about your electrical installation, distribution or maintenance project."
        path="/quote"
        jsonLd={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Request a quote', path: '/quote' }]) }}
      />
      <div className="wrap pb-20">
        <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Request a quote' }]} />
        <h1 className="display mt-8 max-w-4xl text-[clamp(2.8rem,6vw,5.2rem)] text-navy">Let’s Power Your Next Project.</h1>
        <p className="mt-4 max-w-2xl text-ink-soft">Tell us about your project and discover how our engineering expertise can support your objectives.</p>
        <ol className="mt-8 flex flex-wrap gap-4" aria-label="Inquiry steps">
          {['Service', 'Project', 'Contact', 'Review'].map((label, index) => (
            <li key={label} className={`font-mono text-[11px] uppercase tracking-[0.14em] ${index === step ? 'text-eng' : 'text-ink-soft'}`}>
              0{index + 1} {label}
            </li>
          ))}
        </ol>
        {errors.length > 0 && (
          <div role="alert" className="mt-6 border-l-2 border-[#7a2e2e] pl-4 text-sm text-[#7a2e2e]">
            {errors.map((error) => <p key={error}>{error}</p>)}
          </div>
        )}
        {step === 0 && (
          <fieldset className="mt-8 grid gap-3 md:grid-cols-2">
            <legend className="sr-only">Select a service</legend>
            {serviceOptions.map((option) => (
              <label key={option} className={`cursor-pointer border p-5 ${draft.service === option ? 'border-eng bg-white' : 'border-navy/20'}`}>
                <input className="sr-only" type="radio" name="service" checked={draft.service === option} onChange={() => update('service', option)} />
                <span className="font-display text-2xl text-navy">{option}</span>
              </label>
            ))}
          </fieldset>
        )}
        {step === 1 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <label className="field"><span>Project name</span><input value={draft.projectName} onChange={(event) => update('projectName', event.target.value)} maxLength={180} /></label>
            <label className="field"><span>Project location</span><input value={draft.projectLocation} onChange={(event) => update('projectLocation', event.target.value)} maxLength={180} /></label>
            <label className="field md:col-span-2"><span>Project description</span><textarea value={draft.projectDescription} onChange={(event) => update('projectDescription', event.target.value)} maxLength={5000} /></label>
            <label className="field"><span>Project type</span>
              <select value={draft.projectType} onChange={(event) => update('projectType', event.target.value)}>
                <option value="">Select</option>
                {projectTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>
            <label className="field"><span>Expected commencement</span><input type="date" value={draft.commencementDate} onChange={(event) => update('commencementDate', event.target.value)} /></label>
            <label className="field"><span>Estimated budget range, optional</span><input value={draft.budgetRange} onChange={(event) => update('budgetRange', event.target.value)} maxLength={80} /></label>
            <label className="field"><span>Supporting document, optional</span><input type="file" accept="application/pdf,image/png,image/jpeg,image/webp" onChange={(event) => setFile(event.target.files?.[0] ?? null)} /></label>
          </div>
        )}
        {step === 2 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <label className="field"><span>Full name</span><input autoComplete="name" value={draft.fullName} onChange={(event) => update('fullName', event.target.value)} /></label>
            <label className="field"><span>Company or organization</span><input autoComplete="organization" value={draft.organization} onChange={(event) => update('organization', event.target.value)} /></label>
            <label className="field"><span>Email address</span><input type="email" autoComplete="email" value={draft.email} onChange={(event) => update('email', event.target.value)} /></label>
            <label className="field"><span>Phone number</span><input type="tel" autoComplete="tel" value={draft.phone} onChange={(event) => update('phone', event.target.value)} /></label>
            <label className="field"><span>Preferred contact method</span>
              <select value={draft.contactMethod} onChange={(event) => update('contactMethod', event.target.value as Draft['contactMethod'])}>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="either">Either</option>
              </select>
            </label>
            <label className="flex items-start gap-3 md:col-span-2">
              <input type="checkbox" checked={draft.consent} onChange={(event) => update('consent', event.target.checked)} />
              <span>I agree that Kapongo Energy Corporation Limited may store this inquiry and contact me about the project.</span>
            </label>
            <label className="absolute left-[-9999px]" aria-hidden="true">
              Website
              <input tabIndex={-1} autoComplete="off" value={draft.companyWebsite} onChange={(event) => update('companyWebsite', event.target.value)} />
            </label>
          </div>
        )}
        {step === 3 && (
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {([
              ['Service', draft.service],
              ['Project', draft.projectName],
              ['Location', draft.projectLocation],
              ['Type', draft.projectType],
              ['Commencement', draft.commencementDate],
              ['Budget', draft.budgetRange || 'Not stated'],
              ['Name', draft.fullName],
              ['Organisation', draft.organization],
              ['Email', draft.email],
              ['Phone', draft.phone],
              ['Contact method', draft.contactMethod],
              ['Attachment', file ? file.name : 'None'],
            ] as const).map(([label, value]) => (
              <div key={label} className="border-t border-navy/15 pt-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div className="md:col-span-2 border-t border-navy/15 pt-3">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">Description</dt>
              <dd>{draft.projectDescription}</dd>
            </div>
          </dl>
        )}
        {result && !result.ok && <p role="alert" className="mt-6 max-w-2xl text-[#7a2e2e]">{result.message}</p>}
        <div className="mt-10 flex flex-wrap gap-3">
          {step > 0 && <button type="button" className="btn btn-line" onClick={() => setStep((value) => value - 1)}>Back</button>}
          {step < 3 && (
            <button type="button" className="btn btn-primary" onClick={() => { if (validate(step)) setStep((value) => value + 1) }}>
              Continue
            </button>
          )}
          {step === 3 && (
            <button type="button" className="btn btn-primary" disabled={pending} onClick={() => void submit()}>
              {pending ? 'Submitting' : 'Submit inquiry'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
