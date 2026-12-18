import { Link } from 'react-router-dom'
import { Picture } from '@/components/ui/Photo'
import { Magnetic } from '@/components/ui/Magnetic'

const links = [
  ['Power Distribution', '/services/power-distribution'],
  ['Transformer Infrastructure', '/services/power-distribution'],
  ['Industrial Electrical Systems', '/services/building-industrial'],
  ['Community Electrification', '/services/power-distribution'],
] as const

export function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-ink text-paper" aria-label="Introduction">
      <Picture id="conductor-stringing" priority hd className="h-full w-full object-cover object-[center_35%]" sizes="100vw" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[min(760px,62%)] bg-gradient-to-r from-ink via-ink/75 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/80 to-transparent" />
      <div className="pointer-events-none relative z-10 flex h-full items-end px-6 pb-16 md:px-16 md:pb-20">
        <div className="pointer-events-auto max-w-xl">
          <p className="eyebrow text-volt">Electrical Engineering & Infrastructure</p>
          <h1 className="display mt-4 max-w-[12ch] text-[clamp(2.7rem,5.6vw,5.6rem)] text-white">
            POWERING PROGRESS. ENGINEERING THE FUTURE.
          </h1>
          <p className="mt-6 max-w-md text-base text-paper/85">
            Delivering reliable electrical engineering, power distribution and infrastructure solutions that empower industries, businesses and communities across Tanzania.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Link to="/services" className="btn btn-primary">Explore Our Services</Link>
            </Magnetic>
            <Link to="/projects" className="btn btn-line">Discover Our Projects</Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2 md:hidden">
            {links.map(([label, to]) => (
              <Link key={label} to={to} className="tech-tag">{label}</Link>
            ))}
          </div>
        </div>
      </div>
      <a href="#credibility" className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/80">
        <span>Scroll</span>
        <span className="block h-10 w-px bg-volt" />
      </a>
      <p className="sr-only">
        Field photograph of electricians installing a pole-mounted transformer and overhead conductor beside a crane truck.
      </p>
    </section>
  )
}
