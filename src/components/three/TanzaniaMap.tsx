import type { Project } from '@/data/content'
import { TANZANIA_VIEW, projectTanzania, tanzaniaRegions } from '@/data/tanzaniaRegions'

export function TanzaniaMap({
  projects,
  selected,
  onSelect,
}: {
  projects: Project[]
  selected: string | null
  onSelect: (slug: string) => void
  active?: boolean
}) {
  const regionFor = new Map<string, string>()
  for (const project of projects) {
    for (const marker of project.markers) {
      if (marker.region) regionFor.set(marker.region, project.slug)
    }
  }
  const activeRegions = new Set(
    projects.filter((project) => project.slug === selected).flatMap((project) => project.markers.map((marker) => marker.region)),
  )

  return (
    <div className="flex h-full w-full items-center justify-center p-3">
      <div className="relative h-full max-h-full max-w-full" style={{ aspectRatio: `${TANZANIA_VIEW.width} / ${TANZANIA_VIEW.height}` }}>
        <svg
          viewBox={`0 0 ${TANZANIA_VIEW.width} ${TANZANIA_VIEW.height}`}
          className="h-full w-full"
          role="img"
          aria-label="Map of Tanzania. Project pins mark Tanga, Arusha, Bunda, Musoma Vijijini and Kariakoo."
        >
          <rect width={TANZANIA_VIEW.width} height={TANZANIA_VIEW.height} fill="#d5e4ee" />
          {tanzaniaRegions.map((region) => {
            const slug = regionFor.get(region.name)
            const hot = activeRegions.has(region.name)
            return (
              <path
                key={region.name}
                d={region.d}
                fill={hot ? '#2178B5' : '#e6d3b4'}
                stroke="#082238"
                strokeWidth={hot ? 1.4 : 0.7}
                strokeLinejoin="round"
                className={slug ? 'cursor-pointer' : undefined}
                onClick={() => slug && onSelect(slug)}
              >
                <title>{region.name}</title>
              </path>
            )
          })}
          {projects.flatMap((project) =>
            project.markers.map((marker) => {
              const [x, y] = projectTanzania(marker.lon, marker.lat)
              const on = selected === project.slug
              const labelLeft = x > 720
              return (
                <g
                  key={`${project.slug}-${marker.label}`}
                  transform={`translate(${x} ${y})`}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${marker.label}, ${marker.lat.toFixed(5)}°, ${marker.lon.toFixed(5)}°`}
                  aria-pressed={on}
                  onClick={() => onSelect(project.slug)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      onSelect(project.slug)
                    }
                  }}
                >
                  {on && <circle r={16} fill="none" stroke="#35B8F4" strokeWidth={1.5} />}
                  <circle r={on ? 6.5 : 5} fill={on ? '#35B8F4' : '#082238'} stroke="#F5F7FA" strokeWidth={1.4} />
                  <text
                    x={labelLeft ? -12 : 12}
                    y={4}
                    textAnchor={labelLeft ? 'end' : 'start'}
                    fill="#07131E"
                    fontSize={15}
                    fontFamily="IBM Plex Mono, ui-monospace, monospace"
                  >
                    {marker.label}
                  </text>
                </g>
              )
            }),
          )}
        </svg>
      </div>
    </div>
  )
}
