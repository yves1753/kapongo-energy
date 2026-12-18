import { Link } from 'react-router-dom'
import { services, type ServiceId } from '@/data/content'
import { Crumbs } from '@/components/layout/Crumbs'
import { Figure, Picture } from '@/components/ui/Photo'
import { useSiteData } from '@/context/SiteData'
import { breadcrumbLd, Seo } from '@/lib/seo'
import { company } from '@/lib/site'

export function ServiceView({ id }: { id: ServiceId }) {
  const service = services.find((item) => item.id === id) ?? services[0]
  const { projects } = useSiteData()
  const related = projects.filter((project) => project.tags.includes(service.relatedTag)).slice(0, 3)
  const others = services.filter((item) => item.id !== service.id)

  return (
    <>
      <Seo
        title={service.metaTitle}
        description={service.metaDescription}
        path={service.path}
        image={`/photos/${service.photo}-1280.jpg`}
        jsonLd={[
          { '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: service.title, path: service.path }]) },
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            description: service.description,
            provider: { '@type': 'Organization', name: company.legalName },
            areaServed: 'TZ',
          },
        ]}
      />
      <section className="relative min-h-[70vh] bg-ink text-paper">
        <Picture id={service.photo} priority className="h-full w-full object-cover opacity-50" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
        <div className="wrap relative flex min-h-[70vh] flex-col justify-end py-16">
          <Crumbs light items={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.nav }]} />
          <p className="eyebrow mt-8 text-volt">Service {service.index}</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.8rem,6vw,5.5rem)]">{service.headline}</h1>
          <p className="mt-6 max-w-2xl text-paper/80">{service.description}</p>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display text-4xl text-navy">What this work covers</h2>
            <p className="mt-5 text-ink-soft">{service.intro}</p>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {service.capabilities.map((item, index) => (
              <li key={item} className="grid grid-cols-[4rem_1fr] gap-4 border-t border-navy/15 py-4">
                <span className="font-mono text-xs text-eng">{String(index + 1).padStart(2, '0')}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-navy py-16 text-paper">
        <div className="wrap">
          <div className="relative h-[520px] overflow-hidden bg-[#102433]">
            <Picture id={service.photo} hd className="h-full w-full object-cover" sizes="100vw" />
          </div>
          <p className="mt-4 text-sm text-paper/65">{service.sceneNote}</p>
        </div>
      </section>
      <section className="bg-paper py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display text-4xl text-navy">How the work is delivered</h2>
            <ol className="mt-6 space-y-4">
              {service.delivery.map((step) => (
                <li key={step} className="border-l-2 border-eng pl-4">{step}</li>
              ))}
            </ol>
            <h2 className="display mt-12 text-3xl text-navy">Sectors</h2>
            <ul className="mt-4 space-y-2">
              {service.sectors.map((sector) => (
                <li key={sector}>{sector}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-4xl text-navy">Quality and safety</h2>
            <p className="mt-5 text-ink-soft">{service.quality}</p>
            <Figure id={service.gallery[0]} caption="Field photograph — illustrative of this type of work" className="mt-8" frame="aspect-[4/3]" />
          </div>
        </div>
        <div className="wrap mt-12 grid gap-4 md:grid-cols-3">
          {service.gallery.slice(1).map((id) => (
            <Figure key={id} id={id} caption="Field photograph" frame="aspect-[4/5]" />
          ))}
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="wrap">
          <h2 className="display text-4xl text-navy">Related projects</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="border-t border-navy pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">{project.location}</p>
                <h3 className="mt-2 font-display text-2xl text-navy">{project.title}</h3>
              </Link>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-navy/15 pt-8">
            <Link to="/quote" className="btn btn-primary">Request a Quote</Link>
            <div className="flex flex-wrap gap-4 text-sm">
              {others.map((item) => (
                <Link key={item.id} to={item.path} className="text-eng">{item.nav}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
