import { Link } from 'react-router-dom'
import { advantages, directorQuote, milestones, services, values } from '@/data/content'
import { Crumbs } from '@/components/layout/Crumbs'
import { Figure } from '@/components/ui/Photo'
import { breadcrumbLd, Seo } from '@/lib/seo'

const icons = [
  <path key="a" d="M12 3 5 6v6c0 5 3.2 7.8 7 9 3.8-1.2 7-4 7-9V6l-7-3Z" />,
  <path key="b" d="M12 4v16M4 12h16M7 7l10 10M17 7 7 17" />,
  <path key="c" d="M5 12h14M12 5v14" />,
  <path key="d" d="M6 12h4l2-6 2 12 2-6h2" />,
]

export function About() {
  return (
    <>
      <Seo
        title="About Kapongo Energy Corporation Limited | Electrical Contractors Tanzania"
        description="Kapongo Energy Corporation Limited was established in 2017 to deliver electrical installations, power distribution and maintenance across Tanzania."
        path="/about"
        jsonLd={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]) }}
      />
      <article className="bg-white pt-28">
        <header className="wrap pb-16">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <p className="eyebrow mt-8 text-eng">The company</p>
          <h1 className="display mt-4 max-w-5xl text-[clamp(2.8rem,6vw,5.6rem)] text-navy">Built on Expertise. Driven by Purpose.</h1>
        </header>
        <div className="wrap grid items-start gap-12 pb-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl text-navy">Established in 2017</h2>
            <p className="mt-4 text-ink-soft">
              KAPONGO ENERGY CORPORATION LIMITED is a Tanzania-based electrical engineering and contracting company specializing in electrical installations, power distribution, electrical maintenance and related technical services.
            </p>
            <p className="mt-4 text-ink-soft">
              With experience in electrical engineering, rural electrification, building installations and infrastructure-related projects, the company provides practical engineering and project support solutions tailored to client requirements.
            </p>
            <p className="mt-4 text-ink-soft">
              Its operations are supported by qualified engineers, technicians and electricians who combine technical knowledge, practical field experience and a commitment to quality workmanship.
            </p>
            <p className="mt-6 font-display text-2xl text-navy">People. Expertise. Solutions. A Stronger Tanzania.</p>
          </div>
          <Figure id="conductor-stringing" caption="Fig. 02 — Overhead line works" className="lg:col-span-5 lg:col-start-8" />
        </div>
        <section className="bg-ink py-16 text-paper">
          <div className="wrap">
            <h2 className="font-display text-3xl">Recorded milestones</h2>
            <ol className="mt-8">
              {milestones.map((item) => (
                <li key={item.year} className="grid gap-3 border-t border-white/15 py-5 md:grid-cols-[8rem_1fr]">
                  <span className="font-mono text-volt">{item.year}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="bg-paper py-20">
          <div className="wrap grid gap-12 lg:grid-cols-2">
            <blockquote>
              <p className="font-display text-5xl leading-none text-eng">“</p>
              <p className="font-display text-3xl leading-snug text-navy md:text-4xl">{directorQuote}</p>
              <footer className="mt-6">
                <p className="font-display text-xl text-navy">Ally Mnyanga</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">Managing & Technical Director</p>
              </footer>
            </blockquote>
            <div>
              <h2 className="font-display text-3xl text-navy">Technical and financial resources</h2>
              <p className="mt-4 text-ink-soft">
                Delivery is supported by qualified engineers, technicians and electricians, and by the plant, tools and coordination used for electrical installation and distribution works. Financial particulars are shared with clients during contracting. They are not published on this website.
              </p>
              <h2 className="mt-10 font-display text-3xl text-navy">Engineering capabilities</h2>
              <ul className="mt-4 space-y-3">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link to={service.path} className="text-eng">{service.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="bg-white py-20">
          <div className="wrap grid gap-10 lg:grid-cols-2">
            <div className="border border-navy/15 p-8">
              <p className="eyebrow text-eng">Our vision</p>
              <p className="mt-4 font-display text-3xl leading-snug text-navy">Become a globally recognized engineering contractor delivering innovative, reliable, sustainable energy and infrastructure solutions.</p>
            </div>
            <div className="border border-navy/15 p-8">
              <p className="eyebrow text-eng">Our mission</p>
              <ul className="mt-4 space-y-3 text-lg">
                <li>Provide high-quality services.</li>
                <li>Support client growth.</li>
                <li>Encourage innovation.</li>
                <li>Maintain professional standards.</li>
              </ul>
            </div>
          </div>
          <div className="wrap mt-8 grid gap-px bg-navy/15 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <article key={value.title} className="bg-white p-6">
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-eng" fill="none" stroke="currentColor" strokeWidth="1.4">
                  {icons[index]}
                </svg>
                <h3 className="mt-4 font-display text-2xl text-navy">{value.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{value.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="bg-paper py-16">
          <div className="wrap">
            <h2 className="display text-4xl text-navy">Why choose Kapongo</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-5">
              {advantages.map((item) => (
                <article key={item.index}>
                  <p className="font-mono text-eng">{item.index}</p>
                  <h3 className="mt-2 font-display text-xl text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft">{item.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/credentials" className="btn btn-primary">Corporate credentials</Link>
              <Link to="/team" className="btn btn-line">Our team</Link>
            </div>
          </div>
        </section>
      </article>
    </>
  )
}
