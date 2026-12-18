import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { advantages, clients, credibility, mainContractors, processSteps, services, type ServiceId } from '@/data/content'
import { Hero } from '@/components/home/Hero'
import { Figure, Picture } from '@/components/ui/Photo'
import { SceneBoundary } from '@/components/three/SceneBoundary'
import { Magnetic } from '@/components/ui/Magnetic'
import { useSiteData } from '@/context/SiteData'
import { Seo, organizationLd } from '@/lib/seo'
import { useInView, usePrefersReducedMotion, useSectionProgress } from '@/lib/hooks'

const TanzaniaMap = lazy(() => import('@/components/three/TanzaniaMap').then((module) => ({ default: module.TanzaniaMap })))

export function Home() {
  return (
    <>
      <Seo
        title="Kapongo Energy Corporation Limited | Electrical Engineering Tanzania"
        description="Kapongo Energy Corporation Limited delivers reliable electrical installations, power distribution, rural electrification and maintenance solutions across Tanzania."
        path="/"
        jsonLd={{ '@context': 'https://schema.org', ...organizationLd() }}
      />
      <Hero />
      <Credibility />
      <IntroBand />
      <Expertise />
      <Footprint />
      <Process />
      <Advantage />
      <Relationships />
      <Close />
    </>
  )
}

