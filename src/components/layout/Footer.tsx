import { Link } from 'react-router-dom'
import { services } from '@/data/content'
import { Logo } from '@/components/brand/Logo'
import { useSiteData } from '@/context/SiteData'
import { track } from '@/lib/analytics'
import { company } from '@/lib/site'

export function Footer() {
  const site = useSiteData()
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-50" viewBox="0 0 1200 640" aria-hidden="true">
        <path
          d="M40 120 H360 L430 60 H760 L820 140 H1160 M80 300 H300 L360 250 H700 M120 460 H420 L490 400 H900 L960 470 H1160"
          fill="none"
          stroke="#2178B5"
          strokeWidth="1.2"
          className="energy-dash"
        />
      </svg>
      <div className="wrap relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/75">{company.description}</p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-volt">{company.slogan}</p>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow text-steel">Navigate</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ['Home', '/'],
              ['About', '/about'],
              ['Projects', '/projects'],
              ['HSE & Quality', '/hse'],
              ['Contact', '/contact'],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="hover:text-volt">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow text-steel">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.path}>
                <Link to={service.path} className="hover:text-volt">{service.nav}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow text-steel">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={site.phoneLink} onClick={() => track('telephone_click')}>{site.phone}</a>
            </li>
            <li>
              <a href={site.emailLink} onClick={() => track('email_click')}>{site.email}</a>
            </li>
            <li>
              <Link to="/credentials">Corporate credentials</Link>
            </li>
            <li>
              {site.profileUrl ? (
                <a href={site.profileUrl} onClick={() => track('profile_download')}>Company profile</a>
              ) : (
                <Link to="/company-profile" onClick={() => track('profile_download')}>Company profile</Link>
              )}
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap relative flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-5 text-xs text-paper/60">
        <p>© {year} {company.legalName}</p>
        <p className="flex gap-4">
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms of use</Link>
        </p>
      </div>
      <p className="relative overflow-hidden px-4 pb-2 text-center font-display text-[clamp(3.2rem,13vw,10rem)] leading-none tracking-tight text-white/10">
        POWERING PROGRESS.
      </p>
    </footer>
  )
}
