import { Link } from 'react-router-dom'
import { hsePillars } from '@/data/content'
import { Crumbs } from '@/components/layout/Crumbs'
import { Figure } from '@/components/ui/Photo'
import { breadcrumbLd, Seo } from '@/lib/seo'

export function Hse() {
  return (
    <>
      <Seo
        title="HSE & Quality Assurance | Kapongo Energy"
        description="Health, safety, environment and quality commitments for Kapongo Energy electrical projects: risk assessment, PPE, inspections and test reports."
        path="/hse"
        image="/photos/site-briefing-1280.jpg"
        jsonLd={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'HSE & Quality', path: '/hse' }]) }}
      />
      <article>
        <header className="relative min-h-[68vh] bg-ink text-paper">
          <div className="absolute inset-0">
            <img src="/photos/site-briefing-1280.jpg" alt="" className="h-full w-full object-cover opacity-45" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
          <div className="wrap relative flex min-h-[68vh] flex-col justify-end py-16">
            <Crumbs light items={[{ label: 'Home', to: '/' }, { label: 'HSE & Quality' }]} />
            <h1 className="display mt-8 max-w-4xl text-[clamp(2.7rem,5.5vw,5rem)]">Safety Is Engineered Into Everything We Do.</h1>
            <p className="mt-5 max-w-2xl text-paper/80">
              Our commitment to health, safety, environment and quality is fundamental to the way we plan, execute and deliver electrical engineering projects.
            </p>
          </div>
        </header>
        <section className="bg-white py-20">
          <div className="wrap grid gap-10 md:grid-cols-2">
            {hsePillars.map((pillar, index) => (
              <article key={pillar.title} className="border-t border-navy pt-6">
                <p className="font-mono text-eng">{String(index + 1).padStart(2, '0')}</p>
                <h2 className="mt-3 font-display text-3xl text-navy">{pillar.title}</h2>
                <p className="mt-3 text-ink-soft">{pillar.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="bg-paper py-16">
          <div className="wrap grid items-center gap-10 lg:grid-cols-2">
            <Figure id="distribution-hotstick" caption="Protective helmets and high-visibility clothing on a distribution site" frame="aspect-[4/5]" />
            <div>
              <h2 className="display text-4xl text-navy">A zero-incident discipline</h2>
              <p className="mt-4 text-ink-soft">
                Our operating intention is to plan and carry out work so that no one is harmed. That is a commitment to how a job is run. It is not a published accident statistic, and this website does not claim a verified incident record.
              </p>
              <p className="mt-4 text-ink-soft">
                The photographs show engineers and electricians in hard hats, high-visibility clothing and site footwear during real fieldwork and plant-room activity.
              </p>
              <Link to="/quote" className="btn btn-primary mt-8">Discuss a project</Link>
            </div>
          </div>
        </section>
      </article>
    </>
  )
}