function Credibility() {
  return (
    <section id="credibility" className="bg-paper py-16 md:py-20">
      <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {credibility.map((item, index) => (
          <article key={item.label} className={`reveal reveal-delay-${Math.min(index, 3)} border-t border-navy pt-5`}>
            <p className="display text-4xl text-navy md:text-5xl">{item.value}</p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function IntroBand() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="wrap grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-eng">Who we are</p>
          <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.6rem)] text-navy">Engineering Solutions. Powering Possibilities.</h2>
          <p className="mt-6 text-ink-soft">
            KAPONGO ENERGY CORPORATION LIMITED was established to contribute to the development of electrical infrastructure and deliver reliable engineering solutions that meet the growing needs of the energy, construction, industrial and commercial sectors.
          </p>
          <p className="mt-4 text-ink-soft">
            Through technical expertise, practical experience and professional project delivery, we create long-term value for our clients and the communities we serve.
          </p>
          <Link to="/about" className="btn btn-primary mt-8">Discover Our Company</Link>
        </div>
        <div className="relative lg:col-span-6 lg:col-start-7">
          <div className="absolute -bottom-4 -left-4 hidden h-full w-full border border-eng/40 md:block" />
          <Figure
            id="transformer-crew"
            caption="Fig. 01 — Distribution transformer installation"
            frame="aspect-[4/5]"
          />
          <p className="absolute left-4 top-4 bg-paper px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-navy">Field record</p>
        </div>
      </div>
    </section>
  )
}

function Expertise() {
  const [focus, setFocus] = useState<ServiceId>('building')
  const active = services.find((service) => service.id === focus) ?? services[0]

  return (
    <section id="expertise" className="bg-ink py-20 text-paper md:py-28">
      <div className="wrap">
        <p className="eyebrow text-volt">Our expertise</p>
        <h2 className="display mt-4 max-w-3xl text-[clamp(2.6rem,5vw,4.8rem)]">Powering Every Connection.</h2>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            {services.map((service) => (
              <article key={service.id} className={`border-t py-6 ${focus === service.id ? 'border-volt' : 'border-white/15'}`}>
                <button type="button" className="text-left" onClick={() => setFocus(service.id)} aria-pressed={focus === service.id}>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-volt">SERVICE {service.index}</p>
                  <h3 className="mt-2 font-display text-2xl">{service.headline}</h3>
                </button>
                <p className="mt-3 text-sm text-paper/75">{service.description}</p>
                <ul className="mt-4 grid gap-1 text-sm text-paper/80 sm:grid-cols-2">
                  {service.capabilities.slice(0, 6).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link to={service.path} className="mt-4 inline-block text-sm text-volt">
                  {service.id === 'building' ? 'Explore Electrical Works' : service.id === 'distribution' ? 'Explore Power Distribution' : 'Explore Maintenance Services'}
                </Link>
              </article>
            ))}
          </div>
          <div className="relative order-1 h-[68vh] min-h-[420px] overflow-hidden bg-[#102433] lg:order-2 lg:col-span-7 lg:sticky lg:top-24">
            <Picture id={active.photo} hd className="h-full w-full object-cover" sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-sm text-paper/60">{active.sceneNote}</p>
      </div>
    </section>
  )
}

function Footprint() {
  const { projects } = useSiteData()
  const [selected, setSelected] = useState<string | null>(projects[0]?.slug ?? null)
  const [ref, inView] = useInView<HTMLDivElement>(0.2)
  const current = projects.find((project) => project.slug === selected) ?? projects[0]
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-eng">Our footprint</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,4vw,4.2rem)] text-navy">Engineering Progress Across Tanzania.</h2>
          <p className="mt-4 text-sm text-ink-soft">
            The map is mainland Tanzania and the islands, by region. Each pin is the published position of the named project place, and the region around it is highlighted. Tanga is the city at 5.0689°S, 39.0988°E. Arusha is the city at 3.3697°S, 36.6881°E. Bunda Town is 2.0418°S, 33.8468°E. Musoma Vijijini is the Musoma District Council at Mugango, 1.6837°S, 33.6837°E. Kariakoo is the ward in Ilala, Dar es Salaam, at 6.8204°S, 39.2758°E.
          </p>
          {current && (
            <article className="mt-8 border-t border-navy pt-5">
              <h3 className="font-display text-2xl text-navy">{current.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{current.location}</p>
              <p className="mt-3 text-sm">{current.summary}</p>
              <Link to={`/projects/${current.slug}`} className="mt-4 inline-block text-eng">View project</Link>
            </article>
          )}
          <Link to="/projects" className="btn btn-primary mt-8">Open the portfolio</Link>
        </div>
        <div ref={ref} className="relative h-[560px] bg-[#e7eef3] lg:col-span-8">
          <SceneBoundary fallback={<p className="p-6">The map could not be started. The project list on the portfolio page remains available.</p>}>
            <Suspense fallback={null}>
              <TanzaniaMap projects={projects} selected={selected} onSelect={setSelected} active={inView} />
            </Suspense>
          </SceneBoundary>
        </div>
      </div>
    </section>
  )
}

function Process() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const progress = useSectionProgress(ref)
  const reduced = usePrefersReducedMotion()
  const [travel, setTravel] = useState(0)

  useEffect(() => {
    const node = track.current
    if (!node) return
    const measure = () => {
      const distance = Array.from(node.children)
        .slice(0, -1)
        .reduce((sum, card) => sum + (card instanceof HTMLElement ? card.offsetWidth : 0), 0)
      setTravel(distance)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduced])

  if (reduced) {
    return (
      <section id="process" className="bg-ink py-20 text-paper">
        <div className="wrap">
          <p className="eyebrow text-volt">How we work</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4.4rem)]">Precision at Every Stage.</h2>
          <ol className="mt-10 border-l border-eng">
            {processSteps.map((step) => (
              <li key={step.index} className="py-6 pl-6">
                <p className="font-mono text-volt">{step.index}</p>
                <h3 className="mt-2 font-display text-3xl">{step.title}</h3>
                <p className="mt-2 max-w-xl text-paper/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <section ref={ref} id="process" className="relative h-[280vh] bg-ink text-paper">
      <div data-pin className="sticky top-0 h-dvh">
        <div className="flex h-full flex-col justify-center overflow-hidden pt-20 md:pt-0">
          <div className="wrap">
            <p className="eyebrow text-volt">How we work</p>
            <h2 className="display mt-3 text-[clamp(1.8rem,6vh,4rem)]">Precision at Every Stage.</h2>
            <div className="relative mt-6 h-px bg-white/20 md:mt-8">
              <span className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-volt" style={{ left: `${progress * 100}%` }} />
            </div>
          </div>
          <div ref={track} className="mt-6 flex md:mt-8" style={{ transform: `translate3d(${-progress * travel}px, 0, 0)` }}>
            {processSteps.map((step) => (
              <article key={step.index} className="w-[86vw] shrink-0 px-5 sm:w-[70vw] sm:px-8 md:w-[46vw] md:px-16">
                <p className="font-display text-[clamp(2.5rem,8vh,4.5rem)] text-white/15">{step.index}</p>
                <h3 className="mt-2 font-display text-[clamp(1.7rem,4.5vh,2.25rem)]">{step.title}</h3>
                <p className="mt-4 max-w-md text-paper/75">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Advantage() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="wrap">
        <p className="eyebrow text-eng">The Kapongo advantage</p>
        <h2 className="display mt-4 max-w-4xl text-[clamp(2.4rem,5vw,4.4rem)] text-navy">Expertise You Can Trust. Performance You Can Depend On.</h2>
        <div className="mt-12">
          {advantages.map((item, index) => (
            <article key={item.index} className={`grid gap-3 border-t border-navy/20 py-7 md:grid-cols-12 ${index % 2 ? 'md:text-right' : ''}`}>
              <p className={`font-display text-4xl text-eng md:col-span-2 ${index % 2 ? 'md:col-start-11 md:row-start-1' : ''}`}>{item.index}</p>
              <h3 className={`font-display text-3xl text-navy md:col-span-4 ${index % 2 ? 'md:col-start-6 md:row-start-1' : ''}`}>{item.title}</h3>
              <p className={`text-ink-soft md:col-span-4 ${index % 2 ? 'md:col-start-1 md:row-start-1' : 'md:col-start-8'}`}>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Relationships() {
  return (
    <section className="bg-paper py-20">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow text-eng">Project clients</p>
          <ul className="mt-6 space-y-4">
            {clients.map((name) => (
              <li key={name} className="border-b border-navy/15 pb-4 font-display text-2xl text-navy">{name}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-eng">Main contractors</p>
          <ul className="mt-6 space-y-4">
            {mainContractors.map((name) => (
              <li key={name} className="border-b border-navy/15 pb-4 text-lg text-navy">{name}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">
            These names are the clients and main contractors recorded against Kapongo’s project scopes. They are not presented as endorsements or as formal strategic partnerships.
          </p>
        </div>
      </div>
    </section>
  )
}

function Close() {
  return (
    <section className="bg-navy py-20 text-paper">
      <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="eyebrow text-volt">Next project</p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.6rem,5vw,4.8rem)]">Let’s power your next project.</h2>
        </div>
        <Magnetic>
          <Link to="/quote" className="btn btn-paper">Request a Quote</Link>
        </Magnetic>
      </div>
    </section>
  )
}
