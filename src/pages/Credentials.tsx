import { Link } from 'react-router-dom'
import { Crumbs } from '@/components/layout/Crumbs'
import { useSiteData } from '@/context/SiteData'
import { track } from '@/lib/analytics'
import { breadcrumbLd, Seo } from '@/lib/seo'

const rows = [
  ['Registered name', 'KAPONGO ENERGY CORPORATION LIMITED'],
  ['Certificate of incorporation', 'No. 131777'],
  ['CRB registration', 'Electrical Works Contractor — Class II, Local'],
  ['CRB registration number', 'E2/159/07/2026'],
  ['Tax identification number', '132-510-725'],
]

export function Credentials() {
  const { profileUrl } = useSiteData()
  return (
    <>
      <Seo
        title="Corporate Credentials | Kapongo Energy Corporation Limited"
        description="Incorporation, CRB Class II electrical contractor registration and tax identification for Kapongo Energy Corporation Limited."
        path="/credentials"
        jsonLd={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Credentials', path: '/credentials' }]) }}
      />
      <article className="bg-paper pt-28">
        <div className="wrap pb-20">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Credentials' }]} />
          <p className="eyebrow mt-8 text-eng">Corporate record</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.8rem,6vw,5.2rem)] text-navy">Built on Trust. Backed by Credentials.</h1>
          <p className="mt-5 max-w-2xl text-ink-soft">Presented in the form of an engineering record. No certificate artwork, stamp or regulator logo is reproduced here.</p>
          <dl className="mt-12 border-y border-navy">
            {rows.map(([label, value]) => (
              <div key={label} className="grid gap-2 border-b border-navy/15 py-5 last:border-b-0 md:grid-cols-[16rem_1fr]">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">{label}</dt>
                <dd className="font-display text-2xl text-navy">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-3xl text-sm text-ink-soft">
            The Contractors Registration Board public register also lists this company for Specialist Electrical works — Class II, Local, registration number SPE2/521/07/2026, under the same company name.
          </p>
          <p className="mt-4 max-w-3xl text-sm text-ink-soft">
            Registration and tax identifiers are published as supplied for this website. Confirm that they should remain public before a production launch. Additional approved certificates can be added by an authorised administrator. None are shown until a file has actually been uploaded.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {profileUrl ? (
              <a className="btn btn-primary" href={profileUrl} onClick={() => track('profile_download')}>Download company profile</a>
            ) : (
              <Link className="btn btn-primary" to="/company-profile" onClick={() => track('profile_download')}>Company profile</Link>
            )}
            <a className="btn btn-line" href="https://www.crb.go.tz/" target="_blank" rel="noreferrer">Contractors Registration Board</a>
          </div>
        </div>
      </article>
    </>
  )
}
