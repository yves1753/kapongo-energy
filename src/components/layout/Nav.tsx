import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { services } from '@/data/content'
import { Logo } from '@/components/brand/Logo'
import { Magnetic } from '@/components/ui/Magnetic'

const aboutLinks = [
  { label: 'Our Company', to: '/about' },
  { label: 'Corporate Credentials', to: '/credentials' },
  { label: 'Our Team', to: '/team' },
]

const serviceLinks = [{ label: 'All Services', to: '/services' }, ...services.map((service) => ({ label: service.nav, to: service.path }))]

function Item({ to, children }: { to: string; children: string }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) => `text-[12px] tracking-[0.16em] ${isActive ? 'text-volt' : 'text-paper hover:text-volt'}`}
    >
      {children}
    </NavLink>
  )
}

export function Nav() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const homeTop = pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`no-print fixed inset-x-0 top-0 z-40 transition-colors ${homeTop ? 'bg-transparent' : 'bg-navy'}`}>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <Item to="/">Home</Item>
          <div className="group relative">
            <Item to="/about">About</Item>
            <div className="invisible absolute left-0 top-full z-20 min-w-64 border border-white/15 bg-navy py-2 group-focus-within:visible group-hover:visible">
              {aboutLinks.map((link) => (
                <Link key={link.to} to={link.to} className="block px-4 py-2 text-sm text-paper hover:text-volt">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="group relative">
            <Item to="/services">Services</Item>
            <div className="invisible absolute left-0 top-full z-20 min-w-80 border border-white/15 bg-navy py-2 group-focus-within:visible group-hover:visible">
              {serviceLinks.map((link) => (
                <Link key={link.to + link.label} to={link.to} className="block px-4 py-2 text-sm text-paper hover:text-volt">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <Item to="/projects">Projects</Item>
          <Item to="/hse">HSE & Quality</Item>
          <Item to="/contact">Contact</Item>
        </nav>
        <div className="flex items-center gap-3">
          <Magnetic>
            <Link to="/quote" className="btn btn-primary px-3 sm:px-5">
              <span className="sm:hidden">Quote</span>
              <span className="hidden sm:inline">Request a Quote</span>
            </Link>
          </Magnetic>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-paper/40 text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <span className="block h-px w-5 bg-paper" />
              <span className="block h-px w-5 bg-paper" />
              <span className="block h-px w-5 bg-volt" />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 bg-ink text-paper lg:hidden">
          <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-40" viewBox="0 0 400 800" aria-hidden="true">
            <path d="M-20 180 H180 L230 120 H420 M-20 520 H140 L190 470 H420" fill="none" stroke="#2178B5" strokeWidth="1" className="energy-dash" />
          </svg>
          <div className="relative flex h-full flex-col px-6 py-6">
            <div className="flex items-center justify-between">
              <Logo />
              <button type="button" className="btn btn-line" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <nav className="mt-12 flex flex-col gap-5" aria-label="Mobile">
              {[
                ['Home', '/'],
                ['About', '/about'],
                ['Credentials', '/credentials'],
                ['Team', '/team'],
                ['Services', '/services'],
                ['Projects', '/projects'],
                ['HSE & Quality', '/hse'],
                ['Contact', '/contact'],
              ].map(([label, to]) => (
                <Link key={to} to={to} className="font-display text-4xl tracking-tight">
                  {label}
                </Link>
              ))}
              {services.map((service) => (
                <Link key={service.path} to={service.path} className="text-paper/70">
                  {service.nav}
                </Link>
              ))}
            </nav>
            <Link to="/quote" className="btn btn-primary mt-auto">
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
