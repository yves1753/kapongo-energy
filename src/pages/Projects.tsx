import { lazy, Suspense, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { projectFilters, type ProjectTag } from '@/data/content'
import type { PhotoId } from '@/data/photos'
import { Crumbs } from '@/components/layout/Crumbs'
import { Picture } from '@/components/ui/Photo'
import { SceneBoundary } from '@/components/three/SceneBoundary'
import { useSiteData } from '@/context/SiteData'
import { breadcrumbLd, Seo } from '@/lib/seo'
import { useInView } from '@/lib/hooks'

const knownPhotos = new Set<string>(['distribution-hotstick', 'transformer-crew', 'line-construction', 'transformer-lift', 'distribution-boards', 'trench-works', 'switchgear-room', 'panel-wiring', 'switchgear-interior', 'conductor-stringing', 'site-briefing'])

const TanzaniaMap = lazy(() => import('@/components/three/TanzaniaMap').then((module) => ({ default: module.TanzaniaMap })))

export function Projects() {
  const { projects } = useSiteData()
  const [filter, setFilter] = useState<'all' | ProjectTag>('all')
  const [mode, setMode] = useState<'map' | 'list'>('map')
  const [selected, setSelected] = useState<string | null>(projects[0]?.slug ?? null)
  const [ref, inView] = useInView<HTMLDivElement>(0.15)
  const visible = useMemo(
    () => projects.filter((project) => filter === 'all' || project.tags.includes(filter)),
    [projects, filter],
  )
  const current = visible.find((project) => project.slug === selected) ?? visible[0]

  return (
    <>
      <Seo
        title="Projects | Kapongo Energy Corporation Limited"
        description="Recorded electrical projects for Kapongo Energy across Tanga, Arusha, Bunda, Musoma Vijijini and Kariakoo, Dar es Salaam."
        path="/projects"
        jsonLd={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }]) }}
      />
      <section className="bg-paper pt-28">
        <div className="wrap pb-10">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Projects' }]} />
          <p className="eyebrow mt-8 text-eng">Our footprint</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.8rem,6vw,5.4rem)] text-navy">Engineering Progress Across Tanzania.</h1>
          <p className="mt-5 max-w-2xl text-ink-soft">
            Each record states Kapongo’s electrical scope separately from the main contractor and the client. Rural electrification projects also include power distribution work, so they appear under both of those filters.
          </p>
          <div className="mt-8 flex flex-wrap gap-2" role="toolbar" aria-label="Project filters">
            {projectFilters.map((item) => (
              <button key={item.id} type="button" className="tech-tag" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button type="button" className="btn btn-line" aria-pressed={mode === 'map'} onClick={() => setMode('map')}>Map</button>
            <button type="button" className="btn btn-line" aria-pressed={mode === 'list'} onClick={() => setMode('list')}>List</button>
          </div>
        </div>
        {mode === 'map' ? (
          <div className="wrap grid gap-6 pb-20 lg:grid-cols-12">
            <div ref={ref} className="relative h-[640px] bg-[#e7eef3] lg:col-span-8">
              <SceneBoundary fallback={<p className="p-6">The map is unavailable. Use the list view for every project.</p>}>
                <Suspense fallback={null}>
                  <TanzaniaMap projects={visible} selected={current?.slug ?? null} onSelect={setSelected} active={inView} />
                </Suspense>
              </SceneBoundary>
            </div>
            <aside className="lg:col-span-4">
              {current ? <ProjectCard slug={current.slug} /> : <p>No projects in this filter.</p>}
              <p className="mt-4 text-sm text-ink-soft">
                Pins use the published coordinates of Tanga city, Arusha city, Bunda Town, the Musoma Rural district council at Mugango, and Kariakoo ward. Select a pin or its region.
              </p>
            </aside>
          </div>
        ) : (
          <div className="wrap grid gap-6 pb-20 md:grid-cols-2">
            {visible.map((project) => (
              <ProjectCard key={project.slug} slug={project.slug} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}

function ProjectCard({ slug }: { slug: string }) {
  const { projects } = useSiteData()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return null
  return (
    <article className="border-t border-navy pt-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">{project.location}</p>
      <h2 className="mt-2 font-display text-3xl text-navy">{project.title}</h2>
      <p className="mt-3 text-sm">{project.summary}</p>
      <dl className="mt-4 grid gap-2 text-sm">
        <div><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">Client</dt><dd>{project.client}</dd></div>
        <div><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">Main contractor</dt><dd>{project.mainContractor}</dd></div>
        <div><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">Completion</dt><dd>{project.completion}</dd></div>
      </dl>
      <Link to={`/projects/${project.slug}`} className="mt-4 inline-block text-eng">Project details</Link>
    </article>
  )
}

export function ProjectDetail({ slug }: { slug: string | undefined }) {
  const { projects } = useSiteData()
  const project = projects.find((item) => item.slug === slug)
  if (!project) {
    return (
      <section className="wrap py-32">
        <h1 className="display text-5xl text-navy">Project not found</h1>
        <Link to="/projects" className="btn btn-primary mt-6">Back to projects</Link>
      </section>
    )
  }
  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 2)
  return (
    <>
      <Seo
        title={`${project.title} | Kapongo Energy Projects`}
        description={`${project.title} in ${project.location}. Client: ${project.client}. Main contractor: ${project.mainContractor}.`}
        path={`/projects/${project.slug}`}
        jsonLd={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }, { name: project.title, path: `/projects/${project.slug}` }]) }}
      />
      <article className="bg-white pt-28">
        <header className="wrap pb-12">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Projects', to: '/projects' }, { label: project.title }]} />
          <p className="eyebrow mt-8 text-eng">{project.location}</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.6rem,5vw,4.8rem)] text-navy">{project.title}</h1>
          <p className="mt-5 max-w-3xl">{project.scope}</p>
        </header>
        <div className="wrap grid gap-10 pb-16 lg:grid-cols-12">
          <dl className="grid gap-6 border-t border-navy pt-6 lg:col-span-4">
            {[
              ['Location', project.location],
              ['Client', project.client],
              ['Main contractor', project.mainContractor],
              ['Kapongo scope', project.scope],
              ['Completion', project.completion],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="lg:col-span-8">
            <p className="text-ink-soft">
              Kapongo Energy Corporation Limited carried out the electrical scope described here. The main contractor is a separate organisation and is named as recorded in the company profile.
            </p>
            {project.completionNote && <p className="mt-4 border-l-2 border-eng pl-4 text-sm">{project.completionNote}</p>}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {project.photos.filter((id) => knownPhotos.has(id)).map((id) => (
                <figure key={id} className="relative aspect-[3/4] overflow-hidden bg-paper">
                  <Picture id={id as PhotoId} className="h-full w-full object-cover" />
                  <figcaption className="sr-only">Field photograph illustrating this type of electrical work. It is not captioned as a verified view of this specific contract.</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              Field photographs of Kapongo electrical works. They are not individually geotagged to this contract in the company profile.
            </p>
          </div>
        </div>
        <div className="bg-paper py-14">
          <div className="wrap flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl text-navy">Related projects</h2>
              <div className="mt-4 flex flex-wrap gap-4">
                {related.map((item) => (
                  <Link key={item.slug} to={`/projects/${item.slug}`} className="text-eng">{item.title}</Link>
                ))}
              </div>
            </div>
            <Link to="/quote" className="btn btn-primary">Request a similar project</Link>
          </div>
        </div>
      </article>
    </>
  )
}
