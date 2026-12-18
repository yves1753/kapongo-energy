import { Link } from 'react-router-dom'
import { company } from '@/lib/site'
import { milestones, projects, services, team } from '@/data/content'
import { Crumbs } from '@/components/layout/Crumbs'
import { Seo } from '@/lib/seo'

export function CompanyProfile() {
  return (
    <article className="bg-white pt-28">
      <Seo
        title="Company Profile | Kapongo Energy Corporation Limited"
        description="Printable company profile for Kapongo Energy Corporation Limited, based on the supplied corporate record."
        path="/company-profile"
      />
      <div className="wrap pb-20">
        <div className="no-print">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Company profile' }]} />
          <button type="button" className="btn btn-primary mt-6" onClick={() => window.print()}>Print or save as PDF</button>
        </div>
        <header className="mt-10 border-b border-navy pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-eng">Company profile</p>
          <h1 className="mt-3 font-display text-4xl text-navy">{company.legalName}</h1>
          <p className="mt-2">{company.slogan}</p>
          <p>{company.secondarySlogan}</p>
        </header>
        <section className="mt-8 max-w-3xl">
          <p>{company.description}</p>
          <p className="mt-4">Established in {company.established}. {company.philosophy}</p>
          <p className="mt-4">Telephone {company.phone}. Email {company.email}. Website {company.website}.</p>
          <p className="mt-4">Certificate of incorporation No. 131777. CRB Electrical Works Contractor, Class II, Local, registration E2/159/07/2026. Tax identification number 132-510-725.</p>
        </section>
        <section className="mt-10">
          <h2 className="font-display text-2xl text-navy">Services</h2>
          <ul className="mt-3 list-disc pl-5">
            {services.map((service) => <li key={service.id}>{service.title}</li>)}
          </ul>
        </section>
        <section className="mt-10">
          <h2 className="font-display text-2xl text-navy">Recorded projects</h2>
          {projects.map((project) => (
            <p key={project.slug} className="mt-4">
              <strong>{project.title}</strong> — {project.location}. Client: {project.client}. Main contractor: {project.mainContractor}. Completion: {project.completion}. {project.scope}
            </p>
          ))}
        </section>
        <section className="mt-10">
          <h2 className="font-display text-2xl text-navy">Core team</h2>
          <ul className="mt-3">
            {team.map((person) => <li key={person.name}>{person.name} — {person.role}</li>)}
          </ul>
        </section>
        <section className="mt-10">
          <h2 className="font-display text-2xl text-navy">Milestones</h2>
          <ul className="mt-3">
            {milestones.map((item) => <li key={item.year}>{item.year}: {item.text}</li>)}
          </ul>
        </section>
      </div>
    </article>
  )
}

export function Privacy() {
  return (
    <article className="wrap py-28">
      <Seo title="Privacy Policy | Kapongo Energy" description="How Kapongo Energy Corporation Limited handles inquiries, messages and optional visit measurement." path="/privacy" />
      <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy' }]} />
      <h1 className="display mt-8 text-5xl text-navy">Privacy policy</h1>
      <div className="mt-6 max-w-3xl space-y-4 text-ink-soft">
        <p>Kapongo Energy Corporation Limited uses the details you submit in a project inquiry or contact message to reply and to keep a record of the discussion. The fields are your name, organisation, email, telephone, project information and any file the upload service accepts.</p>
        <p>Inquiry records are stored in the company’s database when that service is configured. They are not sold. Access is limited to authorised staff. A notification email is sent only when the mail service is configured.</p>
        <p>Optional visit measurement runs only after you allow it, and only if a measurement identifier has been configured. Declining does not limit the website.</p>
        <p>To ask about a record you submitted, email {company.email} or call {company.phone} and quote your reference number.</p>
      </div>
    </article>
  )
}

export function Terms() {
  return (
    <article className="wrap py-28">
      <Seo title="Terms of Use | Kapongo Energy" description="Terms for using the Kapongo Energy Corporation Limited website." path="/terms" />
      <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms' }]} />
      <h1 className="display mt-8 text-5xl text-navy">Terms of use</h1>
      <div className="mt-6 max-w-3xl space-y-4 text-ink-soft">
        <p>This website presents Kapongo Energy Corporation Limited and the project information recorded in its company profile. It is an introduction, not a tender, an offer or a contract.</p>
        <p>Three-dimensional scenes are conceptual illustrations of electrical infrastructure. They are not construction drawings, protection settings or instructions for working on electrical equipment.</p>
        <p>Project photographs show the company’s fieldwork. A photograph is not a verified view of a named contract unless the caption says so. Where another organisation is the main contractor, Kapongo does not describe itself as that contractor.</p>
        <p>These terms are intended to be read under the laws of the United Republic of Tanzania. For a project enquiry, use the quote form, {company.email} or {company.phone}.</p>
        <p><Link to="/privacy" className="text-eng">Privacy policy</Link></p>
      </div>
    </article>
  )
}

export function NotFound() {
  return (
    <section className="wrap py-32">
      <Seo title="Page not found | Kapongo Energy" description="This page is not part of the Kapongo Energy website." path="/404" noindex />
      <h1 className="display text-5xl text-navy">This page is not on the drawing.</h1>
      <Link to="/" className="btn btn-primary mt-8">Return home</Link>
    </section>
  )
}
