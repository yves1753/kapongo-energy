import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { Intro } from '@/components/layout/Intro'
import { SiteDataProvider } from '@/context/SiteData'
import { analyticsConfigured, loadAnalytics, track } from '@/lib/analytics'
import { Home } from '@/pages/Home'
import { About } from '@/pages/About'
import { Services } from '@/pages/Services'
import { ServiceView } from '@/pages/ServiceView'
import { ProjectDetail, Projects } from '@/pages/Projects'
import { Hse } from '@/pages/Hse'
import { Credentials } from '@/pages/Credentials'
import { Team } from '@/pages/Team'
import { Contact } from '@/pages/Contact'
import { Quote } from '@/pages/Quote'
import { CompanyProfile, NotFound, Privacy, Terms } from '@/pages/Legal'
import { Admin } from '@/pages/Admin'

export function App() {
  const location = useLocation()
  const [intro, setIntro] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    if (window.location.pathname.startsWith('/admin')) return false
    return sessionStorage.getItem('kapongo-intro') !== '1'
  })
  const [consent, setConsent] = useState<string | null>(() => localStorage.getItem('kapongo-consent'))

  useEffect(() => {
    window.scrollTo(0, 0)
    track('page_view', { path: location.pathname })
  }, [location.pathname])

  useEffect(() => {
    if (consent === 'granted') loadAnalytics()
  }, [consent])

  return (
    <SiteDataProvider>
      <a className="skip" href="#main">Skip to content</a>
      {intro && <Intro onDone={() => setIntro(false)} />}
      <Nav />
      <main id="main">
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/building-industrial" element={<ServiceView id="building" />} />
          <Route path="services/power-distribution" element={<ServiceView id="distribution" />} />
          <Route path="services/maintenance" element={<ServiceView id="maintenance" />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectRoute />} />
          <Route path="hse" element={<Hse />} />
          <Route path="credentials" element={<Credentials />} />
          <Route path="team" element={<Team />} />
          <Route path="contact" element={<Contact />} />
          <Route path="quote" element={<Quote />} />
          <Route path="company-profile" element={<CompanyProfile />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {analyticsConfigured() && !consent && (
        <div className="no-print fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-navy text-paper">
          <div className="wrap flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
            <p className="max-w-3xl text-sm">Visit measurement stays off until you allow it. The website works fully if you decline.</p>
            <div className="flex gap-2">
              <button type="button" className="btn btn-paper" onClick={() => { localStorage.setItem('kapongo-consent', 'granted'); setConsent('granted') }}>Allow</button>
              <button type="button" className="btn btn-line" onClick={() => { localStorage.setItem('kapongo-consent', 'denied'); setConsent('denied') }}>Decline</button>
            </div>
          </div>
        </div>
      )}
    </SiteDataProvider>
  )
}

function ProjectRoute() {
  const { pathname } = useLocation()
  const slug = pathname.split('/').pop()
  return <ProjectDetail slug={slug} />
}
