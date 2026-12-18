import { Crumbs } from '@/components/layout/Crumbs'
import { Figure } from '@/components/ui/Photo'
import { useSiteData } from '@/context/SiteData'
import { breadcrumbLd, Seo } from '@/lib/seo'

export function Team() {
  const { team } = useSiteData()
  return (
    <>
      <Seo
        title="Our Team | Kapongo Energy Corporation Limited"
        description="The core team coordinating Kapongo Energy operations, technical activities and project assignments."
        path="/team"
        jsonLd={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Team', path: '/team' }]) }}
      />
      <article className="bg-white pt-28">
        <header className="wrap pb-12">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Team' }]} />
          <h1 className="display mt-8 max-w-4xl text-[clamp(2.8rem,6vw,5.4rem)] text-navy">The People Behind the Power.</h1>
          <p className="mt-5 max-w-2xl text-ink-soft">
            The core team coordinating company operations, technical activities and project assignments. Roles are listed as recorded. Biographies and certificates are not invented, and portraits are shown only from approved photographs.
          </p>
        </header>
        <div className="wrap grid gap-12 pb-20 lg:grid-cols-12">
          <ol className="lg:col-span-7">
            {team.map((person, index) => (
              <li key={person.name} className="grid grid-cols-[4rem_1fr] gap-4 border-t border-navy/15 py-7">
                <span className="font-mono text-sm text-eng">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  {person.portraitUrl ? (
                    <img src={person.portraitUrl} alt={person.name} className="mb-4 h-24 w-20 object-cover" />
                  ) : (
                    <p className="font-display text-5xl text-navy/15" aria-hidden="true">{initials(person.name)}</p>
                  )}
                  <h2 className="font-display text-3xl text-navy">{person.name}</h2>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">{person.role}</p>
                </div>
              </li>
            ))}
          </ol>
          <Figure
            id="site-briefing"
            caption="A project briefing. Individuals in this photograph are not identified against the directory."
            className="lg:col-span-5"
            frame="aspect-[4/3]"
          />
        </div>
      </article>
    </>
  )
}

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
}
