import { Link } from 'react-router-dom'
import { services } from '@/data/content'
import { Crumbs } from '@/components/layout/Crumbs'
import { Picture } from '@/components/ui/Photo'
import { breadcrumbLd, Seo } from '@/lib/seo'

export function Services() {
  return (
    <>
      <Seo
        title="Electrical Engineering Services | Kapongo Energy Tanzania"
        description="Building and industrial electrical works, power distribution, rural grids, and electrical maintenance by Kapongo Energy Corporation Limited."
        path="/services"
        jsonLd={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]) }}
      />
      <section className="bg-navy pt-28 text-paper">
        <div className="wrap pb-16">
          <Crumbs light items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
          <p className="eyebrow mt-8 text-volt">Services</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.8rem,6vw,5.4rem)]">Three disciplines. One standard of delivery.</h1>
          <p className="mt-5 max-w-2xl text-paper/75">
            Kapongo organises its contracting work into building and industrial installations, power distribution and rural grids, and the maintenance that keeps those systems in service.
          </p>
        </div>
      </section>
      <section className="bg-white">
        {services.map((service, index) => (
          <article key={service.id} className="grid min-h-[70vh] lg:grid-cols-2">
            <div className={`relative min-h-[360px] ${index % 2 ? 'lg:order-2' : ''}`}>
              <Picture id={service.photo} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center px-6 py-16 md:px-16">
              <p className="font-mono text-sm text-eng">{service.index}</p>
              <h2 className="display mt-3 text-4xl text-navy md:text-5xl">{service.title}</h2>
              <p className="mt-4 max-w-lg text-ink-soft">{service.description}</p>
              <Link to={service.path} className="btn btn-primary mt-8 self-start">View the discipline</Link>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
